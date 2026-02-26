'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface NewsletterFormProps {
  heading?: string
  description?: string
}

export default function NewsletterForm({
  heading = 'Join the BLAND Circle',
  description = 'Receive early access to capsule drops and style edits.'
}: Partial<NewsletterFormProps>) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm">
      <h3 className="text-xl font-semibold text-[#1A1A2E]">{heading}</h3>
      <p className="mt-2 text-sm text-[#1A1A2E]/70">{description}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Input placeholder="Email address" className="rounded-full" />
        <Button
          className={cn(
            'rounded-full bg-[#E63946] text-white hover:bg-[#E63946]/90',
            submitted ? 'opacity-80' : ''
          )}
          onClick={() => setSubmitted(true)}
        >
          {submitted ? 'Welcome' : 'Subscribe'}
        </Button>
      </div>
      <p className="mt-3 text-xs text-[#1A1A2E]/60">
        We respect your privacy. Unsubscribe anytime.
      </p>
    </div>
  )
}
