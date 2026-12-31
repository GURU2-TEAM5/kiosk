import type { CartLine, DiningType, Mission } from '@/types/order'
import { lineText } from '@/utils/mission'

export function lineKey(itemId: string, optionId?: string) {
  return optionId ? `${itemId}:${optionId}` : itemId
}

export function linePrice({ item, option, quantity }: CartLine) {
  return (item.price + (option?.extraPrice ?? 0)) * quantity
}

export function totalPrice(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + linePrice(line), 0)
}

export interface MissionDifference {
  expected: string
  actual: string
}

const DINING_NAME: Record<DiningType, string> = { here: '매장에서 먹기', takeout: '포장하기' }

/** 미션과 다르게 주문한 부분을 모읍니다. 빈 배열이면 미션 성공입니다. */
export function findDifferences(
  mission: Mission,
  cart: CartLine[],
  diningType: DiningType,
): MissionDifference[] {
  const differences: MissionDifference[] = []
  if (mission.diningType !== diningType) {
    differences.push({
      expected: DINING_NAME[mission.diningType],
      actual: DINING_NAME[diningType],
    })
  }

  const ordered = new Map(
    cart.map(({ item, option, quantity }) => [
      lineKey(item.id, option?.id),
      { itemId: item.id, optionId: option?.id, quantity },
    ]),
  )
  mission.lines.forEach((line) => {
    const key = lineKey(line.itemId, line.optionId)
    const actual = ordered.get(key)
    ordered.delete(key)
    if (actual?.quantity !== line.quantity) {
      differences.push({
        expected: lineText(line),
        actual: actual ? lineText(actual) : '주문하지 않음',
      })
    }
  })
  ordered.forEach((line) => {
    differences.push({ expected: '없음', actual: lineText(line) })
  })
  return differences
}
