import { useSyncExternalStore } from 'react'

export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
  )
}

/** Vertical: el video va arriba y el texto abajo. */
export const STACKED = '(max-width: 820px), (orientation: portrait)'
export const REDUCED = '(prefers-reduced-motion: reduce)'
