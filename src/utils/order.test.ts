import { expect, test } from 'vitest'
import { RESTAURANT_MENU } from '@/lib/restaurantMenu'
import type { CartLine, Mission } from '@/types/order'
import { findDifferences } from '@/utils/order'

const mission: Mission = {
  diningType: 'here',
  lines: [
    { itemId: 'beef-bowl-set', optionId: 'udon', quantity: 1 },
    { itemId: 'cola', quantity: 2 },
  ],
}

function line(itemId: string, quantity: number, optionId?: string): CartLine {
  const item = RESTAURANT_MENU.find(({ id }) => id === itemId)!
  return { item, option: item.optionGroup?.options.find(({ id }) => id === optionId), quantity }
}

test('담은 순서가 달라도 내용이 같으면 성공이다', () => {
  expect(
    findDifferences(mission, [line('cola', 2), line('beef-bowl-set', 1, 'udon')], 'here'),
  ).toEqual([])
})

test('식사 방법, 옵션, 수량, 더 시킨 메뉴를 모두 알려 준다', () => {
  expect(
    findDifferences(mission, [line('beef-bowl-set', 1, 'soba'), line('cola', 1)], 'takeout'),
  ).toEqual([
    { expected: '매장에서 먹기', actual: '포장하기' },
    { expected: '스테이크 덮밥 세트(따뜻한 우동) 1개', actual: '주문하지 않음' },
    { expected: '콜라 2개', actual: '콜라 1개' },
    { expected: '없음', actual: '스테이크 덮밥 세트(차가운 메밀) 1개' },
  ])
})
