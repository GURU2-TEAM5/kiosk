import { useState } from 'react'
import CartPanel from '@/components/restaurant/CartPanel'
import OptionDialog from '@/components/restaurant/OptionDialog'
import StepHeading from '@/components/restaurant/StepHeading'
import { cn } from '@/lib/cn'
import { RESTAURANT_CATEGORIES, RESTAURANT_MENU } from '@/lib/restaurantMenu'
import type { CartLine, MenuItem, MenuOption } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'

interface MenuStepProps {
  cart: CartLine[]
  onAdd: (item: MenuItem, option?: MenuOption) => void
  onChangeQuantity: (line: CartLine, amount: number) => void
  onOrder: () => void
}

export default function MenuStep({ cart, onAdd, onChangeQuantity, onOrder }: MenuStepProps) {
  const [categoryId, setCategoryId] = useState(RESTAURANT_CATEGORIES[0].id)
  const [choosing, setChoosing] = useState<MenuItem | null>(null)

  return (
    <div className="grid grow md:grid-cols-[minmax(0,1fr)_minmax(0,3.6fr)_minmax(0,2fr)]">
      <nav aria-label="메뉴 종류" className="flex flex-wrap gap-2 bg-ink p-3 md:flex-col">
        {RESTAURANT_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={categoryId === category.id}
            onClick={() => setCategoryId(category.id)}
            className={cn(
              'min-h-14 cursor-pointer rounded-lg px-3 text-lg font-bold text-white md:min-h-16',
              categoryId === category.id && 'bg-white text-ink',
            )}
          >
            {category.name}
          </button>
        ))}
      </nav>

      <div className="p-4">
        <StepHeading>메뉴를 골라 주세요</StepHeading>
        <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))] gap-3">
          {RESTAURANT_MENU.filter((item) => item.categoryId === categoryId).map((item) => (
            <li key={item.id} className="grid">
              <button
                type="button"
                onClick={() => (item.optionGroup ? setChoosing(item) : onAdd(item))}
                className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-slate-300 bg-white p-3 text-center hover:border-brand"
              >
                <span aria-hidden="true" className="text-5xl leading-tight">
                  {item.emoji}
                </span>
                <span className="text-lg font-bold">{item.name}</span>
                <span>{item.description}</span>
                <span className="mt-auto text-lg font-bold text-accent">
                  {formatPrice(item.price)}
                  {item.optionGroup?.options.some((option) => option.extraPrice > 0) && '부터'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CartPanel cart={cart} onChangeQuantity={onChangeQuantity} onOrder={onOrder} />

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
    </div>
  )
}
