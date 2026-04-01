'use client'

import { Header } from '@/components/header'
import { useApp } from '@/app/providers'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus } from 'lucide-react'

export default function BagPage() {
  const { cart, removeFromCart, updateCartQuantity } = useApp()

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 15 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto border-b border-border">
          <h1 className="font-serif text-4xl font-bold text-foreground">Shopping Bag</h1>
          <p className="text-muted-foreground mt-2">{cart.length} items</p>
        </section>

        {cart.length === 0 ? (
          <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-7xl mx-auto text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Your bag is empty</h2>
            <p className="text-muted-foreground mb-8">Start shopping to add items to your bag.</p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Continue Shopping
            </Link>
          </section>
        ) : (
          <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="flex gap-6 pb-6 border-b border-border"
                  >
                    <div className="w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden relative">
                      <Image
                        src={
                          item.image?.startsWith("http")
                          ? item.image
                          : `http://localhost:5000/uploads/${item.image}`
                        }
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-grow">
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                        {item.name}
                      </h3>
                      {item.size && (
                        <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                      )}
                      {item.color && (
                        <p className="text-sm text-muted-foreground">Color: {item.color}</p>
                      )}
                      <p className="font-medium text-primary mt-2">₹{item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 border border-border rounded-lg">
                        <button
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-muted transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-3 py-1 font-medium min-w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-muted transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                        title="Remove from bag"
                      >
                        <Trash2 size={18} />
                      </button>

                      {/* Item Total */}
                      <p className="font-semibold text-foreground">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Delivery Address */}
                  <div className="p-6 border border-border rounded-lg">
                    <h3 className="font-serif font-semibold text-foreground mb-4">
                      Delivery Address
                    </h3>
                    <form className="space-y-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        placeholder="Address"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="City"
                          className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="text"
                          placeholder="ZIP Code"
                          className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </form>
                  </div>

                  {/* Coupons */}
                  <div className="p-6 border border-border rounded-lg bg-secondary/30">
                    <h3 className="font-serif font-semibold text-foreground mb-4">
                      Have a Coupon?
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-grow px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm">
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Special Deals */}
                  <div className="p-6 border border-border rounded-lg bg-accent/10">
                    <h3 className="font-serif font-semibold text-foreground mb-2">
                      Special Deals
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Free shipping on orders over $150
                    </p>
                    <p className="text-sm text-muted-foreground">
                      15% off your next purchase when you sign up for our newsletter
                    </p>
                  </div>

                  {/* Order Summary */}
                  <div className="p-6 border border-border rounded-lg space-y-4">
                    <h3 className="font-serif font-semibold text-foreground">Order Summary</h3>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium">₹{shipping.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax</span>
                        <span className="font-medium">₹{tax.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 flex justify-between">
                      <span className="font-serif font-semibold text-foreground">Total</span>
                      <span className="font-serif text-lg font-bold text-primary">
                        ₹{total.toFixed(2)}
                      </span>
                    </div>

                    <button className="w-full py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium mt-6">
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
