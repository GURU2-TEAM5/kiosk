export type KioskId = 'restaurant' | 'cafe'

export interface Kiosk {
  id: KioskId
  name: string
  orientation: 'landscape' | 'portrait'
  thumbnailUrl: string
}

export type FontSize = 'normal' | 'large' | 'xlarge'
