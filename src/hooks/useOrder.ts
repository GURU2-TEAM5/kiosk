import { useState } from 'react'
import type { CartLine, DiningType, MenuItem, MenuOption } from '@/types/order'
import { lineKey } from '@/utils/order'

export type OrderStep = 'dining' | 'menu' | 'review' | 'payment' | 'done'

const keyOf = (line: CartLine) => lineKey(line.item.id, line.option?.id)

export function useOrder() {
  const [step, setStep] = useState<OrderStep>('dining')
  const [diningType, setDiningType] = useState<DiningType | null>(null)
  const [cart, setCart] = useState<CartLine[]>([])

  /** 같은 메뉴와 옵션이 이미 있으면 수량만 늘립니다. */
  function addItem(item: MenuItem, option?: MenuOption) {
    const key = lineKey(item.id, option?.id)
    setCart((lines) =>
      lines.some((line) => keyOf(line) === key)
        ? lines.map((line) =>
            keyOf(line) === key ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...lines, { item, option, quantity: 1 }],
    )
  }

  /** 수량이 0이 되면 목록에서 뺍니다. */
  function changeQuantity(target: CartLine, amount: number) {
    setCart((lines) =>
      lines
        .map((line) =>
          keyOf(line) === keyOf(target) ? { ...line, quantity: line.quantity + amount } : line,
        )
        .filter((line) => line.quantity > 0),
    )
  }

  function chooseDining(type: DiningType) {
    setDiningType(type)
    setStep('menu')
  }

  function reset() {
    setStep('dining')
    setDiningType(null)
    setCart([])
  }

  return { step, setStep, diningType, chooseDining, cart, addItem, changeQuantity, reset }
}
