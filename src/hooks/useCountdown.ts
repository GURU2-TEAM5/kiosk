import { useEffect, useState } from 'react'

/** 1초씩 줄어드는 제한시간입니다. seconds가 없으면 시간을 재지 않습니다. */
export function useCountdown(seconds: number | undefined, running: boolean) {
  const [left, setLeft] = useState(seconds)
  const ticking = running && left !== undefined && left > 0

  useEffect(() => {
    if (!ticking) return
    const timer = setInterval(() => {
      setLeft((current) => (current === undefined ? current : Math.max(0, current - 1)))
    }, 1000)
    return () => clearInterval(timer)
  }, [ticking])

  const addSeconds = (extra: number) =>
    setLeft((current) => (current === undefined ? current : current + extra))

  return { left, isOver: left === 0, addSeconds }
}
