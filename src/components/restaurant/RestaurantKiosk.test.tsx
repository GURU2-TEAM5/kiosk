import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import RestaurantKiosk from '@/components/restaurant/RestaurantKiosk'
import { useProgressStore } from '@/stores/progressStore'

afterEach(() => {
  vi.useRealTimers()
})

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))

function orderSet(noodle: string) {
  render(<RestaurantKiosk />)
  click('매장에서 먹기')
  click('세트')
  click(/^소고기구이 덮밥 세트/)
  expect(screen.getByRole('button', { name: '담기' })).toBeDisabled()
  click(noodle)
  click('담기')
  click('음료, 추가')
  click(/^콜라/)
}

function pay() {
  click('주문하기')
  click('결제하기')
  click(/카드 넣기/)
}

test('미션대로 주문하면 성공 화면과 합계를 보여 준다', () => {
  orderSet('따뜻한 우동')
  pay()
  expect(screen.getByRole('heading', { name: /미션 성공/ })).toBeInTheDocument()
  expect(screen.getByText('17,200원')).toBeInTheDocument()
  expect(useProgressStore.getState().points).toBe(100)
})

test('옵션이 다르면 주문은 끝나지만 미션 성공은 아니다', () => {
  orderSet('차가운 메밀')
  pay()
  expect(screen.getByRole('heading', { name: '주문을 끝까지 마쳤습니다' })).toBeInTheDocument()
  expect(useProgressStore.getState().points).toBe(0)
})

test('담은 메뉴를 모두 빼면 주문할 수 없다', () => {
  render(<RestaurantKiosk />)
  click('포장하기')
  click(/^소고기구이 덮밥/)
  click('소고기구이 덮밥 하나 빼기')
  expect(screen.getByRole('button', { name: '주문하기' })).toBeDisabled()
})

const WAITING = '뒤에 대기 인원이 1명 있습니다'
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))

test('1분 동안 터치가 없으면 팝업이 뜨고, X를 눌러야 닫히며, 다시 1분을 잰다', () => {
  vi.useFakeTimers()
  render(<RestaurantKiosk />)
  wait(59_000)
  fireEvent.pointerDown(document.body)
  wait(59_000)
  expect(screen.queryByText(WAITING)).not.toBeInTheDocument()
  wait(1_000)
  expect(screen.getByText(WAITING)).toBeInTheDocument()

  fireEvent.pointerDown(document.body)
  wait(120_000)
  expect(screen.getByText(WAITING)).toBeInTheDocument()

  click('닫기')
  expect(screen.queryByText(WAITING)).not.toBeInTheDocument()
  wait(60_000)
  expect(screen.getByText(WAITING)).toBeInTheDocument()
})

test('주문이 끝난 화면에서는 대기 팝업이 뜨지 않는다', () => {
  vi.useFakeTimers()
  orderSet('따뜻한 우동')
  pay()
  wait(120_000)
  expect(screen.queryByText(WAITING)).not.toBeInTheDocument()
})
