import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** 단계가 바뀌면 제목으로 초점을 옮겨 화면 읽기 프로그램이 새 단계를 읽게 합니다. */
export default function StepHeading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return (
    <h2 ref={ref} tabIndex={-1} className={cn('text-2xl font-bold outline-none', className)}>
      {children}
    </h2>
  )
}
