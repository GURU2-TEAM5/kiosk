export interface MenuOption {
  id: string
  name: string
  extraPrice: number
}

export interface MenuItem {
  id: string
  categoryId: string
  name: string
  description: string
  price: number
  image: string
  /** 있으면 담기 전에 하나를 꼭 고르게 합니다. */
  optionGroup?: { title: string; options: MenuOption[] }
}

export interface MenuCategory {
  id: string
  name: string
}

export interface CartLine {
  item: MenuItem
  option?: MenuOption
  quantity: number
}

export type DiningType = 'here' | 'takeout'

export interface Mission {
  diningType: DiningType
  lines: { itemId: string; optionId?: string; quantity: number }[]
}
