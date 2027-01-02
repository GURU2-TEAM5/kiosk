import { MISSION_POINTS } from '@/lib/stages'
import { useProgressStore } from '@/stores/progressStore'
import { getNextRank, getRank } from '@/utils/rank'

/** 미션에 성공해 포인트를 더한 뒤에 보여 줍니다. */
export default function MissionReward() {
  const points = useProgressStore((state) => state.points)
  const rank = getRank(points)
  const next = getNextRank(points)
  const rankedUp = getRank(points - MISSION_POINTS).id !== rank.id

  return (
    <div className="mt-5 flex flex-wrap items-center gap-5 rounded-xl border-2 border-slate-300 bg-white p-5 text-lg">
      <img
        src={rank.image}
        alt={`${rank.name} 등급 곰 캐릭터`}
        width={640}
        height={640}
        className="w-40 rounded-xl"
      />
      <div>
        <p className="text-xl font-bold text-accent">
          {MISSION_POINTS}점을 받아 {points.toLocaleString('ko-KR')}점이 됐습니다
        </p>
        <p className="mt-1 font-bold">
          {rankedUp ? `${rank.name} 등급으로 올라갔습니다!` : `지금 등급은 ${rank.name}입니다.`}
        </p>
        {next && (
          <p className="mt-1">
            {next.name}까지 {next.minPoints - points}점 남았습니다.
          </p>
        )}
      </div>
    </div>
  )
}
