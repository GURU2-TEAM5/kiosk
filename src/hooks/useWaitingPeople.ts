import { useCallback, useEffect, useState } from 'react'
import type { WaitingRule } from '@/types/stage'

const ACTIVITY_EVENTS = ['pointerdown', 'keydown', 'wheel'] as const

/**
 * 정한 시간마다 대기 인원을 1명씩 늘리고 팝업을 엽니다.
 * 팝업이 열려 있는 동안에는 시간을 재지 않고, 닫으면 처음부터 다시 잽니다.
 */
export function useWaitingPeople(rule: WaitingRule | undefined, running: boolean) {
  const [people, setPeople] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const canGrow = rule !== undefined && people < rule.maxPeople

  useEffect(() => {
    if (!rule || !canGrow || !running || isOpen) return

    const start = () =>
      setTimeout(() => {
        setPeople((count) => count + 1)
        setIsOpen(true)
      }, rule.everySeconds * 1000)

    let timer = start()
    if (rule.mode === 'elapsed') return () => clearTimeout(timer)

    const restart = () => {
      clearTimeout(timer)
      timer = start()
    }
    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, restart, { passive: true }))
    return () => {
      clearTimeout(timer)
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, restart))
    }
  }, [rule, canGrow, running, isOpen])

  const close = useCallback(() => setIsOpen(false), [])

  return { people, isOpen, close }
}
