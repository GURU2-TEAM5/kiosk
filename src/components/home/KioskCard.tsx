import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import type { Kiosk } from '@/types/kiosk'

export default function KioskCard({ kiosk }: { kiosk: Kiosk }) {
  return (
    <Link
      to={`/practice/${kiosk.id}`}
      className="flex flex-col gap-4 rounded-2xl border-2 border-slate-300 bg-white p-6 hover:border-brand"
    >
      <span aria-hidden="true" className="flex h-32 items-center justify-center">
        <span
          className={cn(
            'rounded-lg border-4 border-brand bg-brand/10',
            kiosk.orientation === 'landscape' ? 'h-20 w-36' : 'h-32 w-20',
          )}
        />
      </span>
      <span className="text-2xl font-bold">{kiosk.name}</span>
      <span>{kiosk.description}</span>
    </Link>
  )
}
