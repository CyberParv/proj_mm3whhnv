import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[]
}

export default function Breadcrumbs({
  items = [
    { label: 'Home', href: '/' },
    { label: 'Handbags', href: '/collections' },
    { label: 'Marin Tote' }
  ]
}: Partial<BreadcrumbsProps>) {
  return (
    <nav className="flex items-center gap-2 text-sm text-[#1A1A2E]/70">
      {items.map((item, index) => (
        <div key={item.label} className="flex items-center gap-2">
          {item.href ? (
            <Link href={item.href} className="hover:text-[#1A1A2E]">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#1A1A2E]">{item.label}</span>
          )}
          {index < items.length - 1 && <ChevronRight className="h-4 w-4" />}
        </div>
      ))}
    </nav>
  )
}
