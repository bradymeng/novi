import { useEffect, useState } from 'react'

/**
 * Works like useState, but remembers the value on this device (in the browser's
 * localStorage), so it is still there after a reload or after closing the app.
 */
export function usePersistentState<T>(key: string, initial: T) {
  const storageKey = `novi:${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      return stored === null ? initial : (JSON.parse(stored) as T)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // Storage can be unavailable (e.g. private browsing). The app still works, it just won't remember.
    }
  }, [storageKey, value])

  return [value, setValue] as const
}
