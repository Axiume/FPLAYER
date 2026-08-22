export type RouteName = 'home' | 'music' | 'video' | 'story'

export type Track = {
  id: string
  title: string
  artist: string
  album: string
  cover: string
  audio: string
  duration: string
  mood: string
  accent: string
  favorite?: boolean
}

export type VideoItem = {
  id: string
  title: string
  creator: string
  poster: string
  src: string
  duration: string
  description: string
}

export type FrequencyFrame = { bass: number; mid: number; treble: number; energy: number }
export type PlaybackState = { isPlaying: boolean; progress: number; duration: number; volume: number; shuffled: boolean; looped: boolean }
export type AppSettings = { reducedMotion: boolean; sceneQuality: 'cinematic' | 'balanced' | 'quiet' }
export type ActivityEvent = { id: string; label: string; time: string; kind: 'play' | 'library' | 'settings' | 'video' }
