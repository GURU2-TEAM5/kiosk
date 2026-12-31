import { cn } from '@/lib/cn'
import type { Mission } from '@/types/order'
import type { Stage } from '@/types/stage'
import { formatTime } from '@/utils/formatTime'
import { missionText } from '@/utils/mission'

interface MissionBarProps {
  stage: Stage
  mission: Mission
  /** 제한시간이 없는 단계에서는 undefined */
  secondsLeft?: number
  onAddTime: () => void
}

export default function MissionBar({ stage, mission, secondsLeft, onAddTime }: MissionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border-2 border-accent bg-orange-50 p-3 text-lg">
      <p className="min-w-0 flex-[1_1_18rem]">
        <strong className="text-accent">{stage}단계 미션</strong> {missionText(mission)}
      </p>
      {secondsLeft !== undefined && (
        <div className="flex flex-wrap items-center gap-3">
          <p role="timer" className={cn('font-bold', secondsLeft <= 30 && 'text-accent')}>
            남은 시간 <span className="text-xl tabular-nums">{formatTime(secondsLeft)}</span>
          </p>
          <button
            type="button"
            onClick={onAddTime}
            className="min-h-12 cursor-pointer rounded-lg border-2 border-slate-500 bg-white px-4 font-bold"
          >
            1분 더하기
          </button>
        </div>
      )}
    </div>
  )
}
