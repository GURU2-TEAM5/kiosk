import type { MenuCategory, MenuItem } from '@/types/order'

/*
 * 연습용 가상 메뉴입니다. 메뉴 이름, 설명, 가격은 모두 지어낸 값입니다.
 * 덮밥, 세트, 크기를 고르는 구이, 면으로 나뉘는 식당의 메뉴 구성 방식만 참고했습니다.
 */

const SET_NOODLE = {
  title: '함께 나올 면을 골라 주세요',
  options: [
    { id: 'udon', name: '따뜻한 우동', extraPrice: 0 },
    { id: 'soba', name: '차가운 메밀', extraPrice: 0 },
  ],
}

const GRILL_SIZE = {
  title: '크기를 골라 주세요',
  options: [
    { id: 'regular', name: '보통', extraPrice: 0 },
    { id: 'large', name: '많이', extraPrice: 4000 },
  ],
}

export const RESTAURANT_CATEGORIES: MenuCategory[] = [
  { id: 'bowl', name: '덮밥' },
  { id: 'set', name: '세트' },
  { id: 'grill', name: '구이' },
  { id: 'noodle', name: '면' },
  { id: 'drink', name: '음료' },
  { id: 'extra', name: '밥, 추가' },
]

export const RESTAURANT_MENU: MenuItem[] = [
  {
    id: 'beef-bowl',
    categoryId: 'bowl',
    name: '스테이크 덮밥',
    description: '구운 스테이크를 올린 덮밥',
    price: 10900,
    image: '/menu/beef-bowl.webp',
  },
  {
    id: 'pork-bowl',
    categoryId: 'bowl',
    name: '돼지고기 목살 덮밥',
    description: '간장 양념 돼지고기 덮밥',
    price: 9200,
    image: '/menu/pork-bowl.webp',
  },
  {
    id: 'chicken-bowl',
    categoryId: 'bowl',
    name: '매콤닭갈비 덮밥',
    description: '매콤한 닭갈비 덮밥',
    price: 9800,
    image: '/menu/chicken-bowl.webp',
  },
  {
    id: 'shrimp-bowl',
    categoryId: 'bowl',
    name: '새우튀김 덮밥',
    description: '새우튀김 세 마리를 올린 덮밥',
    price: 11300,
    image: '/menu/shrimp-bowl.webp',
  },
  {
    id: 'beef-bowl-set',
    categoryId: 'set',
    name: '스테이크 덮밥 세트',
    description: '덮밥, 작은 면, 샐러드',
    price: 14900,
    image: '/menu/beef-bowl-set.webp',
    optionGroup: SET_NOODLE,
  },
  {
    id: 'chicken-bowl-set',
    categoryId: 'set',
    name: '매콤닭갈비 덮밥 세트',
    description: '덮밥, 작은 면, 샐러드',
    price: 13600,
    image: '/menu/chicken-bowl-set.webp',
    optionGroup: SET_NOODLE,
  },
  {
    id: 'shrimp-bowl-set',
    categoryId: 'set',
    name: '새우튀김 덮밥 세트',
    description: '덮밥, 작은 면, 샐러드',
    price: 15400,
    image: '/menu/shrimp-bowl-set.webp',
    optionGroup: SET_NOODLE,
  },
  {
    id: 'sirloin-grill',
    categoryId: 'grill',
    name: '소등심 구이',
    description: '구운 채소가 함께 나옵니다',
    price: 16500,
    image: '/menu/sirloin-grill.webp',
    optionGroup: GRILL_SIZE,
  },
  {
    id: 'pork-grill',
    categoryId: 'grill',
    name: '돼지목살 구이',
    description: '구운 채소가 함께 나옵니다',
    price: 14200,
    image: '/menu/pork-grill.webp',
    optionGroup: GRILL_SIZE,
  },
  {
    id: 'udon',
    categoryId: 'noodle',
    name: '유부 우동',
    description: '유부를 올린 따뜻한 우동',
    price: 8700,
    image: '/menu/udon.webp',
  },
  {
    id: 'soba',
    categoryId: 'noodle',
    name: '냉메밀',
    description: '차가운 국물에 담긴 메밀면',
    price: 9100,
    image: '/menu/soba.webp',
  },
  {
    id: 'seafood-noodle',
    categoryId: 'noodle',
    name: '해물 볶음면',
    description: '오징어와 새우를 넣은 볶음면',
    price: 11800,
    image: '/menu/seafood-noodle.webp',
  },
  {
    id: 'cola',
    categoryId: 'drink',
    name: '콜라',
    description: '캔 음료',
    price: 2000,
    image: '/menu/cola.webp',
  },
  {
    id: 'cider',
    categoryId: 'drink',
    name: '사이다',
    description: '캔 음료',
    price: 2000,
    image: '/menu/cider.webp',
  },
  {
    id: 'rice',
    categoryId: 'extra',
    name: '공깃밥',
    description: '밥 한 공기',
    price: 1000,
    image: '/menu/rice.webp',
  },
]
