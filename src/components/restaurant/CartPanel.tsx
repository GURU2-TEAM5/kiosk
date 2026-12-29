import Button from '@/components/common/Button'
import type { CartLine } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'
import { lineKey, linePrice, totalPrice } from '@/utils/order'

interface CartPanelProps {
  cart: CartLine[]
  onChangeQuantity: (line: CartLine, amount: number) => void
  onOrder: () => void
}

const quantityButton =
  'size-12 shrink-0 cursor-pointer rounded-lg border-2 border-slate-400 bg-white text-2xl font-bold'

export default function CartPanel({ cart, onChangeQuantity, onOrder }: CartPanelProps) {
  return (
    <section aria-label="담은 메뉴" className="flex flex-col gap-4 bg-white p-4">
      <h3 className="text-xl font-bold">담은 메뉴</h3>
      {cart.length === 0 ? (
        <p className="grow">아직 담은 메뉴가 없습니다. 메뉴를 눌러 담아 주세요.</p>
      ) : (
        <ul className="max-h-80 grow divide-y divide-slate-300 overflow-y-auto">
          {cart.map((line) => {
            const name = line.item.name + (line.option ? ` (${line.option.name})` : '')
            return (
              <li key={lineKey(line.item.id, line.option?.id)} className="py-3">
                <p className="font-semibold">{name}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-label={`${name} 하나 빼기`}
                    onClick={() => onChangeQuantity(line, -1)}
                    className={quantityButton}
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center text-lg font-bold">{line.quantity}</span>
                  <button
                    type="button"
                    aria-label={`${name} 하나 더하기`}
                    onClick={() => onChangeQuantity(line, 1)}
                    className={quantityButton}
                  >
                    +
                  </button>
                  <span className="ml-auto">{formatPrice(linePrice(line))}</span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <p aria-live="polite" className="flex flex-wrap justify-between gap-x-3 text-xl font-bold">
        <span>합계</span>
        <span>{formatPrice(totalPrice(cart))}</span>
      </p>
      <Button disabled={cart.length === 0} onClick={onOrder}>
        주문하기
      </Button>
    </section>
  )
}
