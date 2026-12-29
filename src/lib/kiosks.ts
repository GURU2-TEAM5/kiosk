import type { Kiosk } from '@/types/kiosk'

export const KIOSKS: Kiosk[] = [
  {
    id: 'restaurant',
    name: '식당 키오스크',
    orientation: 'landscape',
    description: '가로로 넓은 화면에서 주문을 연습합니다.',
  },
  {
    id: 'cafe',
    name: '카페 키오스크',
    orientation: 'portrait',
    description: '세로로 긴 화면에서 주문을 연습합니다.',
  },
]
