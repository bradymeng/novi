import { useEffect, useState } from 'react'
import { fallbackStories, type Story } from './data/stories'

/**
 * Loads today's stories from /stories.json (refreshed every morning).
 * Shows the built-in sample stories until it arrives, or if it can't be loaded.
 */
export function useStories() {
  const [stories, setStories] = useState<Story[]>(fallbackStories)

  useEffect(() => {
    let cancelled = false
    fetch('/stories.json', { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { stories?: Story[] } | null) => {
        if (!cancelled && data?.stories?.length) setStories(data.stories)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return stories
}
