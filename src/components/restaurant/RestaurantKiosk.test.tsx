import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import RestaurantKiosk from '@/components/restaurant/RestaurantKiosk'
import { useProgressStore } from '@/stores/progressStore'
import { createMission } from '@/utils/mission'

vi.mock('@/utils/mission', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/utils/mission')>()),
  createMission: vi.fn(() => ({
    diningType: 'here',
    lines: [
      { itemId: 'beef-bowl-set', optionId: 'udon', quantity: 1 },
      { itemId: 'cola', quantity: 1 },
    ],
  })),
}))

beforeEach(() => {
  vi.useFakeTimers()
  vi.mocked(createMission).mockClear()
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const wait = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000))
const points = () => useProgressStore.getState().points
const heading = (name: string | RegExp) => screen.queryByRole('heading', { name })

function portraitScreen() {
  const media = Object.assign(new EventTarget(), { matches: true })
  vi.stubGlobal('matchMedia', () => media)
  return media
}

test('세로 화면에서 회전하면 연습을 시작하고 다시 세로로 돌려도 안내하지 않는다', () => {
  const media = portraitScreen()
  open(0, 1)
  expect(heading(/화면을 가로로/)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: '매장에서 먹기' })).toBeNull()
  function rotate(matches: boolean) {
    media.matches = matches
    act(() => {
      media.dispatchEvent(Object.assign(new Event('change'), { matches }))
    })
  }
  rotate(false)
  expect(screen.getByRole('button', { name: '매장에서 먹기' })).toBeInTheDocument()
  rotate(true)
  expect(heading(/화면을 가로로/)).toBeNull()
})

test('회전하지 않고 세로로 연습을 계속할 수 있다', () => {
  portraitScreen()
  open(0, 1)
  click('세로로 계속하기')
  expect(screen.getByRole('button', { name: '매장에서 먹기' })).toBeInTheDocument()
})

function open(startPoints: number, stage: number) {
  useProgressStore.setState({ points: startPoints })
  render(<RestaurantKiosk />)
  click(`${stage}단계 시작하기`)
}

function order(noodle = '따뜻한 우동') {
  click('매장에서 먹기')
  click(/^스테이크 덮밥 세트/)
  click(noodle)
  click('담기')
  click(/^콜라/)
  click(/^담은 메뉴 보기/)
  click('주문하기')
  click('결제하기')
  click('카드 넣기')
}

test('열리지 않은 단계는 시작할 수 없다', () => {
  render(<RestaurantKiosk />)
  expect(screen.getByRole('button', { name: '1단계 시작하기' })).toBeEnabled()
  expect(screen.getByRole('button', { name: '2단계 잠김' })).toBeDisabled()
  expect(screen.getByRole('button', { name: '3단계 잠김' })).toBeDisabled()
})

test('첫 손님에서 9번 성공하면 주문 달인이 된다', () => {
  open(0, 1)
  for (let count = 1; count <= 9; count++) {
    order()
    expect(points()).toBe(count * 100)
    expect(heading(/100포인트 적립/)).toBeInTheDocument()
    if (count % 3 > 0) {
      click('다음 미션')
      continue
    }
    click('다음')
    if (count === 3) {
      expect(heading('단골 손님이 되었어요!')).toBeInTheDocument()
      click('2단계 시작하기')
    } else if (count === 6) {
      expect(heading('3단계가 열렸습니다')).toBeInTheDocument()
      click('3단계 시작하기')
    } else {
      expect(heading('주문 달인이 되었어요!')).toBeInTheDocument()
      click('단계 고르기')
    }
  }
  expect(heading('연습할 단계를 골라 주세요')).toBeInTheDocument()
  expect(vi.mocked(createMission).mock.calls.map(([stage]) => stage)).toEqual([
    1, 1, 1, 2, 2, 2, 3, 3, 3,
  ])
})

test('지난 단계를 다시 성공해도 점수는 쌓이지 않는다', () => {
  open(300, 1)
  order()
  expect(points()).toBe(300)
  expect(screen.getByText('이미 마친 단계라 포인트는 쌓이지 않습니다')).toBeInTheDocument()
})

test('미션과 다르면 다른 점을 보여 주고 같은 미션을 다시 한다', () => {
  open(100, 1)
  order('차가운 메밀')
  expect(points()).toBe(100)
  expect(heading('조금 다르게 주문했어요')).toBeInTheDocument()
  expect(screen.getByText('주문하지 않음')).toBeInTheDocument()
  click('다시 해보기')
  expect(createMission).toHaveBeenCalledTimes(1)
  expect(heading('어디에서 드시나요?')).toBeInTheDocument()
})

test('담은 메뉴를 모두 빼면 주문할 수 없다', () => {
  open(0, 1)
  click('포장하기')
  click(/^콜라/)
  click(/^담은 메뉴 보기/)
  click('콜라 하나 빼기')
  expect(screen.getByRole('button', { name: '주문하기' })).toBeDisabled()
})

test('1단계에서는 대기 인원도 제한시간도 없다', () => {
  open(0, 1)
  wait(600)
  expect(heading(/대기 인원/)).not.toBeInTheDocument()
  expect(screen.queryByRole('timer')).not.toBeInTheDocument()
})

test('2단계는 터치 없이 60초가 지날 때마다 1명씩, 3명까지 늘어난다', () => {
  open(300, 2)
  wait(59)
  fireEvent.pointerDown(document.body)
  wait(59)
  expect(heading(/대기 인원/)).not.toBeInTheDocument()
  wait(1)
  for (const people of [1, 2, 3]) {
    expect(heading(`뒤에 대기 인원이 ${people}명 있습니다`)).toBeInTheDocument()
    fireEvent.pointerDown(document.body)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    wait(120)
    expect(heading(`뒤에 대기 인원이 ${people}명 있습니다`)).toBeInTheDocument()
    click('닫기')
    expect(heading(/대기 인원/)).not.toBeInTheDocument()
    wait(60)
  }
  expect(heading(/대기 인원/)).not.toBeInTheDocument()
})

test('3단계는 화면을 눌러도 40초마다 대기 인원이 늘어난다', () => {
  open(600, 3)
  wait(39)
  fireEvent.pointerDown(document.body)
  wait(1)
  expect(heading('뒤에 대기 인원이 1명 있습니다')).toBeInTheDocument()
  click('닫기')
  click('매장에서 먹기')
  wait(40)
  expect(heading('뒤에 대기 인원이 2명 있습니다')).toBeInTheDocument()
})

test('3단계는 3분 안에 주문하고, 대기 팝업이 떠 있는 동안에는 시간이 멈춘다', () => {
  open(600, 3)
  expect(screen.getByRole('timer')).toHaveTextContent('3:00')
  wait(40)
  wait(30)
  expect(screen.getByRole('timer')).toHaveTextContent('2:20')
  click('닫기')
  click('1분 더하기')
  expect(screen.getByRole('timer')).toHaveTextContent('3:20')
  for (let i = 0; i < 4; i++) {
    wait(40)
    click('닫기')
  }
  wait(40)
  expect(heading('시간이 다 됐어요')).toBeInTheDocument()
  wait(300)
  expect(heading(/대기 인원/)).not.toBeInTheDocument()
  click('1분 더하고 이어서 하기')
  expect(screen.getByRole('timer')).toHaveTextContent('1:00')
  expect(points()).toBe(600)
})

test('주문이 끝나면 대기 인원 팝업이 뜨지 않는다', () => {
  open(600, 3)
  order()
  wait(300)
  expect(heading(/대기 인원/)).not.toBeInTheDocument()
  expect(heading('시간이 다 됐어요')).not.toBeInTheDocument()
})
