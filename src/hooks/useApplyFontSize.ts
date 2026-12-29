import { useEffect } from 'react'
import { useSettingsStore } from '@/stores/settingsStore'

/** 저장된 글씨 크기를 <html>에 적용합니다. 실제 크기는 styles/global.css에 있습니다. */
export function useApplyFontSize() {
  const fontSize = useSettingsStore((state) => state.fontSize)

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize
  }, [fontSize])
}
