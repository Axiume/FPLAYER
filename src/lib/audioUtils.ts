/**
 * Advanced audio analysis and visualization utilities
 */

export interface AudioSpectrum {
  bass: number
  lowMid: number
  mid: number
  highMid: number
  treble: number
  presence: number
  brilliance: number
  energy: number
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function analyzeAudioSpectrum(data: Uint8Array, analyser: AnalyserNode): AudioSpectrum {
  const band = (from: number, to: number) => {
    const slice = data.slice(from, to)
    return slice.length ? slice.reduce((sum, value) => sum + value, 0) / slice.length / 255 : 0
  }

  return {
    bass: band(0, 8),
    lowMid: band(8, 16),
    mid: band(16, 32),
    highMid: band(32, 48),
    treble: band(48, 80),
    presence: band(32, 48),
    brilliance: band(48, 80),
    energy: clamp(band(0, 8) * 0.55 + band(8, 32) * 0.3 + band(32, 80) * 0.15),
  }
}

export function calculateRMS(data: Uint8Array): number {
  let sum = 0
  for (let i = 0; i < data.length; i++) {
    const normalized = (data[i] - 128) / 128
    sum += normalized * normalized
  }
  return Math.sqrt(sum / data.length)
}
