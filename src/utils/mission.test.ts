import { expect, test } from 'vitest'
import { RESTAURANT_MENU } from '@/lib/restaurantMenu'
import { createMission, missionText } from '@/utils/mission'

const itemOf = (id: string) => RESTAURANT_MENU.find((item) => item.id === id)!

test.each([
  [1, [1], 1],
  [2, [2], 2],
  [3, [2, 3], 2],
] as const)(
  '스테이지 %i: 1,000번 만들어도 규칙에 맞고 직전과 다르다',
  (stage, kinds, maxQuantity) => {
    let previous = createMission(stage)
    for (let i = 0; i < 1000; i++) {
      const mission = createMission(stage, previous)
      const ids = mission.lines.map(({ itemId }) => itemId)
      expect(mission).not.toEqual(previous)
      expect(new Set(ids).size).toBe(ids.length)
      expect(kinds).toContain(ids.length)
      expect(Math.max(...mission.lines.map(({ quantity }) => quantity))).toBeLessThanOrEqual(
        maxQuantity,
      )
      expect(ids.some((id) => !['drink', 'extra'].includes(itemOf(id).categoryId))).toBe(true)
      mission.lines.forEach(({ itemId, optionId }) => {
        const options = itemOf(itemId).optionGroup?.options.map(({ id }) => id)
        if (options) expect(options).toContain(optionId)
        else expect(optionId).toBeUndefined()
      })
      previous = mission
    }
  },
)

test('같은 난수가 나와도 직전과 같은 미션은 다시 뽑는다', () => {
  const zeros = Array<number>(20).fill(0)
  const first = createMission(2, undefined, () => 0)
  const next = [...zeros.slice(0, 7), ...Array<number>(20).fill(0.6)]
  expect(createMission(2, first, () => next.shift() ?? 0.6)).not.toEqual(first)
})

test('미션 문구에 식사 방법, 옵션, 수량을 적는다', () => {
  expect(
    missionText({
      diningType: 'takeout',
      lines: [
        { itemId: 'sirloin-grill', optionId: 'large', quantity: 1 },
        { itemId: 'cola', quantity: 2 },
      ],
    }),
  ).toBe('포장할 소등심 구이(많이) 1개, 콜라 2개를 주문해 보세요.')
})
