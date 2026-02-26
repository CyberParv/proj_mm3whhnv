'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AccordionItem {
  title: string
  content: string
}

interface AccordionProps {
  items?: AccordionItem[]
}

export default function Accordion({
  items = [
    { title: 'Materials', content: 'Premium Italian leather with matte gold hardware.' },
    { title: 'Care', content: 'Store in dust bag and avoid prolonged sun exposure.' },
    { title: 'Shipping', content: 'Complimentary express shipping on orders over $300.' }
  ]
}: Partial<AccordionProps>) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div key={item.title} className="rounded-2xl border border-black/5 bg-white px-5 py-4">
            <button
              className="flex w-full items-center justify-between text-left"
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="text-sm font-semibold text-[#1A1A2E]">{item.title}</span>
              {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </button>
            <div
              className={cn(
                'overflow-hidden text-sm text-[#1A1A2E]/70 transition-all',
                isOpen ? 'mt-3 max-h-40' : 'max-h-0'
              )}
            >
              <p>{item.content}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
