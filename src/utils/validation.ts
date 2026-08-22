/**
 * Validation utilities for audio tracks and settings
 */

export interface ValidationError {
  field: string
  message: string
}

export function validateTrackUrl(url: string): ValidationError[] {
  const errors: ValidationError[] = []

  if (!url || url.trim() === '') {
    errors.push({ field: 'url', message: 'Track URL is required' })
  } else if (!/^https?:\/\/.+/.test(url)) {
    errors.push({ field: 'url', message: 'Must be a valid HTTP(S) URL' })
  }

  return errors
}

export function validateTrackData(data: {
  title?: string
  artist?: string
  album?: string
  audio?: string
  cover?: string
}): ValidationError[] {
  const errors: ValidationError[] = []

  if (!data.title || data.title.trim() === '') {
    errors.push({ field: 'title', message: 'Title is required' })
  }
  if (!data.artist || data.artist.trim() === '') {
    errors.push({ field: 'artist', message: 'Artist is required' })
  }
  if (!data.album || data.album.trim() === '') {
    errors.push({ field: 'album', message: 'Album is required' })
  }

  const audioErrors = validateTrackUrl(data.audio || '')
  const coverErrors = validateTrackUrl(data.cover || '')

  errors.push(...audioErrors.map((e) => ({ ...e, field: 'audio' })))
  errors.push(...coverErrors.map((e) => ({ ...e, field: 'cover' })))

  return errors
}

export function validateVolume(volume: number): boolean {
  return volume >= 0 && volume <= 1
}

export function validatePlaybackState(state: {
  progress?: number
  volume?: number
  duration?: number
}): ValidationError[] {
  const errors: ValidationError[] = []

  if (state.progress !== undefined && (state.progress < 0 || state.progress > 1)) {
    errors.push({ field: 'progress', message: 'Progress must be between 0 and 1' })
  }
  if (state.volume !== undefined && !validateVolume(state.volume)) {
    errors.push({ field: 'volume', message: 'Volume must be between 0 and 1' })
  }
  if (state.duration !== undefined && state.duration < 0) {
    errors.push({ field: 'duration', message: 'Duration cannot be negative' })
  }

  return errors
}
