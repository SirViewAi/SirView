/**
 * Ses sahnesinin kaynağı: mikrofon açıksa gerçek spektrum, değilse örnek konuşma ritmi.
 * Mikrofon sesi yalnızca bu sekmedeki AnalyserNode'a gider; kaydedilmez, gönderilmez.
 */
export type VoicePhase = 'listening' | 'paused' | 'stopped'

let phase: VoicePhase = 'listening'
let mic: {
  stream: MediaStream
  context: AudioContext
  analyser: AnalyserNode
  bins: Uint8Array<ArrayBuffer>
  readAt: number
} | null = null

export function setVoicePhase(next: VoicePhase) {
  phase = next
}

export function micActive() {
  return mic !== null
}

export async function openMic() {
  if (mic) return
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const context = new AudioContext()
  const analyser = context.createAnalyser()
  analyser.fftSize = 1024
  analyser.smoothingTimeConstant = 0.6
  context.createMediaStreamSource(stream).connect(analyser)
  mic = {
    stream,
    context,
    analyser,
    bins: new Uint8Array(analyser.frequencyBinCount),
    readAt: -1,
  }
}

export function closeMic() {
  if (!mic) return
  for (const track of mic.stream.getTracks()) track.stop()
  void mic.context.close()
  mic = null
}

/** Sütunun 0..1 arası genliği. Alçak frekanslar ortada, tizler kenarlarda. */
export function voiceLevel(column: number, columns: number, t: number): number {
  const u = Math.abs(column - (columns - 1) / 2) / (columns / 2)

  if (mic) {
    if (mic.readAt !== t) {
      mic.analyser.getByteFrequencyData(mic.bins)
      mic.readAt = t
    }
    // 1024'lük FFT'de ~47 Hz/kutu; konuşma için ilk ~6 kHz yeterli
    const bin = 2 + Math.floor(Math.pow(u, 1.6) * 126)
    const value = mic.bins[bin] / 255
    return Math.min(1, Math.pow(value, 1.4) * (1.15 + u * 0.9))
  }

  if (phase === 'stopped') return 0
  if (phase === 'paused') return 0.16

  // Örnek ritim: heceler, cümle arası nefesler ve kayan iki tını tepesi
  const phrase = Math.min(1, Math.max(0, 1.6 * Math.sin(t * 0.9 + 0.9) + 1.35))
  const syllable = 0.55 + 0.45 * Math.sin(t * 5.2 + Math.sin(t * 1.7) * 2)
  const body = Math.exp(-Math.pow(u / 0.34, 2))
  const formant = 0.75 * Math.exp(-Math.pow((u - 0.52 - 0.1 * Math.sin(t * 0.9)) / 0.13, 2))
  const grain = 0.62 + 0.38 * Math.sin(column * 1.9 + t * 4.1) * Math.sin(column * 0.7 - t * 2.9)
  return Math.min(1, 0.1 + phrase * (0.25 + 0.75 * syllable) * (body + formant) * grain)
}
