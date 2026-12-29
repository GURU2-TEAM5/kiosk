import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FontSize } from '@/types/kiosk'

interface SettingsState {
  fontSize: FontSize
  setFontSize: (fontSize: FontSize) => void
}

/** 로그인 없이 쓰므로 설정은 이 브라우저의 localStorage에만 저장합니다. */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      fontSize: 'normal',
      setFontSize: (fontSize) => set({ fontSize }),
    }),
    { name: 'kiosk-settings' },
  ),
)
