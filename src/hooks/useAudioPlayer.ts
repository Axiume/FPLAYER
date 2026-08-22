import { useCallback, useEffect, useRef, useState } from 'react'
import type { FrequencyFrame, PlaybackState, Track } from '../lib/types'

const emptyFrequency: FrequencyFrame = { bass: 0, mid: 0, treble: 0, energy: 0 }
const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function useAudioPlayer(tracks: Track[], onPlayed?: (track: Track) => void) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const animationRef = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const [state, setState] = useState<PlaybackState>({ isPlaying: false, progress: 0, duration: 0, volume: 0.72, shuffled: false, looped: false })
  const [frequency, setFrequency] = useState<FrequencyFrame>(emptyFrequency)
  const track = tracks[index] ?? tracks[0]

  if (!audioRef.current && typeof Audio !== 'undefined') {
    audioRef.current = new Audio()
    audioRef.current.preload = 'metadata'
    audioRef.current.crossOrigin = 'anonymous'
  }

  const stopAnimation = useCallback(() => { if (animationRef.current) cancelAnimationFrame(animationRef.current); animationRef.current = null }, [])
  const sample = useCallback(() => {
    const analyser = analyserRef.current
    const audio = audioRef.current
    if (analyser) {
      const data = new Uint8Array(analyser.frequencyBinCount)
      analyser.getByteFrequencyData(data)
      const band = (from: number, to: number) => {
        const slice = data.slice(from, to)
        return slice.length ? slice.reduce((sum, value) => sum + value, 0) / slice.length / 255 : 0
      }
      const bass = band(0, 8), mid = band(8, 32), treble = band(32, 80)
      setFrequency({ bass, mid, treble, energy: clamp(bass * 0.55 + mid * 0.3 + treble * 0.15) })
    } else if (audio && !audio.paused) {
      const pulse = 0.18 + Math.abs(Math.sin(audio.currentTime * 3.2)) * 0.15
      setFrequency({ bass: pulse, mid: pulse * 0.75, treble: pulse * 0.5, energy: pulse })
    }
    animationRef.current = requestAnimationFrame(sample)
  }, [])

  const ensureAnalyser = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || analyserRef.current || typeof AudioContext === 'undefined') return
    try {
      const context = new AudioContext()
      const source = context.createMediaElementSource(audio)
      const analyser = context.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser); analyser.connect(context.destination)
      sourceRef.current = source; analyserRef.current = analyser
      await context.resume()
    } catch { /* Cross-origin audio may not permit analyser access; UI retains a gentle playback pulse. */ }
  }, [])

  const next = useCallback(() => setIndex((current) => {
    if (!tracks.length) return 0
    return state.shuffled ? Math.floor(Math.random() * tracks.length) : (current + 1) % tracks.length
  }), [state.shuffled, tracks.length])
  const previous = useCallback(() => setIndex((current) => tracks.length ? (current - 1 + tracks.length) % tracks.length : 0), [tracks.length])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (audio) audio.pause()
    setState((current) => ({ ...current, isPlaying: false }))
    stopAnimation(); setFrequency(emptyFrequency)
  }, [stopAnimation])

  const toggle = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !track) return
    if (audio.paused) {
      await ensureAnalyser()
      try { await audio.play(); onPlayed?.(track); setState((current) => ({ ...current, isPlaying: true })); stopAnimation(); animationRef.current = requestAnimationFrame(sample) } catch { setState((current) => ({ ...current, isPlaying: false })) }
    } else { audio.pause(); setState((current) => ({ ...current, isPlaying: false })); stopAnimation(); setFrequency(emptyFrequency) }
  }, [ensureAnalyser, onPlayed, sample, stopAnimation, track])

  const select = useCallback((nextIndex: number, autoplay = true) => { setIndex(Math.max(0, Math.min(nextIndex, Math.max(0, tracks.length - 1)))); if (autoplay) setState((current) => ({ ...current, isPlaying: true })) }, [tracks.length])
  const seek = useCallback((percent: number) => { const audio = audioRef.current; if (audio && Number.isFinite(audio.duration)) audio.currentTime = (clamp(percent) * audio.duration); setState((current) => ({ ...current, progress: clamp(percent) })) }, [])
  const setVolume = useCallback((volume: number) => { const nextVolume = clamp(volume); if (audioRef.current) audioRef.current.volume = nextVolume; setState((current) => ({ ...current, volume: nextVolume })) }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !track) return
    audio.src = track.audio; audio.load(); audio.volume = state.volume
    if (state.isPlaying) audio.play().then(() => { stopAnimation(); animationRef.current = requestAnimationFrame(sample) }).catch(() => setState((current) => ({ ...current, isPlaying: false })))
  // Selection is the intended trigger; volume changes should not reload a track.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, track?.id])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const update = () => setState((current) => ({ ...current, progress: audio.duration ? audio.currentTime / audio.duration : 0, duration: Number.isFinite(audio.duration) ? audio.duration : current.duration }))
    const ended = () => { if (state.looped) { audio.currentTime = 0; audio.play() } else next() }
    audio.addEventListener('timeupdate', update); audio.addEventListener('loadedmetadata', update); audio.addEventListener('ended', ended)
    return () => { audio.removeEventListener('timeupdate', update); audio.removeEventListener('loadedmetadata', update); audio.removeEventListener('ended', ended); stopAnimation() }
  }, [next, state.looped, stopAnimation])

  useEffect(() => { if (index >= tracks.length) setIndex(0) }, [index, tracks.length])

  return { track, index, state, frequency, toggle, pause, next, previous, select, seek, setVolume, setShuffle: (shuffled: boolean) => setState((current) => ({ ...current, shuffled })), setLoop: (looped: boolean) => setState((current) => ({ ...current, looped })) }
}
