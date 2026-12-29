import { Link, useParams } from 'react-router'
import RestaurantKiosk from '@/components/restaurant/RestaurantKiosk'
import { KIOSKS } from '@/lib/kiosks'
import NotFoundPage from '@/pages/NotFoundPage'

export default function PracticePage() {
  const { kioskId } = useParams()
  const kiosk = KIOSKS.find(({ id }) => id === kioskId)

  if (!kiosk) return <NotFoundPage />

  return (
    <>
      <h1 className="text-3xl font-bold">{kiosk.name}</h1>
      {kiosk.id === 'restaurant' ? (
        <RestaurantKiosk />
      ) : (
        <p className="mt-3 text-lg">주문 연습 화면을 준비하고 있습니다.</p>
      )}
      <Link
        to="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-brand px-5 font-semibold text-white"
      >
        처음으로
      </Link>
    </>
  )
}
