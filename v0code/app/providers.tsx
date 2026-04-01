'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  size?: string
  color?: string
  quantity: number
}

export interface Notification {
  id: string
  message: string
  timestamp: number
}

interface AppContextType {
  currentUser: { _id: string }
  cart: CartItem[]
  wishlist: string[]
  notifications: Notification[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  updateCartQuantity: (id: string, quantity: number) => void
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  addNotification: (message: string) => void
  clearNotifications: () => void
  cartCount: number
  wishlistCount: number
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {

  const [currentUser] = useState({ _id: 'demo-user' })
  
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(
        (p) => p.id === item.id && p.size === item.size && p.color === item.color
      )
      if (existing) {
        return prev.map((p) =>
          p.id === item.id && p.size === item.size && p.color === item.color
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        )
      }
      return [...prev, item]
    })
    addNotification('Added to bag!')
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0 ? prev.filter((item) => item.id !== id) : prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }, [])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }, [])

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  )

  const addNotification = useCallback((message: string) => {
    const notification: Notification = {
      id: Math.random().toString(36),
      message,
      timestamp: Date.now(),
    }
    setNotifications((prev) => [...prev, notification])
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id))
    }, 3000)
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  const value: AppContextType = {
    currentUser,
    cart,
    wishlist,
    notifications,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleWishlist,
    isInWishlist,
    addNotification,
    clearNotifications,
    cartCount: cart.length,
    wishlistCount: wishlist.length,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
