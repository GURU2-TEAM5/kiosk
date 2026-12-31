import Button from '@/components/common/Button'
import Dialog from '@/components/common/Dialog'
import QuantityControl from '@/components/restaurant/QuantityControl'
import type { CartLine } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'
import { lineKey, linePrice, totalPrice } from '@/utils/order'

interface CartDialogProps {
  cart: CartLine[]
  onChangeQuantity: (line: CartLine, amount: number) => void
  onClose: () => void
  onOrder: () => void
}

export default function CartDialog({ cart, onChangeQuantity, onClose, onOrder }: CartDialogProps) {
  return (
    <Dialog labelledBy="cart-title" onClose={onClose} className="w-[min(94vw,40rem)]">
      <h2 id="cart-title" className="text-2xl font-bold">
        담은 메뉴
      </h2>
      {cart.length === 0 ? (
        <p className="py-8 text-lg">담은 메뉴가 없습니다. 메뉴를 골라 담아 주세요.</p>
      ) : (
        <ul className="mt-2 divide-y-2 divide-slate-200">
          {cart.map((line) => {
            const name = line.item.name + (line.option ? ` (${line.option.name})` : '')
            return (
              <li
                key={lineKey(line.item.id, line.option?.id)}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <span className="text-lg font-bold">{name}</span>
                <span className="ml-auto flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
                  <QuantityControl
                    name={name}
                    quantity={line.quantity}
                    onChange={(amount) => onChangeQuantity(line, amount)}
                  />
                  <span className="min-w-24 text-right text-lg">
                    {formatPrice(linePrice(line))}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      )}
      <p className="flex flex-wrap justify-between gap-x-3 border-t-2 border-slate-500 pt-4 text-2xl font-black">
        <span>합계</span>
        <span>{formatPrice(totalPrice(cart))}</span>
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" onClick={onClose}>
          메뉴 더 고르기
        </Button>
        <Button disabled={cart.length === 0} onClick={onOrder}>
          주문하기
        </Button>
      </div>
    </Dialog>
  )
}
