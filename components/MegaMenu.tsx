'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MegaMenuProps {
  label?: string
}

export default function MegaMenu({ label = 'Collections' }: Partial<MegaMenuProps>) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 text-sm font-medium text-[#1A1A2E]/80 hover:text-[#1A1A2E]"
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown className={cn('h-4 w-4 transition-transform', open ? 'rotate-180' : '')} />
      </button>

      {open && (
        <div className="absolute left-1/2 top-10 z-30 w-[90vw] max-w-5xl -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-8 shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <h4 className="text-sm font-semibold text-[#1A1A2E]">Signature Styles</h4>
              <div className="mt-4 space-y-2 text-sm text-[#1A1A2E]/70">
                <Link href="/collections/totes" className="block">Totes</Link>
                <Link href="/collections/crossbody" className="block">Crossbody</Link>
                <Link href="/collections/clutches" className="block">Clutches</Link>
                <Link href="/collections/travel" className="block">Travel</Link>
              </div>
              <div className="mt-6 rounded-xl bg-[#F8F9FA] p-4">
                <p className="text-xs text-[#1A1A2E]/70">Featured capsule</p>
                <p className="text-sm font-semibold text-[#1A1A2E]">The Atelier Collection</p>
                <Link href="/collections/atelier" className="text-xs text-[#E63946]">
                  Shop now
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <Image
                src="/images/gallery-1.jpg"
                alt="Bestseller"
                width={400}
                height={400}
                className="h-40 w-full rounded-xl object-cover"
                unoptimized
              />
              <p className="text-sm font-semibold text-[#1A1A2E]">Marin Tote</p>
              <p className="text-xs text-[#1A1A2E]/70">Best seller in Saffiano leather.</p>
            </div>
            <div className="rounded-2xl bg-[#1A1A2E] p-6 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">Limited release</p>
              <h4 className="mt-3 text-lg font-semibold">The Voyage Edit</h4>
              <p className="mt-2 text-sm text-white/70">
                Travel-ready silhouettes with premium hardware.
              </p>
              <Link href="/collections/voyage" className="mt-4 inline-block text-sm text-white">
                Discover now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
