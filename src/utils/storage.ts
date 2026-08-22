/**
 * Storage utilities with encryption support
 */

const PREFIX = 'fplayer:lunar:v2:'
const SENSITIVE_KEYS = ['password', 'token', 'secret']

export function isKeyedSensitive(key: string): boolean {
  return SENSITIVE_KEYS.some((s) => key.toLowerCase().includes(s))
}

export function encryptString(str: string): string {
  try {
    return btoa(encodeURIComponent(str))
  } catch {
    return str
  }
}

export function decryptString(str: string): string {
  try {
    return decodeURIComponent(atob(str))
  } catch {
    return str
  }
}

export function saveToStorage<T>(key: string, value: T): boolean {
  try {
    const fullKey = PREFIX + key
    const isSensitive = isKeyedSensitive(key)
    const valueStr = JSON.stringify(value)
    const finalValue = isSensitive ? encryptString(valueStr) : valueStr

    window.localStorage.setItem(fullKey, finalValue)
    return true
  } catch (error) {
    console.warn(`Failed to save to storage: ${key}`, error)
    return false
  }
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const fullKey = PREFIX + key
    const raw = window.localStorage.getItem(fullKey)

    if (!raw) return fallback

    const isSensitive = isKeyedSensitive(key)
    const valueStr = isSensitive ? decryptString(raw) : raw
    return JSON.parse(valueStr) as T
  } catch (error) {
    console.warn(`Failed to load from storage: ${key}`, error)
    return fallback
  }
}

export function removeFromStorage(key: string): boolean {
  try {
    const fullKey = PREFIX + key
    window.localStorage.removeItem(fullKey)
    return true
  } catch (error) {
    console.warn(`Failed to remove from storage: ${key}`, error)
    return false
  }
}

export function clearStorage(): boolean {
  try {
    const keys = Object.keys(window.localStorage)
    keys.forEach((key) => {
      if (key.startsWith(PREFIX)) {
        window.localStorage.removeItem(key)
      }
    })
    return true
  } catch (error) {
    console.warn('Failed to clear storage', error)
    return false
  }
}
