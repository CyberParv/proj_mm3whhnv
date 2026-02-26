'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface ImageWithZoomProps {
  imageSrc?: string
  alt?: string
}

export default function ImageWithZoom({
  imageSrc = '/images/gallery-1.jpg',
  alt = 'Product image'
}: Partial<ImageWithZoomProps>) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white">
      {!loaded && <Skeleton className="h-96 w-full" />}
      <Image
        src={imageSrc}
        alt={alt}
        width={900}
        height={900}
        className={cn(
          'h-96 w-full object-cover transition-transform duration-500 hover:scale-105',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        onLoad={() => setLoaded(true)}
        unoptimized
      />
    </div>
  )
}
