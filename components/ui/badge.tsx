import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Badge({ className = '', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-[#E63946] px-2 py-1 text-xs font-semibold text-white',
        className
      )}
      {...props}
    />
  )
}
