import type { Rank } from '@/types/rank'

/** 낮은 등급부터 적습니다. 스테이지가 열리는 점수는 lib/stages.ts에 있습니다. */
export const RANKS: Rank[] = [
  { id: 'first', name: '첫 손님', minPoints: 0, image: '/ranks/first.webp' },
  { id: 'regular', name: '단골 손님', minPoints: 300, image: '/ranks/regular.webp' },
  { id: 'master', name: '주문 달인', minPoints: 900, image: '/ranks/master.webp' },
]

export const MASTER_POINTS = 900
