import KioskCard from '@/components/home/KioskCard'
import RankCard from '@/components/home/RankCard'
import { KIOSKS } from '@/lib/kiosks'
import { useProgressStore } from '@/stores/progressStore'

export default function HomePage() {
  const points = useProgressStore((s) => s.points)
  return (
    <>
      <h1 className="text-3xl font-bold">어떤 키오스크를 연습할까요?</h1>
      <p className="mt-3 text-lg">연습 화면이라 실제로 주문하거나 결제하지 않습니다.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {KIOSKS.map((kiosk) => (
          <li key={kiosk.id} className="grid">
            <KioskCard kiosk={kiosk} />
          </li>
        ))}
      </ul>
      {/* 연습을 한 번이라도 해서 포인트를 얻었을 때만 표시 */}
      {points > 0 && <RankCard />}
    </>
  )
}
