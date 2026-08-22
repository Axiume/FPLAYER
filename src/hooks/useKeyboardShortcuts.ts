import { useCallback, useEffect, useRef, useState } from 'react'

export interface KeyBinding {
  key: string
  ctrlKey?: boolean
  shiftKey?: boolean
  altKey?: boolean
  action: () => void
  description: string
}

export function useKeyboardShortcuts(bindings: KeyBinding[]) {
  const bindingsRef = useRef<KeyBinding[]>(bindings)

  useEffect(() => {
    bindingsRef.current = bindings
  }, [bindings])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement

      // Don't trigger shortcuts in input fields
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return
      }

      for (const binding of bindingsRef.current) {
        const keyMatch = event.key.toLowerCase() === binding.key.toLowerCase()
        const ctrlMatch = binding.ctrlKey ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey
        const shiftMatch = binding.shiftKey ? event.shiftKey : !event.shiftKey
        const altMatch = binding.altKey ? event.altKey : !event.altKey

        if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
          event.preventDefault()
          binding.action()
          break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return { bindings }
}
