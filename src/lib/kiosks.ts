import type { Kiosk } from '@/types/kiosk'

export const KIOSKS: Kiosk[] = [
  {
    id: 'restaurant',
    name: '식당 키오스크',
    orientation: 'landscape',
    thumbnailUrl: '/images/kiosk-restaurant.png',
  },
  {
    id: 'cafe',
    name: '카페 키오스크',
    orientation: 'portrait',
    thumbnailUrl: '/images/kiosk-cafe.png',
  },
]
