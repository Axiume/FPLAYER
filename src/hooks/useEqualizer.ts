import { useCallback, useRef, useState } from 'react'

export interface EqualizerPreset {
  name: string
  bands: number[]
}

const PRESETS: Record<string, EqualizerPreset> = {
  flat: { name: 'Flat', bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  bass: { name: 'Bass Boost', bands: [6, 5, 3, 0, -2, -3, -2, 0, 2, 3] },
  treble: { name: 'Treble Boost', bands: [0, -1, -2, -1, 0, 2, 4, 5, 6, 7] },
  vocal: { name: 'Vocal', bands: [-2, 0, 2, 4, 3, 1, -1, -2, -1, 0] },
}

const FREQUENCIES = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]

export function useEqualizer() {
  const [preset, setPreset] = useState('flat')
  const [bands, setBands] = useState<number[]>(PRESETS.flat.bands)
  const filtersRef = useRef<BiquadFilterNode[]>([])

  const setEqualizerBand = useCallback((index: number, value: number) => {
    const clampedValue = Math.max(-12, Math.min(12, value))
    if (filtersRef.current[index]) {
      filtersRef.current[index].gain.value = clampedValue
    }
    setBands((prev) => {
      const next = [...prev]
      next[index] = clampedValue
      return next
    })
  }, [])

  const applyPreset = useCallback((presetName: string) => {
    const selectedPreset = PRESETS[presetName]
    if (selectedPreset) {
      selectedPreset.bands.forEach((value, i) => {
        setEqualizerBand(i, value)
      })
      setPreset(presetName)
    }
  }, [setEqualizerBand])

  return {
    bands,
    preset,
    setEqualizerBand,
    applyPreset,
    presets: Object.keys(PRESETS),
    frequencies: FREQUENCIES,
  }
}
