import Button from '@/components/common/Button'
import MenuStep from '@/components/restaurant/MenuStep'
import MissionReward from '@/components/restaurant/MissionReward'
import OrderSummary from '@/components/restaurant/OrderSummary'
import StepHeading from '@/components/restaurant/StepHeading'
import WaitingDialog from '@/components/restaurant/WaitingDialog'
import { useIdle } from '@/hooks/useIdle'
import { useOrder } from '@/hooks/useOrder'
import { MISSION_POINTS } from '@/lib/ranks'
import { RESTAURANT_MISSION, RESTAURANT_MISSION_TEXT } from '@/lib/restaurantMenu'
import { useProgressStore } from '@/stores/progressStore'
import { isMissionComplete } from '@/utils/order'

/** 이 시간 동안 터치가 없으면 대기 인원 팝업을 띄웁니다. */
const IDLE_MS = 60_000

const bigChoice = 'min-h-40 text-2xl'

export default function RestaurantKiosk() {
  const { step, setStep, diningType, chooseDining, cart, addItem, changeQuantity, reset } =
    useOrder()
  const success = isMissionComplete(RESTAURANT_MISSION, cart, diningType)
  const addPoints = useProgressStore((state) => state.addPoints)
  const { isIdle, dismiss } = useIdle(IDLE_MS, step !== 'done')

  function pay() {
    if (success) addPoints(MISSION_POINTS)
    setStep('done')
  }

  return (
    <>
      <p className="mt-4 rounded-xl border-2 border-accent bg-orange-50 p-4 text-lg">
        <strong className="text-accent">오늘의 미션</strong> {RESTAURANT_MISSION_TEXT}
      </p>

      <section
        aria-label="키오스크 화면"
        className="mt-5 flex min-h-[32rem] flex-col overflow-hidden rounded-2xl border-8 border-ink bg-surface"
      >
        {step === 'dining' && (
          <div className="m-auto w-full max-w-3xl p-6 text-center">
            <StepHeading>어디에서 드시나요?</StepHeading>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Button className={bigChoice} onClick={() => chooseDining('here')}>
                매장에서 먹기
              </Button>
              <Button className={bigChoice} onClick={() => chooseDining('takeout')}>
                포장하기
              </Button>
            </div>
          </div>
        )}

        {step === 'menu' && (
          <MenuStep
            cart={cart}
            onAdd={addItem}
            onChangeQuantity={changeQuantity}
            onOrder={() => setStep('review')}
          />
        )}

        {step === 'review' && (
          <div className="m-auto w-full max-w-3xl p-6">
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
          </div>
        )}

        {step === 'payment' && (
          <div className="m-auto w-full max-w-3xl p-6 text-center">
            <StepHeading>카드를 넣어 주세요</StepHeading>
            <p className="mt-3 text-lg">
              연습이라 실제 카드는 필요 없습니다. 아래 버튼을 누르면 카드를 넣은 것으로 합니다.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Button variant="secondary" onClick={() => setStep('review')}>
                이전으로
              </Button>
              <Button onClick={pay}>💳 카드 넣기</Button>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="m-auto w-full max-w-3xl p-6">
            <StepHeading>
              {success ? '미션 성공! 주문을 잘 마쳤습니다' : '주문을 끝까지 마쳤습니다'}
            </StepHeading>
            {!success && (
              <p className="mt-3 text-lg">
                미션과 조금 다르게 주문했습니다. 위의 미션과 아래 주문 내용을 비교해 보세요.
              </p>
            )}
            {success && <MissionReward />}
            <div className="mt-5">
              <OrderSummary cart={cart} diningType={diningType} />
            </div>
            <Button className="mt-5 w-full" onClick={reset}>
              다시 연습하기
            </Button>
          </div>
        )}
      </section>

      {isIdle && <WaitingDialog onClose={dismiss} />}
    </>
  )
}
