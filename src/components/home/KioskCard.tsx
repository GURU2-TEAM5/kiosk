import { Link } from 'react-router'
import type { Kiosk } from '@/types/kiosk'

export default function KioskCard({ kiosk }: { kiosk: Kiosk }) {
  return (
    <Link
      to={`/practice/${kiosk.id}`}
      className="flex flex-col gap-4 rounded-2xl border-2 border-slate-300 bg-white p-6 hover:border-brand focus-visible:border-brand focus-visible:outline-none"
    >
      <div className="flex h-50 items-center justify-center">
        <img
          src={kiosk.thumbnailUrl}
          alt={`${kiosk.name} 아이콘`}
          className="h-full w-full object-contain"
        />
      </div>
      <span className="text-2xl font-bold">{kiosk.name}</span>
    </Link>
  )
}
