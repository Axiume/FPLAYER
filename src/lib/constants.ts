/**
 * Application-wide constants and configuration
 */

export const PLAYER_DEFAULTS = {
  initialVolume: 0.72,
  sleepTimerMaxMinutes: 120,
  bufferLoadingTimeout: 15000, // ms
} as const

export const AUDIO_ANALYSIS = {
  fftSize: 256,
  bassRange: { start: 0, end: 8 },
  midRange: { start: 8, end: 32 },
  trebleRange: { start: 32, end: 80 },
  // Weights for energy calculation (sum = 1.0)
  weights: { bass: 0.55, mid: 0.3, treble: 0.15 },
  fallbackPulseRate: 3.2, // frequency for simulated pulse when analyser unavailable
} as const

export const ANIMATION_SETTINGS = {
  starFieldCounts: { cinematic: 240, balanced: 150, quiet: 72 },
  canvasRefreshRate: 60, // frames per second
  moonSpinDuration: 20, // seconds
  moonPulseDuration: 3.2, // seconds
} as const

export const STORAGE_PREFIX = 'fplayer:lunar:v2:'

export const EASTER_EGGS = {
  // Triple-click the moon for a special effect
  moonMagicClick: 3,
  // Hold down both volume arrows for hidden menu
  secretMenuKeyCombo: ['v', 'ctrl'] as const,
} as const
