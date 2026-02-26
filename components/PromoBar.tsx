'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PromoBarProps {
  message?: string
}

export default function PromoBar({
  message = 'Complimentary express shipping on orders over $300.'
}: Partial<PromoBarProps>) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className={cn('w-full bg-[#1A1A2E] text-white')}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs md:px-8">
        <span className="tracking-[0.2em] uppercase">{message}</span>
        <Button variant="ghost" className="rounded-full text-white" onClick={() => setVisible(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
