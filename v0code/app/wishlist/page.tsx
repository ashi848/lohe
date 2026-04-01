'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { useApp } from '@/app/providers'
import Link from 'next/link'
import { ProductCard } from '@/components/product-card'

export default function WishlistPage() {
  const { currentUser } = useApp()  // ← no change
  const [wishlistProducts, setWishlistProducts] = useState([])

  // Fetch wishlist products from backend
  useEffect(() => {
    async function fetchWishlist() {
      if (!currentUser?._id) return  // ← no change
      try {
        // 1️⃣ Fetch wishlist product IDs
        const res = await fetch(`/api/wishlist?userId=${currentUser._id}`)
        const data = await res.json()
        const wishlistIds = data.items || []   // ← arrow: changed to store IDs separately

        if (wishlistIds.length === 0) {
          setWishlistProducts([])   // ← arrow: early return if no items
          return
        }

        // 2️⃣ Fetch all products
        const allProductsRes = await fetch('http://localhost:5000/api/products')
        const allProducts = await allProductsRes.json()

        // 3️⃣ Filter only products that are in the wishlist
        const filteredProducts = allProducts.filter(
          p => wishlistIds.includes(p.id || p._id)   // ← arrow fixed
        )
        setWishlistProducts(filteredProducts)  // ← arrow: store full product objects
      } catch (err) {
        console.error('Failed to fetch wishlist', err)
      }
    }

    fetchWishlist()
  }, [currentUser])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto border-b border-border">
          <h1 className="font-serif text-4xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''}
          </p>
        </section>

        {wishlistProducts.length === 0 ? (
          <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto text-center">
            <div className="mb-8">
              <svg
                className="w-20 h-20 mx-auto text-muted-foreground mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Start adding items to your wishlist to save them for later.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Start Shopping
            </Link>
          </section>
        ) : (
          <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} /> // ← arrow: use full product object
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}