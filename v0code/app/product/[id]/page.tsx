'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { useApp } from '@/app/providers'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ChevronLeft, Star } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}`)
      const data = await res.json()

      setProduct(data)
    } catch (error) {
      console.error("Failed to fetch product", error)
    } finally {
      setLoading(false)
    }
  }

  if (productId) fetchProduct()
}, [productId])

  const [imageIndex, setImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [quantity, setQuantity] = useState(1)

  const { addToCart, isInWishlist, toggleWishlist } = useApp()

  if (loading) {
  return (
    <div className="pt-40 text-center text-lg">
      Loading product...
    </div>
  )
}

if (!product) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
          Product Not Found
        </h1>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          Back to Home
        </Link>
      </main>
    </div>
  )
}

  const inWishlist = isInWishlist(product.id || product._id)
  const averageRating =
  Array.isArray(product.reviews) && product.reviews.length > 0
    ? (
        product.reviews.reduce((sum, r) => sum + r.rating, 0) /
        product.reviews.length
      ).toFixed(1)
    : null

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      quantity,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-6 lg:px-8 py-4 max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft size={18} />
            Back to Products
          </Link>
        </div>

        {/* Product Details */}
        <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden relative">
                <Image
                  src={
                    product.images?.[imageIndex]
                      ? `http://localhost:5000/uploads/${product.images[imageIndex]}`
                      : product.image
                      ? `http://localhost:5000/uploads/${product.image}`
                      : "/placeholder.png"
                  }
                  alt={product?.name || "Product image"}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {product.images && product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images?.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setImageIndex(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        index === imageIndex
                          ? 'border-primary'
                          : 'border-transparent hover:border-border'
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.png"}
                        alt={product?.name ? `${product.name} view ${index + 1}` : "Product view"}
                        width={80}
                        height={80}
                        className="object-cover w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              {/* Header */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                  {product.category}
                </p>
                <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-4 mb-4">
                  <p className="font-serif text-3xl font-bold text-primary">
                    ₹{Number(product.price).toFixed(2)}
                  </p>
                  {averageRating && (
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={
                              i < Math.round(Number(averageRating))
                                ? 'fill-accent text-accent'
                                : 'text-muted-foreground'
                            }
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({product.reviews?.length || 0} reviews)
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Size
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-6 py-2 border rounded-lg transition-colors font-medium ${
                          selectedSize === size
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'border-border hover:border-primary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Color
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-6 py-2 border rounded-lg transition-colors font-medium ${
                          selectedColor === color
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'border-border hover:border-primary'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-3 border border-border rounded-lg w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 font-medium min-w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Bag */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-grow py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-lg"
                >
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product.id || product._id)}
                  className={`px-6 py-4 border rounded-lg transition-colors flex items-center justify-center ${
                    inWishlist
                      ? 'bg-accent/10 border-accent text-accent'
                      : 'border-border hover:border-primary'
                  }`}
                  title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart size={24} className={inWishlist ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Return Policy */}
              <div className="p-4 bg-secondary/30 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Return Policy</h3>
                <p className="text-sm text-muted-foreground">
                  30-day returns on unworn items in original condition. Free return shipping
                  on your first return.
                </p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {Array.isArray(product.reviews) && product.reviews.length > 0 && (
            <section className="mt-20 pt-12 border-t border-border">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
                Customer Reviews
              </h2>
              <div className="space-y-6">
                {Array.isArray(product.reviews) &&
                  product.reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-border last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-foreground">{review.author}</p>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={
                                i < review.rating
                                  ? 'fill-accent text-accent'
                                  : 'text-muted-foreground'
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </section>
      </main>
    </div>
  )
}
