import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className = '', ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'min-h-[120px] w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-[#1A1A2E] placeholder:text-[#1A1A2E]/40 focus:outline-none focus:ring-2 focus:ring-[#E63946]/40',
        className
      )}
      {...props}
    />
  )
}
