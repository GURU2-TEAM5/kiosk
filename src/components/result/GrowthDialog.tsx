import ResultDialog from '@/components/result/ResultDialog'
import type { Stage } from '@/types/stage'

interface GrowthDialogProps {
  /** 방금 마친 단계 */
  finishedStage: Stage
  onNext: () => void
}

/** 단계를 마쳤을 때 성공 팝업 다음에 보여 줍니다. */
export default function GrowthDialog({ finishedStage, onNext }: GrowthDialogProps) {
  if (finishedStage === 1) {
    return (
      <ResultDialog
        image="/ranks/regular.webp"
        imageAlt="단골 손님 등급 곰"
        title="단골 손님이 되었어요!"
        buttonLabel="2단계 시작하기"
        onNext={onNext}
      >
        <p className="text-xl font-bold text-accent">2단계가 열렸습니다</p>
        <p>이제 메뉴 2가지를 주문해 봅니다</p>
      </ResultDialog>
    )
  }

  if (finishedStage === 2) {
    return (
      <ResultDialog
        image="/bears/stage3.webp"
        imageAlt="도장이 가득한 카드를 든 곰"
        title="3단계가 열렸습니다"
        buttonLabel="3단계 시작하기"
        onNext={onNext}
      >
        <p>뒤에 사람이 기다리는 상황에서 3분 안에 주문해 봅니다</p>
        <p className="font-bold text-accent">3번 성공하면 주문 달인이 됩니다</p>
      </ResultDialog>
    )
  }

  return (
    <ResultDialog
      image="/ranks/master.webp"
      imageAlt="주문 달인 등급 곰"
      title="주문 달인이 되었어요!"
      buttonLabel="단계 고르기"
      onNext={onNext}
    >
      <p className="text-xl font-bold text-accent">모든 단계를 마쳤습니다</p>
      <p>원하는 단계를 골라 계속 연습해 보세요</p>
    </ResultDialog>
  )
}
