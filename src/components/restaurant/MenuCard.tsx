import type { MenuItem } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'

interface MenuCardProps {
  item: MenuItem
  onSelect: () => void
}

export default function MenuCard({ item, onSelect }: MenuCardProps) {
  const hasExtraPrice = item.optionGroup?.options.some((option) => option.extraPrice > 0)

  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex cursor-pointer flex-col overflow-hidden rounded-xl border-2 border-slate-300 bg-white text-left hover:border-brand"
    >
      <img
        src={item.image}
        alt=""
        width={640}
        height={438}
        className="aspect-[640/438] w-full object-cover"
      />
      <span className="flex grow flex-col justify-between gap-1 px-3 py-2">
        <span className="text-lg leading-snug font-bold">{item.name}</span>
        <span className="text-xl font-black text-accent">
          {formatPrice(item.price)}
          {hasExtraPrice && '~'}
        </span>
      </span>
    </button>
  )
}
