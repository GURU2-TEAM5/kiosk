import { expect, test } from 'vitest'
import { MASTER_POINTS, RANKS } from '@/lib/ranks'
import { getNextRank, getRank } from '@/utils/rank'

test.each([
  [0, '첫 손님', '단골 손님'],
  [299, '첫 손님', '단골 손님'],
  [300, '단골 손님', '주문 달인'],
  [899, '단골 손님', '주문 달인'],
  [900, '주문 달인', undefined],
])('%i점은 %s이고 다음 등급은 %s이다', (points, rank, next) => {
  expect(getRank(points).name).toBe(rank)
  expect(getNextRank(points)?.name).toBe(next)
})

test('달인 점수는 마지막 등급 기준과 같다', () => {
  expect(RANKS.at(-1)?.minPoints).toBe(MASTER_POINTS)
})
