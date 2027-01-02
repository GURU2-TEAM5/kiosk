import { useState } from 'react'
import OrderSession from '@/components/restaurant/OrderSession'
import RotateDialog from '@/components/restaurant/RotateDialog'
import StageList from '@/components/stage/StageList'
import usePortrait from '@/hooks/usePortrait'
import type { Mission } from '@/types/order'
import type { Stage } from '@/types/stage'
import { createMission } from '@/utils/mission'

interface Session {
  id: number
  stage: Stage
  mission: Mission
}

export default function RestaurantKiosk() {
  /** null이면 단계를 고르는 화면입니다. */
  const [session, setSession] = useState<Session | null>(null)
  const { showGuide, checkOrientation, dismissGuide } = usePortrait()

  function start(stage: Stage) {
    setSession({
      id: (session?.id ?? 0) + 1,
      stage,
      mission: createMission(stage, session?.mission),
    })
  }

  function startPractice(stage: Stage) {
    checkOrientation()
    start(stage)
  }

  if (!session) return <StageList onStart={startPractice} />
  if (showGuide) return <RotateDialog onContinue={dismissGuide} />

  const { id, stage, mission } = session

  return (
    <OrderSession
      key={id}
      stage={stage}
      mission={mission}
      onRetry={() => setSession({ ...session, id: id + 1 })}
      onNextMission={() => start(stage)}
      onStageFinished={() => (stage === 3 ? setSession(null) : start(stage === 1 ? 2 : 3))}
    />
  )
}
