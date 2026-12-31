import { useEffect, useRef, useState } from 'react'
import Button from '@/components/common/Button'
import GrowthDialog from '@/components/result/GrowthDialog'
import RetryDialog from '@/components/result/RetryDialog'
import SuccessDialog from '@/components/result/SuccessDialog'
import TimeOverDialog from '@/components/result/TimeOverDialog'
import MenuStep from '@/components/restaurant/MenuStep'
import MissionBar from '@/components/restaurant/MissionBar'
import OrderSummary from '@/components/restaurant/OrderSummary'
import StepHeading from '@/components/restaurant/StepHeading'
import WaitingDialog from '@/components/restaurant/WaitingDialog'
import { useCountdown } from '@/hooks/useCountdown'
import { useOrder } from '@/hooks/useOrder'
import { useWaitingPeople } from '@/hooks/useWaitingPeople'
import { EXTRA_SECONDS, getStageRule, MISSION_POINTS, SUCCESSES_PER_STAGE } from '@/lib/stages'
import { useProgressStore } from '@/stores/progressStore'
import type { Mission } from '@/types/order'
import type { Stage } from '@/types/stage'
import { findDifferences, type MissionDifference } from '@/utils/order'
import { canEarnPoints, countSuccesses } from '@/utils/stage'

type Result =
  | { type: 'retry'; differences: MissionDifference[] }
  | { type: 'success'; pointsAfter: number | null }
  | { type: 'growth' }

interface OrderSessionProps {
  stage: Stage
  mission: Mission
  /** 같은 미션을 처음부터 다시 합니다. */
  onRetry: () => void
  /** 같은 단계의 새 미션을 시작합니다. */
  onNextMission: () => void
  /** 단계를 마치고 성장 팝업까지 본 뒤에 부릅니다. */
  onStageFinished: () => void
}

/** 미션 하나를 주문하는 화면입니다. 새 미션은 key를 바꿔 처음부터 시작합니다. */
export default function OrderSession({
  stage,
  mission,
  onRetry,
  onNextMission,
  onStageFinished,
}: OrderSessionProps) {
  const rule = getStageRule(stage)
  const order = useOrder()
  const { step, setStep, cart, diningType } = order
  const [result, setResult] = useState<Result | null>(null)
  const isOrdering = step !== 'done'
  const screenRef = useRef<HTMLDivElement>(null)

  // 단계가 바뀔 때마다 미션과 키오스크가 함께 보이는 위치로 맞춥니다.
  useEffect(() => {
    screenRef.current?.scrollIntoView({ block: 'start' })
  }, [step])

  // 제한시간이 끝나면 대기 인원도 멈추고, 대기 팝업이 떠 있으면 제한시간도 멈춥니다.
  const [isWaitingOpen, setIsWaitingOpen] = useState(false)
  const time = useCountdown(rule.timeLimitSeconds, isOrdering && !isWaitingOpen)
  const waiting = useWaitingPeople(rule.waiting, isOrdering && !time.isOver)
  if (waiting.isOpen !== isWaitingOpen) setIsWaitingOpen(waiting.isOpen)

  function pay() {
    setStep('done')
    if (!diningType) return
    const differences = findDifferences(mission, cart, diningType)
    if (differences.length > 0) {
      setResult({ type: 'retry', differences })
      return
    }
    const { points, addPoints } = useProgressStore.getState()
    const earns = canEarnPoints(stage, points)
    if (earns) addPoints(MISSION_POINTS)
    setResult({ type: 'success', pointsAfter: earns ? points + MISSION_POINTS : null })
  }

  function closeSuccess(pointsAfter: number | null) {
    const finished =
      pointsAfter !== null && countSuccesses(stage, pointsAfter) === SUCCESSES_PER_STAGE
    if (finished) setResult({ type: 'growth' })
    else onNextMission()
  }

  return (
    <div
      ref={screenRef}
      className="mt-4 flex min-h-[min(calc(100dvh-1rem),54rem)] scroll-mt-2 flex-col gap-3"
    >
      <MissionBar
        stage={stage}
        mission={mission}
        secondsLeft={time.left}
        onAddTime={() => time.addSeconds(EXTRA_SECONDS)}
      />

      <section
        aria-label="키오스크 화면"
        className="flex shrink-0 grow basis-[32rem] flex-col overflow-hidden rounded-2xl border-8 border-ink bg-surface"
      >
        {step === 'menu' ? (
          <MenuStep
            cart={cart}
            onAdd={order.addItem}
            onChangeQuantity={order.changeQuantity}
            onOrder={() => setStep('review')}
          />
        ) : (
          <div className="flex min-h-0 grow flex-col overflow-y-auto">
            <div className="m-auto w-full max-w-3xl p-5">
              {step === 'dining' && (
                <div className="text-center">
                  <StepHeading>어디에서 드시나요?</StepHeading>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Button
                      className="min-h-32 text-2xl sm:min-h-40"
                      onClick={() => order.chooseDining('here')}
                    >
                      매장에서 먹기
                    </Button>
                    <Button
                      className="min-h-32 text-2xl sm:min-h-40"
                      onClick={() => order.chooseDining('takeout')}
                    >
                      포장하기
                    </Button>
                  </div>
                </div>
              )}

              {step === 'review' && (
                <>
                  <StepHeading>주문한 내용이 맞나요?</StepHeading>
                  <div className="mt-5">
                    <OrderSummary cart={cart} diningType={diningType} />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <Button variant="secondary" onClick={() => setStep('menu')}>
                      메뉴 다시 고르기
                    </Button>
                    <Button onClick={() => setStep('payment')}>결제하기</Button>
                  </div>
                </>
              )}

              {step === 'payment' && (
                <div className="text-center">
                  <StepHeading>카드를 넣어 주세요</StepHeading>
                  <p className="mt-3 text-lg">
                    연습이라 실제 카드는 필요 없습니다. 아래 버튼을 누르면 카드를 넣은 것으로
                    합니다.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <Button variant="secondary" onClick={() => setStep('review')}>
                      이전으로
                    </Button>
                    <Button onClick={pay}>카드 넣기</Button>
                  </div>
                </div>
              )}

              {step === 'done' && (
                <>
                  <h2 className="text-2xl font-bold">주문을 마쳤습니다</h2>
                  <div className="mt-5">
                    <OrderSummary cart={cart} diningType={diningType} />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </section>

      {isOrdering && waiting.isOpen && (
        <WaitingDialog people={waiting.people} onClose={waiting.close} />
      )}
      {isOrdering && time.isOver && (
        <TimeOverDialog onRetry={onRetry} onAddTime={() => time.addSeconds(EXTRA_SECONDS)} />
      )}
      {result?.type === 'retry' && (
        <RetryDialog differences={result.differences} onRetry={onRetry} />
      )}
      {result?.type === 'success' && (
        <SuccessDialog
          stage={stage}
          pointsAfter={result.pointsAfter}
          onNext={() => closeSuccess(result.pointsAfter)}
        />
      )}
      {result?.type === 'growth' && <GrowthDialog finishedStage={stage} onNext={onStageFinished} />}
    </div>
  )
}
