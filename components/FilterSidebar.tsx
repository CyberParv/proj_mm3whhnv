'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import ColorSwatch from '@/components/ColorSwatch'
import { Separator } from '@/components/ui/separator'

interface FilterSidebarProps {
  categories?: string[]
  sizes?: string[]
  colors?: { name: string; value: string }[]
}

export default function FilterSidebar({
  categories = ['Totes', 'Crossbody', 'Clutches', 'Travel'],
  sizes = ['Mini', 'Small', 'Medium', 'Large'],
  colors = [
    { name: 'Onyx', value: '#1A1A2E' },
    { name: 'Sand', value: '#E9DCCB' },
    { name: 'Rose', value: '#E63946' }
  ]
}: Partial<FilterSidebarProps>) {
  const [openSection, setOpenSection] = useState<string | null>('category')

  return (
    <aside className="rounded-2xl bg-white p-6 shadow-sm">
      {[
        { key: 'category', label: 'Category' },
        { key: 'color', label: 'Color' },
        { key: 'price', label: 'Price Range' },
        { key: 'size', label: 'Size' }
      ].map((section) => (
        <div key={section.key} className="space-y-4">
          <button
            className="flex w-full items-center justify-between text-sm font-semibold text-[#1A1A2E]"
            onClick={() => setOpenSection(openSection === section.key ? null : section.key)}
          >
            {section.label}
            <ChevronDown className={cn('h-4 w-4 transition-transform', openSection === section.key ? 'rotate-180' : '')} />
          </button>
          <div className={cn('space-y-3', openSection === section.key ? 'block' : 'hidden')}>
            {section.key === 'category' &&
              categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-sm text-[#1A1A2E]/70">
                  <input type="checkbox" className="rounded border-black/20" />
                  {cat}
                </label>
              ))}
            {section.key === 'color' && (
              <div className="flex gap-2">
                {colors.map((color) => (
                  <ColorSwatch key={color.name} color={color.value} name={color.name} />
                ))}
              </div>
            )}
            {section.key === 'price' && (
              <div className="space-y-2 text-sm text-[#1A1A2E]/70">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-black/20" />
                  $150 - $300
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-black/20" />
                  $300 - $500
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-black/20" />
                  $500+
                </label>
              </div>
            )}
            {section.key === 'size' &&
              sizes.map((size) => (
                <label key={size} className="flex items-center gap-2 text-sm text-[#1A1A2E]/70">
                  <input type="checkbox" className="rounded border-black/20" />
                  {size}
                </label>
              ))}
          </div>
          <Separator className="my-4" />
        </div>
      ))}
    </aside>
  )
}
