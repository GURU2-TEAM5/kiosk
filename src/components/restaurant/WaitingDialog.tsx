import Dialog from '@/components/common/Dialog'

interface WaitingDialogProps {
  people: number
  onClose: () => void
}

/** X 버튼을 눌러야만 닫힙니다. */
export default function WaitingDialog({ people, onClose }: WaitingDialogProps) {
  return (
    <Dialog labelledBy="waiting-title" className="border-4 border-accent p-5">
      <div className="flex justify-end">
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="flex size-15 cursor-pointer items-center justify-center rounded-xl border-2 border-slate-500 bg-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" />
          </svg>
        </button>
      </div>
      <h2 id="waiting-title" className="pt-3 pb-10 text-center text-3xl font-black">
        뒤에 대기 인원이 <span className="text-accent">{people}명</span> 있습니다
      </h2>
    </Dialog>
  )
}
