'use client'

import Image from 'next/image'
import { Minus, Plus, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface CartItem {
  id: string
  name: string
  price: string
  quantity: number
  imageSrc: string
}

interface CartDrawerProps {
  open?: boolean
  onClose?: () => void
  items?: CartItem[]
  subtotal?: string
  freeShippingThreshold?: number
  currentTotal?: number
}

export default function CartDrawer({
  open = false,
  onClose = () => {},
  items = [
    {
      id: '1',
      name: 'Marin Tote',
      price: '$420',
      quantity: 1,
      imageSrc: '/images/gallery-1.jpg'
    },
    {
      id: '2',
      name: 'Luna Crossbody',
      price: '$310',
      quantity: 2,
      imageSrc: '/images/hero.jpg'
    }
  ],
  subtotal = '$1,040',
  freeShippingThreshold = 1200,
  currentTotal = 1040
}: Partial<CartDrawerProps>) {
  const progress = Math.min(currentTotal / freeShippingThreshold, 1)

  return (
    <div className={cn('fixed inset-0 z-50', open ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div
        className={cn(
          'absolute inset-0 bg-black/40 transition-opacity',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'absolute right-0 top-0 h-full w-full max-w-md bg-white p-6 shadow-2xl transition-transform duration-500',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#1A1A2E]">Your Bag</h3>
          <Button variant="ghost" className="rounded-full" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-6 space-y-6 overflow-y-auto pb-6 max-h-[60vh]">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <Image
                src={item.imageSrc}
                alt={item.name}
                width={120}
                height={140}
                className="h-24 w-20 rounded-xl object-cover"
                unoptimized
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#1A1A2E]">{item.name}</p>
                    <p className="text-xs text-[#1A1A2E]/70">{item.price}</p>
                  </div>
                  <Button variant="ghost" className="rounded-full p-2">
                    <X className="h-4 w-4 text-[#1A1A2E]/70" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="h-8 w-8 rounded-full p-0">
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm font-medium">{item.quantity}</span>
                  <Button variant="outline" className="h-8 w-8 rounded-full p-0">
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm text-[#1A1A2E]/70">
              <span>Free shipping progress</span>
              <span>${Math.max(0, freeShippingThreshold - currentTotal)}</span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-[#1A1A2E]/10">
              <div
                className="h-2 rounded-full bg-[#E63946] transition-all"
                style={{ width: (progress * 100).toFixed(0) + '%' }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-[#1A1A2E]">
            <span>Subtotal</span>
            <span>{subtotal}</span>
          </div>
          <Button className="w-full rounded-full bg-[#E63946] text-white hover:bg-[#E63946]/90">
            Checkout
          </Button>
        </div>
      </aside>
    </div>
  )
}
