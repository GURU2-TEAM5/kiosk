import ResultDialog from '@/components/result/ResultDialog'

interface TimeOverDialogProps {
  onRetry: () => void
  onAddTime: () => void
}

export default function TimeOverDialog({ onRetry, onAddTime }: TimeOverDialogProps) {
  return (
    <ResultDialog
      image="/bears/retry.webp"
      imageAlt="두 손을 쥐고 응원하는 곰"
      title="시간이 다 됐어요"
      buttonLabel="1분 더하고 이어서 하기"
      onNext={onAddTime}
      secondary={{ label: '처음부터 다시 해보기', onClick: onRetry }}
    >
      <p>포인트는 줄지 않습니다</p>
    </ResultDialog>
  )
}
