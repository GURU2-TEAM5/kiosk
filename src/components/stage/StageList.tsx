import Button from '@/components/common/Button'
import { cn } from '@/lib/cn'
import { STAGES } from '@/lib/stages'
import { useProgressStore } from '@/stores/progressStore'
import type { Stage } from '@/types/stage'
import { canEarnPoints } from '@/utils/stage'

export default function StageList({ onStart }: { onStart: (stage: Stage) => void }) {
  const points = useProgressStore((state) => state.points)

  return (
    <section aria-labelledby="stage-title" className="mt-4">
      <h2 id="stage-title" className="text-2xl font-bold">
        연습할 단계를 골라 주세요
      </h2>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {STAGES.map((stage) => {
          const isOpen = points >= stage.minPoints
          const isCurrent = canEarnPoints(stage.id, points)
          return (
            <li
              key={stage.id}
              className={cn(
                'flex flex-col gap-3 rounded-2xl border-2 border-slate-300 bg-white p-5 text-lg',
                isCurrent && 'border-4 border-brand',
                !isOpen && 'bg-slate-100',
              )}
            >
              <h3 className="text-2xl font-black">{stage.id}단계</h3>
              <p className="grow">{stage.summary}</p>
              {!isOpen && (
                <p className="font-bold">
                  {stage.minPoints}점이 되면 열립니다. 지금은 {points}점입니다.
                </p>
              )}
              {isOpen && !isCurrent && <p>포인트 없이 연습합니다.</p>}
              <Button
                disabled={!isOpen}
                variant={isCurrent ? 'primary' : 'secondary'}
                aria-label={isOpen ? `${stage.id}단계 시작하기` : `${stage.id}단계 잠김`}
                onClick={() => onStart(stage.id)}
              >
                {isOpen ? '시작하기' : '잠김'}
              </Button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
