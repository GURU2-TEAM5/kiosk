import type { Rank } from '@/types/rank'

/** 미션에 한 번 성공할 때마다 주는 점수 */
export const MISSION_POINTS = 100

/** 낮은 등급부터 적습니다. minPoints를 고치면 등급 기준이 바뀝니다. */
export const RANKS: Rank[] = [
  { id: 'first', name: '첫 손님', minPoints: 0, image: '/ranks/first.webp' },
  { id: 'regular', name: '단골 손님', minPoints: 300, image: '/ranks/regular.webp' },
  { id: 'master', name: '주문 달인', minPoints: 700, image: '/ranks/master.webp' },
]
