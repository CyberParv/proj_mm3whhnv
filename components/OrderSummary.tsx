'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

interface OrderItem {
  name: string
  price: string
  quantity: number
  imageSrc: string
}

interface OrderSummaryProps {
  items?: OrderItem[]
  subtotal?: string
  shipping?: string
  total?: string
}

export default function OrderSummary({
  items = [
    { name: 'Marin Tote', price: '$420', quantity: 1, imageSrc: '/images/gallery-1.jpg' },
    { name: 'Luna Crossbody', price: '$310', quantity: 1, imageSrc: '/images/hero.jpg' }
  ],
  subtotal = '$730',
  shipping = 'Free',
  total = '$730'
}: Partial<OrderSummaryProps>) {
  const [open, setOpen] = useState(true)

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <button
        className="flex w-full items-center justify-between text-sm font-semibold text-[#1A1A2E]"
        onClick={() => setOpen(!open)}
      >
        Order Summary
        <ChevronDown className={cn('h-4 w-4 transition-transform', open ? 'rotate-180' : '')} />
      </button>

      {open && (
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <Image
                src={item.imageSrc}
                alt={item.name}
                width={80}
                height={100}
                className="h-20 w-16 rounded-xl object-cover"
                unoptimized
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#1A1A2E]">{item.name}</p>
                <p className="text-xs text-[#1A1A2E]/70">Qty {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-[#1A1A2E]">{item.price}</p>
            </div>
          ))}
          <Separator />
          <div className="space-y-2 text-sm text-[#1A1A2E]/70">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{subtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>{shipping}</span>
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-base font-semibold text-[#1A1A2E]">
            <span>Total</span>
            <span>{total}</span>
          </div>
        </div>
      )}
    </div>
  )
}
