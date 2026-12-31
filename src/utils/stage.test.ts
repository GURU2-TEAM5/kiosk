import { expect, test } from 'vitest'
import { MASTER_POINTS } from '@/lib/ranks'
import { getStageRule, MISSION_POINTS, STAGES, SUCCESSES_PER_STAGE } from '@/lib/stages'
import { canEarnPoints, countSuccesses, getCurrentStage } from '@/utils/stage'

test.each([
  [0, 1],
  [299, 1],
  [300, 2],
  [600, 3],
  [900, 3],
])('%i점이면 %i단계이다', (points, stage) => {
  expect(getCurrentStage(points)).toBe(stage)
})

test('지금 단계에서만 점수를 받고, 달인이 되면 더 받지 않는다', () => {
  expect(canEarnPoints(1, 200)).toBe(true)
  expect(canEarnPoints(1, 300)).toBe(false)
  expect(canEarnPoints(2, 300)).toBe(true)
  expect(canEarnPoints(3, 900)).toBe(false)
})

test('단계마다 3번 성공하면 다음 단계가 열리고, 9번이면 달인이 된다', () => {
  const step = MISSION_POINTS * SUCCESSES_PER_STAGE
  expect(STAGES.map(({ minPoints }) => minPoints)).toEqual([0, step, step * 2])
  expect(MASTER_POINTS).toBe(step * 3)
  STAGES.forEach(({ id }) => {
    expect(countSuccesses(id, getStageRule(id).minPoints + step)).toBe(3)
  })
  expect(countSuccesses(2, 400)).toBe(1)
})
