import type { ActivityEvent, AppSettings, Track, VideoItem } from './types'

const prefix = 'fplayer:lunar:v2:'

export const defaultSettings: AppSettings = { reducedMotion: false, sceneQuality: 'cinematic' }
export const defaultFooter = 'خواهر من،\nزیباترین اتفاق دنیا تولد تو بود\n\nفراموش نکن چقدر لبخند زیبایی داری\n\nپس بخند و شاد باش تا دنیا جای قشنگ‌تری بشه\n\nدوستت دارم از عمق وجودم\n\nمرسی که هستی بهترین خواهر دنیا\n\n1405/05/11\n\nامیر طاهری'

export const seedTracks: Track[] = [
  { id: 'sweet-disposition', title: 'Sweet Disposition', artist: 'The Temper Trap', album: 'Conditions', cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=88', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: '3:54', mood: 'Afterglow', accent: '#c6b4ff', favorite: true },
  { id: 'bloom', title: 'Bloom', artist: 'The Paper Kites', album: 'States', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=88', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: '3:30', mood: 'Soft focus', accent: '#e9b2d7' },
  { id: 'holocene', title: 'Holocene', artist: 'Bon Iver', album: 'Bon Iver, Bon Iver', cover: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=88', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: '5:36', mood: 'Nocturne', accent: '#9cc8ff' },
  { id: 'blooming', title: 'Blooming', artist: 'Mitski', album: 'The Land Is Inhospitable', cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=88', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: '3:42', mood: 'Orbit', accent: '#f0b483' },
  { id: 'sea-of-love', title: 'Sea of Love', artist: 'Cat Power', album: 'The Greatest', cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=88', audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: '2:22', mood: 'Velvet', accent: '#c8d59d' },
]

export const seedVideos: VideoItem[] = [
  { id: 'little-light', title: 'A little light for you', creator: 'FPLAYER memories', description: 'A quiet moving postcard from the room where every song begins.', poster: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=86', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', duration: '0:30' },
  { id: 'golden-hour', title: 'Golden hour, on repeat', creator: 'FPLAYER memories', description: 'Slow clouds, soft windows, and a small pause in the middle of a busy day.', poster: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=86', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', duration: '0:30' },
]

export function readLocalState<T>(key: string, fallback: T): T {
  try { const raw = window.localStorage.getItem(prefix + key); return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}

export function writeLocalState<T>(key: string, value: T) {
  try { window.localStorage.setItem(prefix + key, JSON.stringify(value)) } catch { /* storage may be unavailable in private browsing */ }
}

export function getVideoResume(id: string) { return Number(readLocalState(`video:${id}:resume`, 0)) || 0 }
export function saveVideoResume(id: string, seconds: number) { writeLocalState(`video:${id}:resume`, Number(seconds.toFixed(2))) }
export const newActivity = (label: string, kind: ActivityEvent['kind']): ActivityEvent => ({ id: `${Date.now()}-${Math.random()}`, label, kind, time: new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit' }).format(new Date()) })
