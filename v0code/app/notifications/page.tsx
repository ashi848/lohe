'use client'

import { Header } from '@/components/header'
import { useApp } from '@/app/providers'
import Link from 'next/link'

export default function NotificationsPage() {
  const { notifications, clearNotifications } = useApp()

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-4xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground mt-2">
                {notifications.length} notification{notifications.length !== 1 ? 's' : ''}
              </p>
            </div>
            {notifications.length > 0 && (
              <button
                onClick={clearNotifications}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </section>

        {notifications.length === 0 ? (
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
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              All caught up!
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              You don't have any new notifications right now. Check back soon for updates on orders, new arrivals, and special offers.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Continue Shopping
            </Link>
          </section>
        ) : (
          <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
            <div className="max-w-2xl mx-auto space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="p-6 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
                >
                  <p className="text-foreground font-medium">{notification.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(notification.timestamp).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
