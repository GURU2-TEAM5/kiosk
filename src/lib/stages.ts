import type { Stage, StageRule } from '@/types/stage'

/*
 * 스테이지 규칙을 모아 둔 파일입니다.
 * 60초, 40초, 3분은 시작값입니다. 사용자 테스트 결과를 보고 고치세요.
 */

/** 미션에 한 번 성공할 때마다 주는 점수 */
export const MISSION_POINTS = 100

/** 스테이지마다 필요한 성공 횟수 */
export const SUCCESSES_PER_STAGE = 3

/** 제한시간에서 "1분 더하기"를 누르면 늘어나는 시간 */
export const EXTRA_SECONDS = 60

export const STAGES: StageRule[] = [
  {
    id: 1,
    minPoints: 0,
    summary: '메뉴 1가지를 천천히 주문합니다.',
    kinds: [1],
    quantities: [1],
  },
  {
    id: 2,
    minPoints: 300,
    summary: '메뉴 2가지를 주문합니다. 오래 멈춰 있으면 대기 인원이 생깁니다.',
    kinds: [2],
    quantities: [1, 2],
    waiting: { mode: 'idle', everySeconds: 60, maxPeople: 3 },
  },
  {
    id: 3,
    minPoints: 600,
    summary: '대기 인원이 계속 늘어나고, 3분 안에 주문합니다.',
    kinds: [2, 3],
    quantities: [1, 2],
    waiting: { mode: 'elapsed', everySeconds: 40, maxPeople: 5 },
    timeLimitSeconds: 180,
  },
]

export const getStageRule = (stage: Stage) => STAGES[stage - 1]
