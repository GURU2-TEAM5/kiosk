import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export default function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'min-h-14 cursor-pointer rounded-xl border-2 px-5 py-2 text-lg font-bold',
        variant === 'primary' ? 'border-brand bg-brand text-white' : 'border-slate-400 bg-white',
        'disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-600',
        className,
      )}
      {...props}
    />
  )
}
