import { useEffect, useState } from 'react'

export default function usePortrait() {
  const [media] = useState(() =>
    window.matchMedia?.('(orientation: portrait) and (max-width: 1024px)'),
  )
  const [showGuide, setShowGuide] = useState(false)

  useEffect(() => {
    if (!media) return
    function handleChange(event: MediaQueryListEvent) {
      if (!event.matches) setShowGuide(false)
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [media])

  return {
    showGuide,
    checkOrientation: () => setShowGuide(media?.matches ?? false),
    dismissGuide: () => setShowGuide(false),
  }
}
