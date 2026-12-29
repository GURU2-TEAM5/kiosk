import { expect, test } from 'vitest'
import { getNextRank, getRank } from '@/utils/rank'

test.each([
  [0, '첫 손님', '단골 손님'],
  [299, '첫 손님', '단골 손님'],
  [300, '단골 손님', '주문 달인'],
  [699, '단골 손님', '주문 달인'],
  [700, '주문 달인', undefined],
])('%i점은 %s이고 다음 등급은 %s이다', (points, rank, next) => {
  expect(getRank(points).name).toBe(rank)
  expect(getNextRank(points)?.name).toBe(next)
})
