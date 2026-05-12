'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Package, ChevronRight, Search, Clock } from 'lucide-react'

const DEMO_ORDERS = [
  { id: 'CB-2026-0847', date: '2026-05-01', status: 'Delivered', total: 47.85, items: 3 },
  { id: 'CB-2026-0712', date: '2026-04-18', status: 'Shipped', total: 24.50, items: 2 },
  { id: 'CB-2026-0598', date: '2026-03-25', status: 'Delivered', total: 89.00, items: 5 },
]

const STATUS_COLORS: Record<string, string> = {
  Delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  Shipped: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Processing: 'bg-gold-500/20 text-gold-400 border-gold-500/30',
  Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export default function OrdersPage() {
  const [search, setSearch] = useState('')
  const orders = DEMO_ORDERS.filter(o => o.id.includes(search.toUpperCase()) || search === '')

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold mb-1">Order History</h1>
            <p className="text-gray-400 text-sm">{orders.length} orders</p>
          </div>
          <Link href="/account" className="text-gold-400 text-sm hover:underline">← Back to Account</Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search by order ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-dark-800 border border-gray-700 rounded-full py-3 pl-11 pr-4 text-sm outline-none focus:border-gold-400 transition"
          />
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package size={48} className="text-gray-700 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No orders found</h3>
            <p className="text-gray-400 mb-6">Try a different search term or place your first order.</p>
            <Link href="/products" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-6 py-3 rounded-full text-sm">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-dark-800 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 bg-gold-400/10 rounded-xl flex items-center justify-center">
                      <Package size={22} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="font-semibold">{order.id}</p>
                      <p className="text-gray-500 text-sm flex items-center gap-1">
                        <Clock size={12} /> {order.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-gold-400">${order.total.toFixed(2)}</p>
                      <p className="text-gray-500 text-xs">{order.items} item{order.items > 1 ? 's' : ''}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${STATUS_COLORS[order.status] || 'bg-gray-500/20 text-gray-400'}`}>
                      {order.status}
                    </span>
                    <button className="text-gold-400 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      Details <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
