export type KioskId = 'restaurant' | 'cafe'

export interface Kiosk {
  id: KioskId
  name: string
  orientation: 'landscape' | 'portrait'
  description: string
}

export type FontSize = 'normal' | 'large' | 'xlarge'
