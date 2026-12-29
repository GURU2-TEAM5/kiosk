/** 5500 → "5,500원" */
export function formatPrice(price: number) {
  return `${price.toLocaleString('ko-KR')}원`
}
