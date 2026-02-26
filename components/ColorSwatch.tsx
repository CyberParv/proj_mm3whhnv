'use client'

import { cn } from '@/lib/utils'

interface ColorSwatchProps {
  color?: string
  name?: string
  selected?: boolean
  onSelect?: () => void
}

export default function ColorSwatch({
  color = '#1A1A2E',
  name = 'Onyx',
  selected = false,
  onSelect = () => {}
}: Partial<ColorSwatchProps>) {
  return (
    <button
      title={name}
      onClick={onSelect}
      className={cn(
        'h-6 w-6 rounded-full border-2 transition-all',
        selected ? 'border-[#1A1A2E]' : 'border-transparent'
      )}
      style={{ backgroundColor: color }}
    />
  )
}
