'use client'

import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuantitySelectorProps {
  value?: number
  onChange?: (value: number) => void
  min?: number
  max?: number
}

export default function QuantitySelector({
  value = 1,
  onChange = () => {},
  min = 1,
  max = 99
}: Partial<QuantitySelectorProps>) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-2">
      <Button variant="ghost" className="h-8 w-8 rounded-full p-0" onClick={decrease}>
        <Minus className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium">{value}</span>
      <Button variant="ghost" className="h-8 w-8 rounded-full p-0" onClick={increase}>
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
