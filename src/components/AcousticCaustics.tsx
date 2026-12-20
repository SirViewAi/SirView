import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export type VoicePhase = 'listening' | 'paused' | 'stopped'

interface AcousticCausticsProps {
  phase: VoicePhase
  className?: string
}

const PHASE_TARGETS: Record<VoicePhase, { energy: number; speed: number }> = {
  listening: { energy: 1.0, speed: 0.14 },
  paused: { energy: 0.42, speed: 0.05 },
  stopped: { energy: 0.18, speed: 0.015 },
}

const RENDER_SCALE = 0.55
const STATIC_TIME = 4.2

const VERTEX_SHADER_SRC = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAGMENT_SHADER_SRC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uResolution;
uniform float uTime;
uniform float uEnergy;
uniform vec2 uMouse;
uniform float uMouseActive;

vec2 causticField(vec2 p, float t) {
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  vec2 i = p;
  float c = 0.0;

  for (int n = 0; n < 4; n++) {
    float tn = t * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(
      cos(tn - i.x) + sin(tn + i.y),
      sin(tn - i.y) + cos(tn + i.x)
    );
    float s = sin(i.x + tn);
    float co = cos(i.y + tn);
    c += abs(s * co) / sqrt(s * s + co * co + 0.0004);
    p = rot * p * 1.12;
  }

  c /= 4.0;
  float ridge = clamp(1.0 - c * 2.12, 0.0, 1.0);
  return vec2(pow(ridge, 3.0), pow(ridge, 8.5));
}

void main() {
  vec2 res = max(uResolution, vec2(1.0));
  float minDim = min(res.x, res.y);
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / minDim;

  // Radial acoustic harmonic refraction emanating from center
  float r = length(uv);
  vec2 rDir = uv / max(r, 0.0001);
  float harmonic = sin(r * 7.0 - uTime * 0.9) * 0.045 * uEnergy * exp(-r * 0.75);

  // Subtle interactive pointer refraction
  vec2 mVec = uv - uMouse;
  float mDist = length(mVec);
  vec2 mDir = mVec / max(mDist, 0.0001);
  float mPull = exp(-mDist * mDist * 4.2) * uMouseActive;
  vec2 pointerWarp = mDir * (mPull * 0.075) + vec2(-mDir.y, mDir.x) * (mPull * 0.025);

  vec2 p = (uv + rDir * harmonic + pointerWarp) * 3.1;

  // Chromatic prism dispersion: copper, amber, warm bone
  vec2 disp = normalize(p + vec2(0.0001)) * 0.022 + vec2(0.012, -0.008);
  vec2 cCopper = causticField(p + disp, uTime);
  vec2 cBone = causticField(p - disp, uTime);
  vec2 cAmber = (cCopper + cBone) * 0.5 + min(cCopper, cBone) * 0.35;

  vec3 copper = vec3(0.886, 0.439, 0.247);
  vec3 amber = vec3(0.910, 0.612, 0.416);
  vec3 bone = vec3(0.929, 0.918, 0.886);

  vec3 filamentLight =
    copper * (cCopper.x * 0.62 + cCopper.y * 0.65) +
    amber * (cAmber.x * 0.45 + cAmber.y * 0.72) +
    bone * (cBone.x * 0.34 + cBone.y * 0.95);

  // Soft elliptical edge vignette & center readability cushion behind glass voice pill
  float pillR = length(uv * vec2(0.65, 1.15));
  vec2 normUv = (gl_FragCoord.xy / res) - 0.5;
  float edgeVignette = 1.0 - smoothstep(0.32, 0.72, length(normUv * vec2(0.85, 1.08)));
  float centerCushion = mix(0.64, 1.0, smoothstep(0.04, 0.56, pillR));

  vec3 scaledLight = filamentLight * (0.24 + 0.76 * uEnergy) * edgeVignette * centerCushion;
  scaledLight = scaledLight / (1.0 + scaledLight * 0.18);

  vec3 baseCol = vec3(0.039, 0.039, 0.035);
  gl_FragColor = vec4(baseCol + scaledLight, 1.0);
}
`

interface GlPipeline {
  program: WebGLProgram
  vertShader: WebGLShader
  fragShader: WebGLShader
  buffer: WebGLBuffer
  uResolution: WebGLUniformLocation | null
  uTime: WebGLUniformLocation | null
  uEnergy: WebGLUniformLocation | null
  uMouse: WebGLUniformLocation | null
  uMouseActive: WebGLUniformLocation | null
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    if (import.meta.env.DEV) {
      console.warn('AcousticCaustics shader compile failed:', gl.getShaderInfoLog(shader))
    }
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createPipeline(gl: WebGLRenderingContext): GlPipeline | null {
  const vertShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC)
  const fragShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC)
  if (!vertShader || !fragShader) {
    if (vertShader) gl.deleteShader(vertShader)
    if (fragShader) gl.deleteShader(fragShader)
    return null
  }

  const program = gl.createProgram()
  if (!program) {
    gl.deleteShader(vertShader)
    gl.deleteShader(fragShader)
    return null
  }

  gl.attachShader(program, vertShader)
  gl.attachShader(program, fragShader)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) {
      console.warn('AcousticCaustics program link failed:', gl.getProgramInfoLog(program))
    }
    gl.deleteProgram(program)
    gl.deleteShader(vertShader)
    gl.deleteShader(fragShader)
    return null
  }

  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    gl.deleteShader(vertShader)
    gl.deleteShader(fragShader)
    return null
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  )

  const aPosition = gl.getAttribLocation(program, 'aPosition')
  if (aPosition < 0) {
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    gl.deleteShader(vertShader)
    gl.deleteShader(fragShader)
    return null
  }

  gl.enableVertexAttribArray(aPosition)
  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

  return {
    program,
    vertShader,
    fragShader,
    buffer,
    uResolution: gl.getUniformLocation(program, 'uResolution'),
    uTime: gl.getUniformLocation(program, 'uTime'),
    uEnergy: gl.getUniformLocation(program, 'uEnergy'),
    uMouse: gl.getUniformLocation(program, 'uMouse'),
    uMouseActive: gl.getUniformLocation(program, 'uMouseActive'),
  }
}

function disposePipeline(gl: WebGLRenderingContext, pipe: GlPipeline | null) {
  if (!pipe) return
  gl.deleteBuffer(pipe.buffer)
  gl.deleteProgram(pipe.program)
  gl.deleteShader(pipe.vertShader)
  gl.deleteShader(pipe.fragShader)
}

function draw2dFallback(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  energy: number,
  mouseX: number,
  mouseY: number,
  mouseActive: number,
) {
  ctx.fillStyle = '#0a0a09'
  ctx.fillRect(0, 0, w, h)
  if (w < 2 || h < 2) return

  const cx = w * 0.5
  const cy = h * 0.5
  const scale = Math.min(w, h)
  const mx = cx + mouseX * scale * mouseActive * 0.12
  const my = cy - mouseY * scale * mouseActive * 0.12

  ctx.save()
  ctx.globalCompositeOperation = 'lighter'

  const strands = 6
  for (let s = 0; s < strands; s++) {
    const phaseOffset = (s / strands) * Math.PI * 2
    const radius = scale * (0.22 + s * 0.085)
    ctx.beginPath()
    const steps = 48
    for (let k = 0; k <= steps; k++) {
      const a = (k / steps) * Math.PI * 2
      const warp =
        Math.sin(a * 3 + t * 0.9 + phaseOffset) * 18 * energy +
        Math.cos(a * 5 - t * 0.65 + s) * 10
      const rx = (radius + warp) * 1.45
      const ry = (radius + warp) * 0.72
      const px = mx + Math.cos(a) * rx
      const py = my + Math.sin(a) * ry
      if (k === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    const isCopper = s % 2 === 0
    const alpha = (0.045 + 0.075 * energy) * (1 - s * 0.09)
    ctx.strokeStyle = isCopper
      ? `rgba(226, 112, 63, ${alpha.toFixed(3)})`
      : `rgba(237, 234, 226, ${(alpha * 0.8).toFixed(3)})`
    ctx.lineWidth = isCopper ? 1.5 : 1.0
    ctx.stroke()
  }

  ctx.restore()
}

/**
 * Gallery-grade WebGL1 optical Acoustic Light Caustics background shader.
 * Renders refracted copper/amber/bone caustic webs over obsidian `#0a0a09`,
 * reacts to voice `phase` and pointer proximity, pauses offscreen, and honors
 * `prefers-reduced-motion` with a 2D canvas fallback when WebGL is unavailable.
 */
export function AcousticCaustics({ phase, className }: AcousticCausticsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const phaseRef = useRef<VoicePhase>(phase)
  const redrawStaticRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    phaseRef.current = phase
    redrawStaticRef.current?.()
  }, [phase])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })

    const ctx2d = gl ? null : canvas.getContext('2d')
    if (!gl && !ctx2d) return

    let pipeline: GlPipeline | null = gl ? createPipeline(gl) : null
    const useWebGL = Boolean(gl && pipeline)
    const fallbackCtx = useWebGL ? null : (ctx2d ?? canvas.getContext('2d'))
    if (!useWebGL && !fallbackCtx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches
    let isVisible = true
    let pageVisible = !document.hidden
    let contextLost = false
    let rafId = 0
    let cssWidth = 1
    let cssHeight = 1
    let dpr = 1

    const initial = PHASE_TARGETS[phaseRef.current]
    let curEnergy = initial.energy
    let curSpeed = initial.speed
    let simTime = 0.8
    let lastSimNow = performance.now()
    let lastRender = -Infinity

    let targetMouseX = 0
    let targetMouseY = 0
    let targetMouseActive = 0
    let curMouseX = 0
    let curMouseY = 0
    let curMouseActive = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      cssWidth = Math.max(1, rect.width)
      cssHeight = Math.max(1, rect.height)
      const scale = gl && pipeline && !contextLost ? RENDER_SCALE : dpr
      const pixelWidth = Math.max(1, Math.round(cssWidth * scale))
      const pixelHeight = Math.max(1, Math.round(cssHeight * scale))
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth
        canvas.height = pixelHeight
      }
      if (gl && pipeline && !contextLost) {
        gl.viewport(0, 0, canvas.width, canvas.height)
      } else if (fallbackCtx) {
        fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
    }

    const renderFrame = (time: number, energy: number) => {
      if (gl && pipeline && !contextLost) {
        gl.useProgram(pipeline.program)
        if (pipeline.uResolution) gl.uniform2f(pipeline.uResolution, canvas.width, canvas.height)
        if (pipeline.uTime) gl.uniform1f(pipeline.uTime, time)
        if (pipeline.uEnergy) gl.uniform1f(pipeline.uEnergy, energy)
        if (pipeline.uMouse) gl.uniform2f(pipeline.uMouse, curMouseX, curMouseY)
        if (pipeline.uMouseActive) gl.uniform1f(pipeline.uMouseActive, curMouseActive)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      } else if (fallbackCtx) {
        draw2dFallback(
          fallbackCtx,
          cssWidth,
          cssHeight,
          time,
          energy,
          curMouseX,
          curMouseY,
          curMouseActive,
        )
      }
    }

    const renderStatic = () => {
      const { energy } = PHASE_TARGETS[phaseRef.current]
      curEnergy = energy
      renderFrame(STATIC_TIME, energy)
    }

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const stepAndRender = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastSimNow) * 0.001))
      lastSimNow = now
      lastRender = now

      const target = PHASE_TARGETS[phaseRef.current]
      const phaseEase = 1 - Math.exp(-dt * 3.5)
      curEnergy += (target.energy - curEnergy) * phaseEase
      curSpeed += (target.speed - curSpeed) * phaseEase

      const mouseEase = 1 - Math.exp(-dt * 6.0)
      curMouseX += (targetMouseX - curMouseX) * mouseEase
      curMouseY += (targetMouseY - curMouseY) * mouseEase
      curMouseActive += (targetMouseActive - curMouseActive) * mouseEase

      simTime += dt * curSpeed
      renderFrame(simTime, curEnergy)
    }

    const tick = (now: number) => {
      rafId = 0
      if (!isVisible || !pageVisible || reduceMotion || contextLost) {
        return
      }
      if (now - lastRender >= 32) {
        stepAndRender(now)
      }
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (contextLost) return
      if (reduceMotion) {
        stopLoop()
        renderStatic()
        return
      }
      if (isVisible && pageVisible && rafId === 0) {
        lastSimNow = performance.now()
        lastRender = -Infinity
        rafId = requestAnimationFrame(tick)
      }
    }

    redrawStaticRef.current = () => {
      if (reduceMotion) {
        renderStatic()
      }
    }

    const pointerTarget = canvas.parentElement ?? canvas
    const onPointerMove = (e: PointerEvent) => {
      const rect = pointerTarget.getBoundingClientRect()
      const minDim = Math.max(1, Math.min(rect.width, rect.height))
      targetMouseX = (e.clientX - rect.left - rect.width * 0.5) / minDim
      targetMouseY = -(e.clientY - rect.top - rect.height * 0.5) / minDim
      targetMouseActive = 1
    }
    const onPointerLeave = () => {
      targetMouseActive = 0
    }
    pointerTarget.addEventListener('pointermove', onPointerMove, { passive: true })
    pointerTarget.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const onContextLost = (e: Event) => {
      e.preventDefault()
      contextLost = true
      pipeline = null
      stopLoop()
    }
    const onContextRestored = () => {
      if (!gl) return
      contextLost = false
      pipeline = createPipeline(gl)
      resize()
      startLoop()
    }
    if (gl) {
      canvas.addEventListener('webglcontextlost', onContextLost)
      canvas.addEventListener('webglcontextrestored', onContextRestored)
    }

    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion) {
        renderStatic()
      } else if (!isVisible || !pageVisible) {
        renderFrame(simTime, curEnergy)
      } else {
        stepAndRender(performance.now())
      }
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting
        if (nextVisible === isVisible) return
        isVisible = nextVisible
        if (isVisible && pageVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.02 },
    )
    io.observe(canvas)

    const onVisibilityChange = () => {
      pageVisible = !document.hidden
      if (pageVisible && isVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches
      if (reduceMotion) {
        stopLoop()
        renderStatic()
      } else {
        startLoop()
      }
    }
    motionQuery.addEventListener('change', onMotionChange)

    resize()
    if (reduceMotion) {
      renderStatic()
    } else {
      startLoop()
    }

    return () => {
      redrawStaticRef.current = null
      stopLoop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener('change', onMotionChange)
      pointerTarget.removeEventListener('pointermove', onPointerMove)
      pointerTarget.removeEventListener('pointerleave', onPointerLeave)
      if (gl) {
        canvas.removeEventListener('webglcontextlost', onContextLost)
        canvas.removeEventListener('webglcontextrestored', onContextRestored)
        disposePipeline(gl, pipeline)
        pipeline = null
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      data-testid="acoustic-caustics-canvas"
      aria-hidden="true"
      className={cn(className)}
    />
  )
}
