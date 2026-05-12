'use client'
import { useEffect, useState } from 'react'

const ANNOUNCEMENTS = [
  '🔥 FREE SHIPPING on orders over $50 — Use code BLING50',
  '💎 Buy 2 Keychains Get 1 FREE — Limited Time Only',
  '📦 Same Day Dispatch on orders before 2PM EST',
  '⭐ Wholesale Available — Contact us for Dealer Pricing',
  '🎁 Gift Cards Available — Perfect for the Bling Lover',
]

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % ANNOUNCEMENTS.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-black text-xs sm:text-sm py-2 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4">
        <span className="text-lg">✨</span>
        <div className="relative h-5 overflow-hidden flex-1 text-center">
          {ANNOUNCEMENTS.map((msg, i) => (
            <span
              key={i}
              className={`absolute inset-0 flex items-center justify-center font-semibold transition-all duration-500 ${
                i === current ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
            >
              {msg}
            </span>
          ))}
        </div>
        <span className="text-lg">✨</span>
      </div>
    </div>
  )
}
