import { useEffect, useRef, type CSSProperties } from 'react'
import type { AppSettings, FrequencyFrame } from '../../lib/types'

type Props = { playing: boolean; frequency: FrequencyFrame; settings: AppSettings }
type Star = { x: number; y: number; z: number; size: number; phase: number }

export function AmbientScene({ playing, frequency, settings }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const signal = useRef({ playing, energy: frequency.energy, treble: frequency.treble })

  useEffect(() => {
    signal.current = { playing, energy: frequency.energy, treble: frequency.treble }
  }, [frequency.energy, frequency.treble, playing])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const stars: Star[] = Array.from({ length: settings.sceneQuality === 'cinematic' ? 240 : settings.sceneQuality === 'balanced' ? 150 : 72 }, (_, index) => ({ x: (Math.sin(index * 91.17) + 1) / 2, y: (Math.sin(index * 47.33) + 1) / 2, z: 0.25 + ((index * 19) % 75) / 100, size: 0.35 + ((index * 13) % 20) / 20, phase: index * 0.68 }))
    let frame = 0, raf = 0
    const resize = () => { const ratio = Math.min(window.devicePixelRatio || 1, 2); canvas.width = window.innerWidth * ratio; canvas.height = window.innerHeight * ratio; canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`; context.setTransform(ratio, 0, 0, ratio, 0, 0) }
    const draw = () => {
      const width = window.innerWidth, height = window.innerHeight
      context.clearRect(0, 0, width, height)
      const time = frame / 60
      for (const star of stars) {
        const current = signal.current
        const drift = settings.reducedMotion ? 0 : (current.playing ? 0.5 + current.energy * 2 : 0.18)
        const x = star.x * width + pointer.current.x * star.z * 18 + Math.sin(time * drift + star.phase) * star.z * 2
        const y = star.y * height + pointer.current.y * star.z * 13 + Math.cos(time * drift + star.phase) * star.z * 2
        const alpha = 0.18 + star.z * 0.45 + (current.playing ? current.energy * 0.28 : 0)
        context.fillStyle = `rgba(222, 229, 255, ${alpha})`
        context.beginPath(); context.arc(x, y, star.size + (current.playing ? current.treble * star.z * 1.5 : 0), 0, Math.PI * 2); context.fill()
      }
      frame += 1; raf = requestAnimationFrame(draw)
    }
    const move = (event: PointerEvent) => { pointer.current = { x: (event.clientX / window.innerWidth - 0.5) * 2, y: (event.clientY / window.innerHeight - 0.5) * 2 } }
    resize(); draw(); window.addEventListener('resize', resize); window.addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move) }
  }, [settings.reducedMotion, settings.sceneQuality])

  return <div className={`ambient-scene ${playing ? 'scene-playing' : ''}`} style={{ '--energy': frequency.energy } as CSSProperties} aria-hidden="true"><canvas ref={canvasRef} className="star-field" /><div className="nebula nebula-a" /><div className="nebula nebula-b" /><div className="lunar-orb"><div className="moon-haze" /><div className="moon-surface" /><div className="moon-ring ring-one" /><div className="moon-ring ring-two" /></div></div>
}
