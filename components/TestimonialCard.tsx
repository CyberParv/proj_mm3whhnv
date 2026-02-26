import Image from 'next/image'
import { Star } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface TestimonialCardProps {
  quote?: string
  author?: string
  title?: string
  rating?: number
  imageSrc?: string
}

export default function TestimonialCard({
  quote = 'The craftsmanship is exceptional. My BLAND tote elevates every outfit.',
  author = 'Sophia Martinez',
  title = 'Creative Director',
  rating = 5,
  imageSrc = '/images/team.jpg'
}: Partial<TestimonialCardProps>) {
  return (
    <Card className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        {Array.from({ length: rating }).map((_, index) => (
          <Star key={index} className="h-4 w-4 text-[#E63946]" />
        ))}
      </div>
      <blockquote className="mt-4 text-lg font-medium text-[#1A1A2E] font-serif">
        “{quote}”
      </blockquote>
      <div className="mt-6 flex items-center gap-3">
        <Image src={imageSrc} alt={author} width={56} height={56} className="h-14 w-14 rounded-full object-cover" unoptimized />
        <div>
          <p className="text-sm font-semibold text-[#1A1A2E]">{author}</p>
          <p className="text-xs text-[#1A1A2E]/60">{title}</p>
        </div>
      </div>
    </Card>
  )
}
