export type Stage = 1 | 2 | 3

/** 대기 인원 팝업 규칙 */
export interface WaitingRule {
  /** idle: 터치가 없는 시간을 잽니다. elapsed: 터치와 상관없이 지난 시간을 잽니다. */
  mode: 'idle' | 'elapsed'
  /** 이 시간(초)마다 1명씩 늘어납니다. */
  everySeconds: number
  maxPeople: number
}

export interface StageRule {
  id: Stage
  /** 이 점수부터 열립니다. */
  minPoints: number
  summary: string
  /** 미션에 나올 메뉴 가짓수와 메뉴마다의 수량 */
  kinds: number[]
  quantities: number[]
  waiting?: WaitingRule
  timeLimitSeconds?: number
}
