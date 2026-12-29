import type { CartLine, DiningType, Mission } from '@/types/order'

export function lineKey(itemId: string, optionId?: string) {
  return optionId ? `${itemId}:${optionId}` : itemId
}

export function linePrice({ item, option, quantity }: CartLine) {
  return (item.price + (option?.extraPrice ?? 0)) * quantity
}

export function totalPrice(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + linePrice(line), 0)
}

/** 메뉴, 옵션, 수량, 식사 방법이 모두 목표와 같을 때만 참입니다. */
export function isMissionComplete(
  mission: Mission,
  cart: CartLine[],
  diningType: DiningType | null,
) {
  if (mission.diningType !== diningType || mission.lines.length !== cart.length) return false
  const ordered = new Map(
    cart.map((line) => [lineKey(line.item.id, line.option?.id), line.quantity]),
  )
  return mission.lines.every(
    (line) => ordered.get(lineKey(line.itemId, line.optionId)) === line.quantity,
  )
}
