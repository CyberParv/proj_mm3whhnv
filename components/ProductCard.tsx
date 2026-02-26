'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import ColorSwatch from '@/components/ColorSwatch'

interface ProductCardProps {
  name?: string
  price?: string
  imageSrc?: string
  altImageSrc?: string
  colors?: { name: string; value: string }[]
}

export default function ProductCard({
  name = 'Celine Mini Tote',
  price = '$420',
  imageSrc = '/images/gallery-1.jpg',
  altImageSrc = '/images/hero.jpg',
  colors = [
    { name: 'Onyx', value: '#1A1A2E' },
    { name: 'Sand', value: '#E9DCCB' },
    { name: 'Rose', value: '#E63946' }
  ]
}: Partial<ProductCardProps>) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={cn(
        'group relative rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden'
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={hovered ? altImageSrc : imageSrc}
          alt={name}
          width={600}
          height={600}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
          unoptimized
        />
        <Button
          variant="ghost"
          className="absolute right-3 top-3 rounded-full bg-white/80 hover:bg-white"
        >
          <Heart className="h-4 w-4 text-[#1A1A2E]" />
        </Button>
        <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
          <Button className="rounded-full bg-[#E63946] text-white hover:bg-[#E63946]/90">
            Quick Add
          </Button>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <div>
          <h3 className="text-base font-semibold text-[#1A1A2E]">{name}</h3>
          <p className="text-sm font-bold text-[#1A1A2E]">{price}</p>
        </div>
        <div className="flex items-center gap-2">
          {colors.map((color) => (
            <ColorSwatch key={color.name} color={color.value} name={color.name} />
          ))}
        </div>
      </div>
    </div>
  )
}
