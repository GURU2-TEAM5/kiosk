import { useEffect, useRef, type ReactNode } from 'react'

/** 단계가 바뀌면 제목으로 초점을 옮겨 화면 읽기 프로그램이 새 단계를 읽게 합니다. */
export default function StepHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <h2 ref={ref} tabIndex={-1} className="text-2xl font-bold outline-none">
      {children}
    </h2>
  )
}
