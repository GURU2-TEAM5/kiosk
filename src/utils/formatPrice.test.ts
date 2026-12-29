import { expect, test } from 'vitest'
import { formatPrice } from '@/utils/formatPrice'

test('천 단위 쉼표와 원을 붙인다', () => {
  expect(formatPrice(5500)).toBe('5,500원')
  expect(formatPrice(0)).toBe('0원')
})
