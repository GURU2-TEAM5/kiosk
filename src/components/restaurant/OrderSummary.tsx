import type { CartLine, DiningType } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'
import { lineKey, linePrice, totalPrice } from '@/utils/order'

interface OrderSummaryProps {
  cart: CartLine[]
  diningType: DiningType | null
}

export default function OrderSummary({ cart, diningType }: OrderSummaryProps) {
  return (
    <div className="rounded-xl border-2 border-slate-300 bg-white p-5 text-lg">
      <p className="font-bold">{diningType === 'here' ? '매장에서 먹기' : '포장하기'}</p>
      <ul className="mt-3 divide-y divide-slate-300">
        {cart.map((line) => (
          <li
            key={lineKey(line.item.id, line.option?.id)}
            className="flex flex-wrap justify-between gap-x-4 py-3"
          >
            <span>
              {line.item.name}
              {line.option && ` (${line.option.name})`} {line.quantity}개
            </span>
            <span>{formatPrice(linePrice(line))}</span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap justify-between gap-x-3 border-t-2 border-slate-400 pt-3 text-xl font-bold">
        <span>합계</span>
        <span>{formatPrice(totalPrice(cart))}</span>
      </p>
    </div>
  )
}
