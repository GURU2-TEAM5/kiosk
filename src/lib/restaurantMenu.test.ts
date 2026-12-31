import { expect, test } from 'vitest'
import { RESTAURANT_CATEGORIES, RESTAURANT_MENU } from '@/lib/restaurantMenu'

test('메뉴 id는 겹치지 않고 모든 메뉴가 있는 종류에 속한다', () => {
  expect(new Set(RESTAURANT_MENU.map(({ id }) => id)).size).toBe(RESTAURANT_MENU.length)
  const categoryIds = RESTAURANT_CATEGORIES.map(({ id }) => id)
  RESTAURANT_MENU.forEach((item) => expect(categoryIds).toContain(item.categoryId))
})

test('모든 메뉴의 사진 파일이 있다', () => {
  const photos = Object.keys(import.meta.glob('/public/menu/*.webp'))
  RESTAURANT_MENU.forEach((item) => expect(photos).toContain(`/public${item.image}`))
})
