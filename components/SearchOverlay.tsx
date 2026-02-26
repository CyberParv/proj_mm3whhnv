'use client'

import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'

interface SearchOverlayProps {
  open?: boolean
  onClose?: () => void
}

export default function SearchOverlay({ open = false, onClose = () => {} }: Partial<SearchOverlayProps>) {
  return (
    <div className={cn('fixed inset-0 z-50', open ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div
        className={cn('absolute inset-0 bg-black/60 transition-opacity', open ? 'opacity-100' : 'opacity-0')}
        onClick={onClose}
      />
      <div
        className={cn(
          'absolute inset-0 flex flex-col bg-white transition-transform duration-500',
          open ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="mx-auto w-full max-w-4xl px-4 md:px-8 py-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 w-full">
              <Search className="h-6 w-6 text-[#1A1A2E]" />
              <Input placeholder="Search BLAND handbags..." className="text-lg rounded-full" />
            </div>
            <Button variant="ghost" className="rounded-full" onClick={onClose}>
              <X className="h-6 w-6" />
            </Button>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A2E]">Recent Searches</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#1A1A2E]/70">
                <li>Leather tote</li>
                <li>Mini crossbody</li>
                <li>Travel weekender</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1A1A2E]">Popular Products</h3>
              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <Image src="/images/hero.jpg" alt="Popular" width={80} height={80} className="rounded-xl object-cover" unoptimized />
                  <div>
                    <p className="text-sm font-semibold text-[#1A1A2E]">Luna Crossbody</p>
                    <p className="text-xs text-[#1A1A2E]/70">$310</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Image src="/images/gallery-1.jpg" alt="Popular" width={80} height={80} className="rounded-xl object-cover" unoptimized />
                  <div>
                    <p className="text-sm font-semibold text-[#1A1A2E]">Marin Tote</p>
                    <p className="text-xs text-[#1A1A2E]/70">$420</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-10" />

          <div>
            <h3 className="text-sm font-semibold text-[#1A1A2E]">Instant Results</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {['Sienna Mini', 'Clara Tote', 'Mira Clutch'].map((item) => (
                <div key={item} className="rounded-2xl border border-black/5 p-4">
                  <p className="text-sm font-semibold text-[#1A1A2E]">{item}</p>
                  <p className="text-xs text-[#1A1A2E]/70">Available in 3 colors</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
