import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface DialogProps {
  /** 제목 요소의 id. 화면 읽기 프로그램이 팝업 이름으로 읽습니다. */
  labelledBy: string
  /** 있으면 Esc로 닫을 수 있습니다. 없으면 팝업 안의 버튼으로만 닫힙니다. */
  onClose?: () => void
  className?: string
  children: ReactNode
}

export default function Dialog({ labelledBy, onClose, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    // 버튼에 초점이 가면 긴 팝업이 아래로 밀려서, 팝업 자체에 초점을 둡니다.
    dialog?.focus()
    if (dialog) dialog.scrollTop = 0
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby={labelledBy}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        onClose?.()
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose?.()
      }}
      className={cn(
        'm-auto max-h-[94dvh] w-[min(94vw,32rem)] overflow-y-auto rounded-2xl bg-white p-6 text-ink outline-none backdrop:bg-black/60',
        className,
      )}
    >
      {children}
    </dialog>
  )
}
