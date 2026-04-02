'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { SplashScreen } from '@/components/splash-screen'
import { ProductCard } from '@/components/product-card'
import { categories } from '@/lib/products'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Footer from "@/components/footer"

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [products, setProducts] = useState<any[]>([])

  // 🔥 CONNECT FRONTEND TO BACKEND HERE
  // useEffect(() => {
  //   async function fetchProducts() {                    // ← Line changed: wrapped fetch in async
  //     try {                                           // ← Line changed: start try
  //       const res = await fetch("http://localhost:5000/api/products")  // ← Line changed: same URL
  //       if (!res.ok) throw new Error("HTTP error " + res.status)       // ← Line changed: check response
  //       const data = await res.json()                 // ← Line changed: await json
  //       setProducts(data)                             // ← Line changed: same setProducts
  //     } catch (err) {                                 // ← Line changed: catch errors
  //       console.error("Fetch failed:", err)          // ← Line changed: improved error logging
  //     }
  //   }
  //   fetchProducts()                                   // ← Line changed: call async function
  // }, [])
  useEffect(() => {
  setProducts([])
}, [])

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products

  return (
    <>
      <SplashScreen onComplete={() => setShowSplash(false)} />
      
      {!showSplash && (
        <div className="min-h-screen bg-background">
          <Header />

          <main className="pt-20">

            {/* Hero Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-7xl mx-auto">
              <div className="text-center">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
                  Discover Artisan Excellence
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                  Curated collection of premium handcrafted goods from talented artisans around the world.
                </p>
                <Link
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Shop Collection
                  <ChevronRight size={20} />
                </Link>
              </div>
            </section>

            {/* Categories Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-6 py-2 rounded-full transition-colors text-sm font-medium ${
                    selectedCategory === null
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-muted'
                  }`}
                >
                  All Products
                </button>

                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full transition-colors text-sm font-medium ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-muted'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </section>

            {/* Products Grid */}
            <section id="products" className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>

          </main>

          <Footer />
        </div>
      )}
    </>
  )
}