import { RESTAURANT_MENU } from '@/lib/restaurantMenu'
import { getStageRule } from '@/lib/stages'
import type { MenuItem, Mission } from '@/types/order'
import type { Stage } from '@/types/stage'

/** 식사가 되는 메뉴. 음료나 공깃밥만 시키는 미션이 나오지 않게 하나는 꼭 넣습니다. */
const MAIN_CATEGORY_IDS = ['bowl', 'set', 'grill', 'noodle']

type Random = () => number

const pick = <T>(list: T[], random: Random) => list[Math.floor(random() * list.length)]

function toLine(item: MenuItem, quantities: number[], random: Random): Mission['lines'][number] {
  return {
    itemId: item.id,
    optionId: item.optionGroup && pick(item.optionGroup.options, random).id,
    quantity: pick(quantities, random),
  }
}

/** 순서만 다른 같은 주문을 같은 미션으로 봅니다. */
function missionKey({ diningType, lines }: Mission) {
  const parts = lines.map(({ itemId, optionId, quantity }) => `${itemId}:${optionId}:${quantity}`)
  return [diningType, ...parts.sort()].join('|')
}

/** 스테이지에 맞는 미션을 무작위로 만듭니다. previous와 같은 미션은 내지 않습니다. */
export function createMission(
  stage: Stage,
  previous?: Mission,
  random: Random = Math.random,
): Mission {
  const { kinds, quantities } = getStageRule(stage)
  const main = pick(
    RESTAURANT_MENU.filter((item) => MAIN_CATEGORY_IDS.includes(item.categoryId)),
    random,
  )
  const items = [main]
  const count = pick(kinds, random)
  while (items.length < count) {
    items.push(
      pick(
        RESTAURANT_MENU.filter((item) => !items.includes(item)),
        random,
      ),
    )
  }

  const mission: Mission = {
    diningType: pick(['here', 'takeout'], random),
    lines: items.map((item) => toLine(item, quantities, random)),
  }
  return previous && missionKey(previous) === missionKey(mission)
    ? createMission(stage, previous, random)
    : mission
}

/** 예: 소등심 구이(많이) 2개 */
export function lineText({ itemId, optionId, quantity }: Mission['lines'][number]) {
  const item = RESTAURANT_MENU.find(({ id }) => id === itemId)
  const option = item?.optionGroup?.options.find(({ id }) => id === optionId)
  return `${item?.name}${option ? `(${option.name})` : ''} ${quantity}개`
}

/** 예: 매장에서 먹을 유부 우동 1개, 콜라 2개를 주문해 보세요. */
export function missionText({ diningType, lines }: Mission) {
  const place = diningType === 'here' ? '매장에서 먹을' : '포장할'
  return `${place} ${lines.map(lineText).join(', ')}를 주문해 보세요.`
}
