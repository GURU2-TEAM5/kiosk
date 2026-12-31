import ResultDialog from '@/components/result/ResultDialog'
import type { MissionDifference } from '@/utils/order'

interface RetryDialogProps {
  differences: MissionDifference[]
  onRetry: () => void
}

export default function RetryDialog({ differences, onRetry }: RetryDialogProps) {
  return (
    <ResultDialog
      image="/bears/retry.webp"
      imageAlt="두 손을 쥐고 응원하는 곰"
      title="조금 다르게 주문했어요"
      buttonLabel="다시 해보기"
      onNext={onRetry}
    >
      <ul className="w-full space-y-2 text-left">
        {differences.map(({ expected, actual }) => (
          <li key={expected + actual} className="rounded-xl border-2 border-slate-300 px-4 py-2">
            <p className="flex flex-wrap gap-x-3">
              <strong className="w-20 shrink-0">미션</strong>
              <span className="flex-[1_1_9rem]">{expected}</span>
            </p>
            <p className="flex flex-wrap gap-x-3">
              <strong className="w-20 shrink-0">내 주문</strong>
              <span className="flex-[1_1_9rem]">{actual}</span>
            </p>
          </li>
        ))}
      </ul>
      <p>포인트는 줄지 않습니다</p>
    </ResultDialog>
  )
}
