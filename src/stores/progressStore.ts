import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressState {
  points: number
  addPoints: (amount: number) => void
  resetPoints: () => void
}

/** 포인트는 이 브라우저의 localStorage에만 저장합니다. 등급은 포인트로 계산합니다. */
export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      points: 0,
      addPoints: (amount) => set((state) => ({ points: state.points + amount })),
      resetPoints: () => set({ points: 0 }),
    }),
    { name: 'kiosk-progress' },
  ),
)
