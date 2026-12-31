interface QuantityControlProps {
  name: string
  quantity: number
  onChange: (amount: number) => void
}

const buttonStyle =
  'size-13 shrink-0 cursor-pointer rounded-xl border-2 border-slate-500 bg-white text-2xl font-bold'

export default function QuantityControl({ name, quantity, onChange }: QuantityControlProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label={`${name} 하나 빼기`}
        onClick={() => onChange(-1)}
        className={buttonStyle}
      >
        −
      </button>
      <span className="min-w-9 text-center text-xl font-bold">{quantity}</span>
      <button
        type="button"
        aria-label={`${name} 하나 더하기`}
        onClick={() => onChange(1)}
        className={buttonStyle}
      >
        +
      </button>
    </div>
  )
}
