import { expect, test } from 'vitest'
import { RESTAURANT_CATEGORIES, RESTAURANT_MENU, RESTAURANT_MISSION } from '@/lib/restaurantMenu'

test('메뉴 id는 겹치지 않고 모든 메뉴가 있는 종류에 속한다', () => {
  expect(new Set(RESTAURANT_MENU.map(({ id }) => id)).size).toBe(RESTAURANT_MENU.length)
  const categoryIds = RESTAURANT_CATEGORIES.map(({ id }) => id)
  RESTAURANT_MENU.forEach((item) => expect(categoryIds).toContain(item.categoryId))
})

test('미션은 메뉴판에 있는 메뉴와 옵션으로 성공할 수 있다', () => {
  RESTAURANT_MISSION.lines.forEach(({ itemId, optionId }) => {
    const item = RESTAURANT_MENU.find(({ id }) => id === itemId)
    expect(item).toBeDefined()
    expect(item?.optionGroup?.options.find(({ id }) => id === optionId)?.id).toBe(optionId)
  })
})
