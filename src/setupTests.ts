import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import { useProgressStore } from '@/stores/progressStore'

afterEach(() => {
  cleanup()
  useProgressStore.getState().resetPoints()
  localStorage.clear()
})

// jsdom에는 dialog를 여닫는 함수가 없어 open 속성만 바꾸도록 채웁니다.
HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true
}
HTMLDialogElement.prototype.close ??= function () {
  this.open = false
}
