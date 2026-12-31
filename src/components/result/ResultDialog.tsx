import type { ReactNode } from 'react'
import Button from '@/components/common/Button'
import Dialog from '@/components/common/Dialog'

interface ResultDialogProps {
  image: string
  imageAlt: string
  title: ReactNode
  buttonLabel: string
  onNext: () => void
  children?: ReactNode
  /** 주 버튼 위에 놓는 다른 선택 */
  secondary?: { label: string; onClick: () => void }
}

/** 캐릭터와 함께 결과를 보여 주는 팝업. 버튼을 눌러야만 넘어갑니다. */
export default function ResultDialog({
  image,
  imageAlt,
  title,
  buttonLabel,
  onNext,
  children,
  secondary,
}: ResultDialogProps) {
  return (
    <Dialog labelledBy="result-title">
      <div className="flex flex-col items-center gap-3 text-center text-lg">
        <img
          src={image}
          alt={imageAlt}
          width={640}
          height={640}
          className="w-[min(60%,34dvh)] rounded-2xl"
        />
        <h2 id="result-title" className="text-3xl leading-tight font-black">
          {title}
        </h2>
        {children}
        {secondary && (
          <Button variant="secondary" className="mt-2 w-full text-xl" onClick={secondary.onClick}>
            {secondary.label}
          </Button>
        )}
        <Button className="min-h-17 w-full text-2xl" onClick={onNext}>
          {buttonLabel}
        </Button>
      </div>
    </Dialog>
  )
}
