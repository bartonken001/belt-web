'use client'
import { useAuth } from '@/lib/auth'
import Link from 'next/link'
import { User, Package, Heart, Settings, ChevronRight } from 'lucide-react'

export default function AccountPage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="pt-40 pb-20 min-h-screen text-center">
        <div className="text-6xl mb-6">🔐</div>
        <h1 className="text-2xl font-bold mb-4">Sign in to Your Account</h1>
        <p className="text-gray-400 mb-8">Access your orders, wishlist, and account settings.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm">
          Sign In
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="font-display text-3xl font-bold mb-2">My Account</h1>
        <p className="text-gray-400 mb-10">Welcome back, {user.name}!</p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Account Info */}
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6">
            <div className="w-16 h-16 bg-gold-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={28} className="text-gold-400" />
            </div>
            <h2 className="font-semibold text-center mb-1">{user.name}</h2>
            <p className="text-gray-400 text-sm text-center mb-4">{user.email}</p>
            <p className="text-xs text-gray-600 text-center">
              Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          {/* Orders */}
          <Link href="/orders" className="bg-dark-800 border border-gray-800 rounded-2xl p-6 hover:border-gold-400/50 transition group">
            <Package size={28} className="text-gold-400 mb-3" />
            <h2 className="font-semibold mb-1">Order History</h2>
            <p className="text-gray-400 text-sm mb-3">Track and manage your orders</p>
            <span className="text-gold-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
              View Orders <ChevronRight size={16} />
            </span>
          </Link>

          {/* Wishlist */}
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 hover:border-gold-400/50 transition cursor-pointer">
            <Heart size={28} className="text-gold-400 mb-3" />
            <h2 className="font-semibold mb-1">Wishlist</h2>
            <p className="text-gray-400 text-sm mb-3">Save items for later</p>
            <span className="text-gold-400 text-sm">0 items saved</span>
          </div>

          {/* Settings */}
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 hover:border-gold-400/50 transition cursor-pointer">
            <Settings size={28} className="text-gold-400 mb-3" />
            <h2 className="font-semibold mb-1">Account Settings</h2>
            <p className="text-gray-400 text-sm mb-3">Update password, email, address</p>
            <span className="text-gold-400 text-sm">Manage Settings</span>
          </div>
        </div>
      </div>
    </div>
  )
}
