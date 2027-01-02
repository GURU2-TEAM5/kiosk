import { useState } from 'react'
import Button from '@/components/common/Button'
import Dialog from '@/components/common/Dialog'
import { cn } from '@/lib/cn'
import type { MenuItem, MenuOption } from '@/types/order'
import { formatPrice } from '@/utils/formatPrice'

interface OptionDialogProps {
  item: MenuItem
  onAdd: (option: MenuOption) => void
  onClose: () => void
}

export default function OptionDialog({ item, onAdd, onClose }: OptionDialogProps) {
  const [selected, setSelected] = useState<MenuOption>()

  return (
    <Dialog labelledBy="option-title" onClose={onClose}>
      <h2 id="option-title" className="text-2xl font-bold">
        {item.name}
      </h2>
      <p className="mt-2 text-lg">{item.optionGroup?.title}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {item.optionGroup?.options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected?.id === option.id}
            onClick={() => setSelected(option)}
            className={cn(
              'min-h-20 cursor-pointer rounded-xl border-2 border-slate-500 p-3 text-lg font-bold hover:border-brand hover:bg-slate-200',
              selected?.id === option.id && 'border-brand bg-brand text-white hover:bg-brand',
            )}
          >
            {option.name}
            {option.extraPrice > 0 && (
              <span className="block font-normal">+{formatPrice(option.extraPrice)}</span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button disabled={!selected} onClick={() => selected && onAdd(selected)}>
          담기
        </Button>
      </div>
    </Dialog>
  )
}
