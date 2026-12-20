export type OceanGlyph = '·' | '~' | '≈'

export interface OceanSample {
  glyph: OceanGlyph
  /** Normalized directional light intensity on the wave surface [0, 1]. */
  light: number
  /** Normalized visual opacity weight for rendering [0, 1]. */
  alpha: number
}

interface WaveComponent {
  /** Wave vector X (spatial frequency along horizontal axis). */
  kx: number
  /** Wave vector Y (spatial frequency along vertical axis). */
  ky: number
  /** Wave amplitude (contributes to surface slope). */
  amp: number
  /** Angular phase velocity (rad / s). */
  speed: number
  /** Initial phase offset. */
  phase: number
}

// Three primary low-frequency directional ocean swell trains with mild diagonal angles,
// chosen so crests form broad, coherent curved ribbons rather than high-frequency noise.
const SWELLS: readonly WaveComponent[] = [
  { kx: 2.15, ky: 5.4, amp: 0.24, speed: 0.62, phase: 0.4 },
  { kx: -1.65, ky: 3.9, amp: 0.19, speed: 0.44, phase: 2.1 },
  { kx: 3.6, ky: 2.35, amp: 0.11, speed: 0.78, phase: 4.3 },
]

// Normalized directional light (angled from upper-left/forward) and Blinn-Phong half-vector
// for view vector V = (0, 0, 1).
const LX = -0.32
const LY = -0.64
const LZ = 0.7
const L_LEN = Math.hypot(LX, LY, LZ)
const LIGHT_X = LX / L_LEN
const LIGHT_Y = LY / L_LEN
const LIGHT_Z = LZ / L_LEN

const HX = LIGHT_X
const HY = LIGHT_Y
const HZ = LIGHT_Z + 1
const H_LEN = Math.hypot(HX, HY, HZ)
const HALF_X = HX / H_LEN
const HALF_Y = HY / H_LEN
const HALF_Z = HZ / H_LEN

const clamp01 = (v: number): number => (v <= 0 ? 0 : v >= 1 ? 1 : v)

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * Evaluates a continuous 2D directional-light ocean heightfield at aspect-corrected
 * coordinates `(x, y)` and time `t` (seconds), mapping smooth surface-normal
 * illumination directly to the minimal 3-glyph Unicode ramp (`·` -> `~` -> `≈`).
 *
 * Zero per-cell randomness: wave forms emerge purely from analytical wave slopes,
 * directional light incidence, and broad rolling swell envelopes.
 */
export function sampleOceanLight(x: number, y: number, t: number): OceanSample {
  // Subtle low-frequency domain warp curves the wave lines gracefully like real ocean swells.
  const wx = x + 0.14 * Math.sin(y * 1.9 - t * 0.22)
  const wy = y + 0.12 * Math.cos(x * 1.6 + t * 0.18)

  let hx = 0
  let hy = 0
  let height = 0

  for (let i = 0; i < SWELLS.length; i++) {
    const w = SWELLS[i]
    const theta = wx * w.kx + wy * w.ky - t * w.speed + w.phase
    const s = Math.sin(theta)
    const c = Math.cos(theta)
    height += w.amp * s
    // Analytical partial derivatives dh/dx and dh/dy
    hx += w.amp * w.kx * c
    hy += w.amp * w.ky * c
  }

  // Surface normal N = normalize(-dh/dx, -dh/dy, 1)
  const nx = -hx
  const ny = -hy
  const nz = 1
  const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz)
  const nnx = nx * invLen
  const nny = ny * invLen
  const nnz = nz * invLen

  // Diffuse grazing light + Blinn-Phong specular glint on wave faces catching the sun
  const ndl = clamp01(nnx * LIGHT_X + nny * LIGHT_Y + nnz * LIGHT_Z)
  const ndh = clamp01(nnx * HALF_X + nny * HALF_Y + nnz * HALF_Z)
  const ndh2 = ndh * ndh
  const spec = ndh2 * ndh2

  // Broad sweeping caustic/light-sheet envelope so tranquil troughs separate lit wave bands
  const lightBand =
    0.5 +
    0.5 *
      Math.sin(
        wx * 1.05 + wy * 2.15 - t * 0.28 + 0.45 * Math.sin(wx * 0.7 - wy * 0.9 + t * 0.14),
      )

  const heightLift = smoothstep(-0.32, 0.34, height)
  const rawLight =
    (ndl * 0.38 + spec * 0.68 + heightLift * 0.24) * (0.42 + 0.58 * lightBand)

  // Sculpt contrast so ~55-68% remains calm trough (`·`) and ~32-45% forms crisp lit waves
  const light = smoothstep(0.24, 0.88, rawLight)

  if (light >= 0.78) {
    const crestT = smoothstep(0.78, 1.0, light)
    return {
      glyph: '≈',
      light,
      alpha: 0.48 + crestT * 0.24,
    }
  }

  if (light >= 0.18) {
    const bodyT = smoothstep(0.18, 0.78, light)
    return {
      glyph: '~',
      light,
      alpha: 0.15 + bodyT * 0.31,
    }
  }

  // Quiet shadowed dot matrix (`·`) preserving regular rhythmic structure
  return {
    glyph: '·',
    light,
    alpha: 0.055 + (light / 0.18) * 0.06,
  }
}
