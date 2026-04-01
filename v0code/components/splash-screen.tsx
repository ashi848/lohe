'use client'

import { useEffect, useState } from 'react'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onComplete()
    }, 4000)

    const handleKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    clearTimeout(timer)             
    setIsVisible(false)             
    onComplete()                    
  }
}
window.addEventListener("keydown", handleKey)   // ← attach safe listener


    return () => {
      clearTimeout(timer)                            // ← cleanup timer
      window.removeEventListener("keydown", handleKey) // ← cleanup listener
    }
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center animate-fadeOut">
      <div className="text-center">
        <div className="mb-8">
          <span className="font-serif text-6xl font-bold text-foreground tracking-tight">
            Lohe
          </span>
        </div>
        <p className="text-muted-foreground text-sm tracking-widest uppercase">
          Artisan Goods
        </p>
      </div>
    </div>
  )
}
