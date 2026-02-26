import { cn } from '@/lib/utils'

interface CheckoutStepsProps {
  steps?: string[]
  currentStep?: number
}

export default function CheckoutSteps({
  steps = ['Cart', 'Shipping', 'Payment', 'Review'],
  currentStep = 2
}: Partial<CheckoutStepsProps>) {
  return (
    <div className="flex flex-wrap gap-4">
      {steps.map((step, index) => {
        const isActive = index <= currentStep
        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={cn(
                'h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold',
                isActive ? 'bg-[#E63946] text-white' : 'bg-[#1A1A2E]/10 text-[#1A1A2E]/60'
              )}
            >
              {index + 1}
            </div>
            <span className={cn('text-sm', isActive ? 'text-[#1A1A2E]' : 'text-[#1A1A2E]/60')}>
              {step}
            </span>
            {index < steps.length - 1 && <div className="h-px w-6 bg-[#1A1A2E]/10" />}
          </div>
        )
      })}
    </div>
  )
}
