import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface FooterProps {
  brand?: string
}

export default function Footer({ brand = 'BLAND' }: Partial<FooterProps>) {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_2fr]">
          <div className="space-y-5">
            <h3 className="text-2xl font-semibold tracking-[0.2em] text-[#1A1A2E]">{brand}</h3>
            <p className="text-sm text-[#1A1A2E]/70">
              Premium handbags crafted with timeless silhouettes, tailored for the modern wardrobe.
            </p>
            <div className="flex gap-3">
              <Input placeholder="Enter your email" className="rounded-full" />
              <Button className="rounded-full bg-[#E63946] text-white hover:bg-[#E63946]/90">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-[#1A1A2E]/60">
              By subscribing, you agree to receive emails from BLAND. Read our privacy policy.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#1A1A2E]">Shop</h4>
              <ul className="space-y-2 text-sm text-[#1A1A2E]/70">
                <li><Link href="/collections/totes">Totes</Link></li>
                <li><Link href="/collections/crossbody">Crossbody</Link></li>
                <li><Link href="/collections/clutches">Clutches</Link></li>
                <li><Link href="/collections/travel">Travel</Link></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#1A1A2E]">About</h4>
              <ul className="space-y-2 text-sm text-[#1A1A2E]/70">
                <li><Link href="/about">Our Story</Link></li>
                <li><Link href="/sustainability">Sustainability</Link></li>
                <li><Link href="/atelier">Atelier</Link></li>
                <li><Link href="/press">Press</Link></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#1A1A2E]">Support</h4>
              <ul className="space-y-2 text-sm text-[#1A1A2E]/70">
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/shipping">Shipping</Link></li>
                <li><Link href="/returns">Returns</Link></li>
                <li><Link href="/care">Care Guide</Link></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[#1A1A2E]">Legal</h4>
              <ul className="space-y-2 text-sm text-[#1A1A2E]/70">
                <li><Link href="/privacy">Privacy</Link></li>
                <li><Link href="/terms">Terms</Link></li>
                <li><Link href="/accessibility">Accessibility</Link></li>
                <li><Link href="/warranty">Warranty</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4 text-[#1A1A2E]/70">
            <Instagram className="h-5 w-5" />
            <Facebook className="h-5 w-5" />
            <Twitter className="h-5 w-5" />
            <Youtube className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-4 text-xs text-[#1A1A2E]/60">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Amex</span>
            <span>PayPal</span>
          </div>
          <p className="text-xs text-[#1A1A2E]/60">
            © {new Date().getFullYear()} BLAND. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
