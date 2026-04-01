'use client'

import Link from 'next/link'
import { useApp } from '@/app/providers'
import { Heart, ShoppingBag, Bell } from 'lucide-react'

export function Header() {
  const { cartCount, wishlistCount, notifications } = useApp()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-serif text-2xl font-bold text-foreground tracking-tight">
              Lohe
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              Shop
            </Link>
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              About
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/notifications"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              title="Notifications"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-accent-foreground bg-accent rounded-full">
                  {notifications.length}
                </span>
              )}
            </Link>

            <Link
              href="/wishlist"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              title="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-accent-foreground bg-accent rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/bag"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              title="Shopping Bag"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-accent-foreground bg-accent rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
