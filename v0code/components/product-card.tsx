'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { useApp } from '@/app/providers'
import { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0)   // ← initialized state
  const { isInWishlist, toggleWishlist, currentUser } = useApp()
  const inWishlist = isInWishlist(product.id)

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    toggleWishlist(product.id) // ← update local state arrow

    // ← add backend update
    try {
      const method = inWishlist ? 'DELETE' : 'POST'
      await fetch('/api/wishlist', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser?._id, productId: product.id }), // ← arrow
      })
    } catch (err) {
      console.error('Failed to update wishlist', err)  // ← arrow
    }
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        <div className="relative bg-muted rounded-lg overflow-hidden aspect-square mb-4">
          <Image
            src={`http://localhost:5000/uploads/${product.image}`}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <button
            onClick={handleWishlistClick}  // ← arrow
            className="absolute top-4 right-4 p-2 bg-background/80 hover:bg-background rounded-full transition-colors"
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={20}
              className={inWishlist ? 'fill-accent text-accent' : 'text-foreground'}
            />
          </button>
        </div>

        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
            {product.category}
          </p>

          <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          <p className="text-lg font-medium text-primary">
            ₹{Number(product.price).toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
  )
}