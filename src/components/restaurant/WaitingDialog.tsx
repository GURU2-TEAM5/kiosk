import { useEffect, useRef } from 'react'

/** 바깥을 누르거나 Esc를 눌러도 닫히지 않고, X 버튼을 눌러야 닫힙니다. */
export default function WaitingDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="waiting-title"
      onKeyDown={(event) => event.key === 'Escape' && event.preventDefault()}
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[min(92vw,32rem)] rounded-2xl border-4 border-accent p-5 text-ink backdrop:bg-black/60"
    >
      <div className="flex justify-end">
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="flex size-14 cursor-pointer items-center justify-center rounded-xl border-2 border-slate-400 bg-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" />
          </svg>
        </button>
      </div>
      <p id="waiting-title" className="px-2 pt-3 pb-8 text-center text-2xl font-bold">
        뒤에 대기 인원이 1명 있습니다
      </p>
    </dialog>
  )
}
