import { ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TrustBadgeProps {
  icon?: string
  title?: string
  description?: string
}

const iconMap: Record<string, typeof ShieldCheck> = {
  ShieldCheck
}

export default function TrustBadge({
  icon = 'ShieldCheck',
  title = 'Secure Checkout',
  description = 'Encrypted payments with premium protection.'
}: Partial<TrustBadgeProps>) {
  const Icon = iconMap[icon] || ShieldCheck

  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F9FA]">
        <Icon className="h-5 w-5 text-[#E63946]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#1A1A2E]">{title}</p>
        <p className="text-xs text-[#1A1A2E]/70">{description}</p>
      </div>
    </div>
  )
}
