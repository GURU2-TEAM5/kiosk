import Button from '@/components/common/Button'
import { useProgressStore } from '@/stores/progressStore'
import { getNextRank, getRank } from '@/utils/rank'
import { getCurrentStage } from '@/utils/stage'

export default function RankCard() {
  const { points, resetPoints } = useProgressStore()
  const rank = getRank(points)
  const next = getNextRank(points)

  function handleReset() {
    if (window.confirm('모은 포인트를 지우고 첫 손님부터 다시 시작할까요?')) resetPoints()
  }

  return (
    <section
      aria-label="내 등급"
      className="mt-10 grid items-center gap-6 rounded-2xl border-2 border-slate-300 bg-white p-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <img
        src={rank.image}
        alt={`${rank.name} 등급 곰 캐릭터`}
        width={640}
        height={640}
        className="mx-auto w-full max-w-64 rounded-xl"
      />
      <div className="text-lg">
        <h2 className="text-2xl font-bold">{rank.name}</h2>
        <p className="mt-2 text-xl font-bold">{points.toLocaleString('ko-KR')}점</p>
        {next && <p className="mt-1">지금 {getCurrentStage(points)}단계를 연습하고 있습니다.</p>}
        {next ? (
          <>
            <div
              role="progressbar"
              aria-label={`${next.name}까지 진행`}
              aria-valuemin={rank.minPoints}
              aria-valuemax={next.minPoints}
              aria-valuenow={points}
              className="mt-3 h-5 overflow-hidden rounded-full border-2 border-slate-400 bg-white"
            >
              <div
                className="h-full bg-brand"
                style={{
                  width: `${((points - rank.minPoints) / (next.minPoints - rank.minPoints)) * 100}%`,
                }}
              />
            </div>
            <p className="mt-1">
              {next.name}까지 {next.minPoints - points}점 남았습니다.
            </p>
          </>
        ) : (
          <p className="mt-3">가장 높은 등급입니다.</p>
        )}
        <p className="mt-3">포인트는 이 기기에만 저장됩니다.</p>
        {points > 0 && (
          <Button variant="secondary" className="mt-4" onClick={handleReset}>
            처음부터 다시 하기
          </Button>
        )}
      </div>
    </section>
  )
}
