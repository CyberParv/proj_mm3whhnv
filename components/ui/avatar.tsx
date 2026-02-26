import Image from 'next/image'
import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  alt?: string
  size?: number
  className?: string
}

export function Avatar({
  src = '/images/team.jpg',
  alt = 'Avatar',
  size = 40,
  className = ''
}: Partial<AvatarProps>) {
  return (
    <div className={cn('overflow-hidden rounded-full', className)} style={{ width: size, height: size }}>
      <Image src={src} alt={alt} width={size} height={size} className="h-full w-full object-cover" unoptimized />
    </div>
  )
}
