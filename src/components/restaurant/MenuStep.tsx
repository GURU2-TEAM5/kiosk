import { useRef, useState } from 'react'
import Button from '@/components/common/Button'
import CartDialog from '@/components/restaurant/CartDialog'
import MenuCard from '@/components/restaurant/MenuCard'
import OptionDialog from '@/components/restaurant/OptionDialog'
import StepHeading from '@/components/restaurant/StepHeading'
import { cn } from '@/lib/cn'
import { RESTAURANT_CATEGORIES, RESTAURANT_MENU } from '@/lib/restaurantMenu'
import type { CartLine, MenuItem, MenuOption } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'
import { totalPrice } from '@/utils/order'
import StaffCallPanel from '@/components/restaurant/StaffCallPanel'
import { flushSync } from 'react-dom'
import type { StaffCallItem } from '@/types/staffCall'
import StaffCallDialog from '@/components/restaurant/StaffCallDialog'

interface MenuStepProps {
  cart: CartLine[]
  onAdd: (item: MenuItem, option?: MenuOption) => void
  onChangeQuantity: (line: CartLine, amount: number) => void
  onOrder: () => void
}

export default function MenuStep({ cart, onAdd, onChangeQuantity, onOrder }: MenuStepProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const [categoryId, setCategoryId] = useState(RESTAURANT_CATEGORIES[0].id)
  const [choosing, setChoosing] = useState<MenuItem | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isStaffCall, setIsStaffCall] = useState(false)
  const [staffCallItems, setStaffCallItems] = useState<StaffCallItem[] | null>(null)
  const count = cart.reduce((sum, line) => sum + line.quantity, 0)

  const sections = () =>
    Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-category]') ?? [])

  function moveTo(id: string) {
    if (isStaffCall) {
      flushSync(() => {
        setIsStaffCall(false)
      })
    }

    const section = sections().find((element) => element.dataset.category === id)
    if (listRef.current && section) listRef.current.scrollTop = section.offsetTop
    setCategoryId(id)
  }

  /** 메뉴를 넘기면 지금 보이는 종류를 왼쪽에 표시합니다. */
  function handleScroll() {
    const top = (listRef.current?.scrollTop ?? 0) + 24
    const visible = sections().findLast((element) => element.offsetTop <= top)
    if (visible?.dataset.category) setCategoryId(visible.dataset.category)
  }

  return (
    <div className="flex min-h-0 grow flex-col md:flex-row landscape:flex-row">
      <nav
        aria-label="메뉴 종류"
        className="flex shrink-0 flex-col gap-2 bg-ink p-2 md:w-44 md:p-3 landscape:overflow-y-auto landscape:max-md:w-32"
      >
        <div className="grid shrink-0 grid-cols-3 gap-1 md:flex md:flex-col md:gap-2 landscape:flex landscape:flex-col">
          {RESTAURANT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={!isStaffCall && categoryId === category.id}
              onClick={() => moveTo(category.id)}
              className={cn(
                'min-h-12 cursor-pointer rounded-xl border-2 border-transparent px-2 text-lg font-bold text-white hover:border-white/40 md:min-h-14 md:px-4 md:text-left md:text-xl',
                !isStaffCall && categoryId === category.id && 'bg-white text-ink',
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={isStaffCall}
          onClick={() => setIsStaffCall(true)}
          className={cn(
            'mt-1 min-h-12 cursor-pointer rounded-xl border-2 px-3 text-lg font-bold md:mt-auto md:min-h-14 landscape:mt-auto',
            isStaffCall
              ? 'border-white bg-white text-ink'
              : 'border-white/40 text-white hover:bg-white/20',
          )}
        >
          직원 호출
        </button>
      </nav>

      <div className="flex min-h-0 min-w-0 grow flex-col">
        <StepHeading className="sr-only">
          {isStaffCall ? '직원 호출' : '메뉴를 골라 주세요'}
        </StepHeading>

        {isStaffCall ? (
          // 직원호출 화면
          <StaffCallPanel onComplete={setStaffCallItems} />
        ) : (
          // 메뉴 화면
          <div
            ref={listRef}
            onScroll={handleScroll}
            className="relative min-h-0 grow basis-0 overflow-y-auto"
          >
            {RESTAURANT_CATEGORIES.map((category) => (
              <section
                key={category.id}
                data-category={category.id}
                aria-labelledby={`category-${category.id}`}
                // 마지막 종류를 눌러도 제목이 맨 위로 오게 높이를 채웁니다.
                className="px-4 pt-4 last:min-h-full last:pb-4"
              >
                <h3 id={`category-${category.id}`} className="text-2xl font-black">
                  {category.name}
                </h3>
                <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,7rem),1fr))] gap-3 md:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))]">
                  {RESTAURANT_MENU.filter((item) => item.categoryId === category.id).map((item) => (
                    <li key={item.id} className="grid">
                      <MenuCard
                        item={item}
                        onSelect={() => (item.optionGroup ? setChoosing(item) : onAdd(item))}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-2 border-slate-300 bg-white p-3 md:px-5">
          <p aria-live="polite" className="flex flex-wrap items-baseline gap-x-3 font-black">
            <span className="text-xl">합계</span>
            <span className="text-3xl">{formatPrice(totalPrice(cart))}</span>
          </p>
          <Button
            disabled={count === 0}
            onClick={() => setIsCartOpen(true)}
            className="flex min-h-16 grow items-center justify-center gap-3 px-3 text-xl sm:grow-0 sm:px-5"
          >
            담은 메뉴 보기
            <span className="flex h-10 min-w-10 items-center justify-center rounded-full bg-white px-2 text-brand">
              {count}
            </span>
          </Button>
        </div>
      </div>

      {choosing && (
        <OptionDialog
          item={choosing}
          onClose={() => setChoosing(null)}
          onAdd={(option) => {
            onAdd(choosing, option)
            setChoosing(null)
          }}
        />
      )}

      {isCartOpen && (
        <CartDialog
          cart={cart}
          onChangeQuantity={onChangeQuantity}
          onClose={() => setIsCartOpen(false)}
          onOrder={onOrder}
        />
      )}
      {staffCallItems && (
        <StaffCallDialog
          items={staffCallItems}
          onClose={() => {
            setStaffCallItems(null)
            moveTo(categoryId)
          }}
        />
      )}
    </div>
  )
}
