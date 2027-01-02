import { useState } from 'react'
import { staffCalls } from '@/lib/staffCall'
import type { StaffCallItem } from '@/types/staffCall'
import { cn } from '@/lib/cn'

interface StaffCallPanelProps {
  onComplete: (items: StaffCallItem[]) => void
}

export default function StaffCallPanel({ onComplete }: StaffCallPanelProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  function changeQuantity(id: string, amount: number) {
    setQuantities((prev) => {
      if (id === 'staff') {
        return { staff: amount > 0 ? 1 : 0 }
      }

      // 다른 요청 선택 시 직원만 호출 해제
      return {
        ...prev,
        staff: 0,
        [id]: Math.max(0, (prev[id] ?? 0) + amount),
      }
    })
  }

  const selectedItems = staffCalls
    .map((item) => ({
      ...item,
      quantity: quantities[item.id] ?? 0,
    }))
    .filter((item) => item.quantity > 0)

  return (
    <section className="flex min-h-0 grow flex-col p-4">
      <div className="min-h-0 grow overflow-y-auto">
        <h3 className="text-2xl font-black">직원 호출</h3>

        <ul className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(clamp(0px,max(8rem,30%),100%),1fr))] gap-3">
          {staffCalls.map((item) => {
            const quantity = quantities[item.id] ?? 0

            return (
              <li
                key={item.id}
                className={cn(
                  'flex min-h-36 flex-col items-center justify-center gap-4 rounded-xl border-2',
                  quantity > 0 ? 'border-brand bg-slate-100' : 'border-slate-300 bg-white',
                )}
              >
                <span className="text-xl font-bold">{item.name}</span>

                {item.id === 'staff' ? (
                  <button
                    type="button"
                    aria-pressed={quantity > 0}
                    onClick={() => changeQuantity(item.id, quantity ? -1 : 1)}
                    className="cursor-pointer rounded-xl border border-black/10 bg-brand/45 px-5 py-3 font-bold text-white hover:bg-brand"
                  >
                    {quantity > 0 ? '선택 취소' : '선택'}
                  </button>
                ) : (
                  <div className="flex w-full max-w-40 items-center justify-center gap-1 px-1">
                    <button
                      type="button"
                      aria-label={`${item.name} 수량 감소`}
                      disabled={quantity === 0}
                      onClick={() => changeQuantity(item.id, -1)}
                      className="h-12 w-12 cursor-pointer rounded-xl border border-slate-300 bg-slate-200 text-2xl font-bold text-ink hover:bg-slate-300 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:hover:bg-slate-100"
                    >
                      −
                    </button>

                    <span className="min-w-6 text-center text-2xl font-bold [overflow-wrap:anywhere]">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      aria-label={`${item.name} 수량 증가`}
                      onClick={() => changeQuantity(item.id, 1)}
                      className="h-12 w-12 cursor-pointer rounded-xl border border-black/10 bg-brand/45 text-2xl font-bold text-white hover:bg-brand"
                    >
                      +
                    </button>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        {/* 요청 완료 버튼 */}
        <button
          type="button"
          disabled={selectedItems.length === 0}
          onClick={() => onComplete(selectedItems)}
          className="mt-4 min-h-16 w-full cursor-pointer rounded-xl bg-brand text-xl font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          요청 완료
        </button>
      </div>
    </section>
  )
}
