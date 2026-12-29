import { cn } from '@/lib/cn'
import { useSettingsStore } from '@/stores/settingsStore'
import type { FontSize } from '@/types/kiosk'

const OPTIONS: { value: FontSize; label: string }[] = [
  { value: 'normal', label: '보통' },
  { value: 'large', label: '크게' },
  { value: 'xlarge', label: '더 크게' },
]

export default function FontSizeControl() {
  const { fontSize, setFontSize } = useSettingsStore()

  return (
    <div role="group" aria-label="글씨 크기" className="flex flex-wrap items-center gap-2">
      <span aria-hidden="true">글씨 크기</span>
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={fontSize === value}
          onClick={() => setFontSize(value)}
          className={cn(
            'min-h-12 cursor-pointer rounded-lg border border-white/50 px-4 font-semibold',
            fontSize === value && 'border-white bg-white text-ink',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
