import Button from '@/components/common/Button'
import Dialog from '@/components/common/Dialog'
import './RotateDialog.css'

interface RotateDialogProps {
  onContinue: () => void
}

export default function RotateDialog({ onContinue }: RotateDialogProps) {
  return (
    <Dialog labelledBy="rotate-title" onClose={onContinue} className="text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto mb-4 size-24 text-brand"
      >
        <g className="origin-center motion-safe:animate-[rotate-phone_2.6s_ease-in-out_infinite]">
          <rect x="30" y="15" width="36" height="66" rx="6" />
          <path d="M44 73h8" />
        </g>
        <path d="M70 10a44 44 0 0 1 22 38m-8-8 8 8 3-10M26 86A44 44 0 0 1 4 48m8 8-8-8-3 10" />
      </svg>
      <h2 id="rotate-title" className="text-2xl font-bold">
        화면을 가로로 돌려주세요
      </h2>
      <p className="mt-4 text-lg">가로 화면에서 식당 키오스크를 연습할 수 있어요.</p>
      <p className="mt-3 text-slate-600">화면이 돌아가지 않으면 자동 회전을 켜주세요.</p>
      <Button variant="secondary" className="mt-6 w-full" onClick={onContinue}>
        세로로 계속하기
      </Button>
    </Dialog>
  )
}
