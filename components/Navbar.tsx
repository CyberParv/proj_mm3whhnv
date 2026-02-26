'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, Heart, ShoppingBag, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import MegaMenu from '@/components/MegaMenu'
import SearchOverlay from '@/components/SearchOverlay'
import CartDrawer from '@/components/CartDrawer'

interface NavbarProps {
  logoText?: string
  cartCount?: number
}

export default function Navbar({ logoText = 'BLAND', cartCount = 2 }: Partial<NavbarProps>) {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-500',
          scrolled ? 'bg-white/80 backdrop-blur border-b border-black/5' : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="md:hidden rounded-full"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <Link href="/" className="text-xl font-semibold tracking-[0.25em] text-[#1A1A2E]">
                {logoText}
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <MegaMenu />
              <Link href="/new" className="text-sm font-medium text-[#1A1A2E]/80 hover:text-[#1A1A2E]">
                New Arrivals
              </Link>
              <Link href="/best-sellers" className="text-sm font-medium text-[#1A1A2E]/80 hover:text-[#1A1A2E]">
                Best Sellers
              </Link>
              <Link href="/about" className="text-sm font-medium text-[#1A1A2E]/80 hover:text-[#1A1A2E]">
                Our Story
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button variant="ghost" className="rounded-full" onClick={() => setSearchOpen(true)}>
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" className="rounded-full">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" className="rounded-full relative" onClick={() => setCartOpen(true)}>
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-[10px]">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-black/5 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-3">
              <Link href="/collections" className="block text-sm font-medium text-[#1A1A2E]">
                Collections
              </Link>
              <Link href="/new" className="block text-sm font-medium text-[#1A1A2E]">
                New Arrivals
              </Link>
              <Link href="/best-sellers" className="block text-sm font-medium text-[#1A1A2E]">
                Best Sellers
              </Link>
              <Link href="/about" className="block text-sm font-medium text-[#1A1A2E]">
                Our Story
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
