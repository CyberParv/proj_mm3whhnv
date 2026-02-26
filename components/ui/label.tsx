import { cn } from '@/lib/utils'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className = '', ...props }: LabelProps) {
  return <label className={cn('text-sm font-medium text-[#1A1A2E]', className)} {...props} />
}
