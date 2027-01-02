import Button from '@/components/common/Button'
import Dialog from '@/components/common/Dialog'
import type { StaffCallItem } from '@/types/staffCall'

interface StaffCallDialogProps {
  items: StaffCallItem[]
  onClose: () => void
}

export default function StaffCallDialog({ items, onClose }: StaffCallDialogProps) {
  return (
    <Dialog labelledBy="staff-call-title" onClose={onClose}>
      <h2 id="staff-call-title" className="text-2xl font-bold">
        직원 호출이 완료되었습니다
      </h2>
      <p className="mt-2 text-lg">잠시만 기다려 주세요.</p>
      <ul className="mt-4 divide-y-2 divide-slate-200">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 py-4 text-lg">
            <span className="font-bold">{item.name}</span>
            {item.id !== 'staff' && <span>{item.quantity}개</span>}
          </li>
        ))}
      </ul>
      <Button className="mt-6 w-full" onClick={onClose}>
        확인
      </Button>
    </Dialog>
  )
}
