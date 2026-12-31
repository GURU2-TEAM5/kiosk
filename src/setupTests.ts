import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import { useProgressStore } from '@/stores/progressStore'

afterEach(() => {
  cleanup()
  useProgressStore.getState().resetPoints()
  localStorage.clear()
})

// jsdom에는 화면을 옮기는 함수와 dialog를 여닫는 함수가 없어 채웁니다.
Element.prototype.scrollIntoView ??= () => {}
HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true
}
HTMLDialogElement.prototype.close ??= function () {
  this.open = false
}
