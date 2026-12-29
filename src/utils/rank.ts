import { RANKS } from '@/lib/ranks'

export function getRank(points: number) {
  return RANKS.findLast((rank) => points >= rank.minPoints) ?? RANKS[0]
}

/** 가장 높은 등급이면 undefined입니다. */
export function getNextRank(points: number) {
  return RANKS.find((rank) => rank.minPoints > points)
}
