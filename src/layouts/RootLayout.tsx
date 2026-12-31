import { Link, Outlet } from 'react-router'
import FontSizeControl from '@/components/common/FontSizeControl'
import { useApplyFontSize } from '@/hooks/useApplyFontSize'

export default function RootLayout() {
  useApplyFontSize()

  return (
    <div className="min-h-dvh">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link to="/" className="flex min-h-12 items-center text-xl font-bold">
            눌러봐! 주문친구
          </Link>
          <FontSizeControl />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">
        <Outlet />
      </main>
    </div>
  )
}
