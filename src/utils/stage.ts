import { MASTER_POINTS } from '@/lib/ranks'
import { getStageRule, MISSION_POINTS, STAGES, SUCCESSES_PER_STAGE } from '@/lib/stages'
import type { Stage } from '@/types/stage'

/** 지금까지 열린 스테이지 가운데 가장 높은 단계 */
export function getCurrentStage(points: number): Stage {
  return (STAGES.findLast((stage) => points >= stage.minPoints) ?? STAGES[0]).id
}

/** 쉬운 단계만 반복해 등급을 올리지 못하게, 지금 단계에서만 점수를 줍니다. */
export function canEarnPoints(stage: Stage, points: number) {
  return points < MASTER_POINTS && stage === getCurrentStage(points)
}

/** 점수를 받은 뒤, 그 단계에서 몇 번 성공했는지 셉니다. (1~3) */
export function countSuccesses(stage: Stage, pointsAfter: number) {
  const count = Math.floor((pointsAfter - getStageRule(stage).minPoints) / MISSION_POINTS)
  return Math.min(SUCCESSES_PER_STAGE, Math.max(0, count))
}
