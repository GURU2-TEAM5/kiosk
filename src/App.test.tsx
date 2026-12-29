import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from '@/App'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

test('홈에서 식당 키오스크를 누르면 연습 화면으로 간다', () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('link', { name: /식당 키오스크/ }))
  expect(screen.getByRole('heading', { name: '식당 키오스크' })).toBeInTheDocument()
})

test('없는 키오스크 주소는 안내 화면을 보여 준다', () => {
  renderAt('/practice/bank')
  expect(screen.getByRole('heading', { name: '없는 화면입니다' })).toBeInTheDocument()
})

test('글씨 크기를 바꾸면 화면에 적용하고 브라우저에 저장한다', () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('button', { name: '크게' }))
  expect(document.documentElement).toHaveAttribute('data-font-size', 'large')
  expect(localStorage.getItem('kiosk-settings')).toContain('large')
})
