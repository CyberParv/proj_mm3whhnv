'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type GalleryItem = {
  type: 'image' | 'video'
  src: string
  alt?: string
}

interface ProductGalleryProps {
  items?: GalleryItem[]
}

export default function ProductGallery({
  items = [
    { type: 'image', src: '/images/gallery-1.jpg', alt: 'Front view' },
    { type: 'image', src: '/images/hero.jpg', alt: 'Side view' },
    { type: 'video', src: '/images/hero.jpg', alt: 'Craft video' }
  ]
}: Partial<ProductGalleryProps>) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const active = items[activeIndex]

  return (
    <div className="grid gap-6 md:grid-cols-[90px_1fr]">
      <div className="flex md:flex-col gap-3">
        {items.map((item, index) => (
          <button
            key={item.src + index}
            className={cn(
              'h-20 w-20 rounded-xl border overflow-hidden',
              index === activeIndex ? 'border-[#1A1A2E]' : 'border-transparent'
            )}
            onClick={() => setActiveIndex(index)}
          >
            <Image src={item.src} alt={item.alt || ''} width={160} height={160} className="h-full w-full object-cover" unoptimized />
          </button>
        ))}
      </div>

      <div className="relative rounded-2xl overflow-hidden group">
        {active.type === 'image' ? (
          <Image
            src={active.src}
            alt={active.alt || ''}
            width={800}
            height={900}
            className="h-[520px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
            onClick={() => setLightboxOpen(true)}
          />
        ) : (
          <video
            className="h-[520px] w-full object-cover"
            controls
            poster="/images/hero.jpg"
          >
            <source src={active.src} />
          </video>
        )}
      </div>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6">
          <Button
            variant="ghost"
            className="absolute right-6 top-6 rounded-full text-white"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
          <Image
            src={active.src}
            alt={active.alt || ''}
            width={1200}
            height={1200}
            className="max-h-[80vh] w-auto rounded-2xl object-contain"
            unoptimized
          />
        </div>
      )}
    </div>
  )
}
