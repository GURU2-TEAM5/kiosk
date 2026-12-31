import ResultDialog from '@/components/result/ResultDialog'
import { MISSION_POINTS, SUCCESSES_PER_STAGE } from '@/lib/stages'
import type { Stage } from '@/types/stage'
import { countSuccesses } from '@/utils/stage'

const BEARS: Record<Stage, { image: string; alt: string }> = {
  1: { image: '/bears/stage1.webp', alt: '영수증을 들고 기뻐하는 곰' },
  2: { image: '/bears/stage2.webp', alt: '음식 쟁반을 들고 손을 흔드는 곰' },
  3: { image: '/bears/stage3.webp', alt: '도장이 가득한 카드를 든 곰' },
}

const NEXT_GOAL: Record<Stage, string> = {
  1: '단골 손님이 됩니다',
  2: '3단계가 열립니다',
  3: '주문 달인이 됩니다',
}

interface SuccessDialogProps {
  stage: Stage
  /** 점수를 받았으면 받은 뒤의 점수, 지난 단계를 다시 연습했으면 null */
  pointsAfter: number | null
  onNext: () => void
}

export default function SuccessDialog({ stage, pointsAfter, onNext }: SuccessDialogProps) {
  const bear = BEARS[stage]

  if (pointsAfter === null) {
    return (
      <ResultDialog
        image={bear.image}
        imageAlt={bear.alt}
        title="미션 성공!"
        buttonLabel="다음 미션"
        onNext={onNext}
      >
        <p>이미 마친 단계라 포인트는 쌓이지 않습니다</p>
      </ResultDialog>
    )
  }

  const successes = countSuccesses(stage, pointsAfter)
  const left = SUCCESSES_PER_STAGE - successes

  return (
    <ResultDialog
      image={bear.image}
      imageAlt={bear.alt}
      title={
        <>
          <span className="mb-1 block text-xl">미션 성공!</span>
          <span className="text-accent">{MISSION_POINTS}포인트 적립!</span>
        </>
      }
      buttonLabel={left === 0 ? '다음' : '다음 미션'}
      onNext={onNext}
    >
      <div
        role="img"
        aria-label={`${stage}단계에서 ${SUCCESSES_PER_STAGE}번 중 ${successes}번 성공`}
        className="flex gap-2"
      >
        {Array.from({ length: SUCCESSES_PER_STAGE }, (_, index) => (
          <svg
            key={index}
            aria-hidden="true"
            viewBox="0 0 24 24"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className={
              index < successes
                ? 'size-11 fill-amber-400 stroke-amber-700'
                : 'size-11 fill-white stroke-slate-500'
            }
          >
            <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
          </svg>
        ))}
      </div>
      <p>
        {left === 0 ? `${stage}단계를 마쳤습니다` : `${left}번 더 성공하면 ${NEXT_GOAL[stage]}`}
      </p>
    </ResultDialog>
  )
}
