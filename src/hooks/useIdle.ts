import { useCallback, useEffect, useState } from 'react'

const ACTIVITY_EVENTS = ['pointerdown', 'keydown', 'wheel'] as const

/**
 * delay(밀리초) 동안 터치, 클릭, 키보드 입력, 휠 조작이 없으면 isIdle이 참이 됩니다.
 * 참이 된 뒤에는 화면을 눌러도 바뀌지 않고, dismiss를 불러야 다시 시간을 잽니다.
 */
export function useIdle(delay: number, enabled: boolean) {
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    if (!enabled || isIdle) return

    let timer = setTimeout(() => setIsIdle(true), delay)
    const restart = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setIsIdle(true), delay)
    }

    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, restart, { passive: true }))
    return () => {
      clearTimeout(timer)
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, restart))
    }
  }, [delay, enabled, isIdle])

  const dismiss = useCallback(() => setIsIdle(false), [])

  return { isIdle, dismiss }
}
