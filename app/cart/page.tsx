'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/cart'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, Lock } from 'lucide-react'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'info' | 'payment'>('cart')
  const [info, setInfo] = useState({ name: '', email: '', address: '', city: '', zip: '', country: 'US' })
  const [loading, setLoading] = useState(false)

  const shipping = total >= 50 ? 0 : 5.95
  const grandTotal = total + shipping

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, info, total: grandTotal }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Checkout error: ' + (data.error || 'Please try again'))
      }
    } catch (e) {
      alert('Network error. Please try again.')
    }
    setLoading(false)
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm">
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <h1 className="font-display text-3xl font-bold">
            {checkoutStep === 'cart' ? 'Shopping Cart' : checkoutStep === 'info' ? 'Checkout' : 'Payment'}
          </h1>
          {checkoutStep !== 'payment' && (
            <Link href="/products" className="text-gray-400 text-sm hover:text-gold-400 transition flex items-center gap-1">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          )}
        </div>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {['cart', 'info', 'payment'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                checkoutStep === step ? 'bg-gold-400 text-black' :
                (step === 'info' && checkoutStep === 'payment') || (step === 'cart') && checkoutStep !== 'cart' ? 'bg-green-500 text-white' :
                'bg-dark-700 text-gray-400'
              }`}>
                {i + 1}
              </div>
              <span className={`text-sm hidden sm:inline ${checkoutStep === step ? 'text-gold-400 font-medium' : 'text-gray-500'}`}>
                {step === 'cart' ? 'Cart' : step === 'info' ? 'Info' : 'Payment'}
              </span>
              {i < 2 && <div className="w-8 h-px bg-gray-700 mx-1" />}
            </div>
          ))}
        </div>

        {checkoutStep === 'cart' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 bg-dark-800 border border-gray-800 rounded-2xl p-4">
                  <Link href={`/products/${item.handle}`} className="relative w-24 h-24 bg-dark-700 rounded-xl overflow-hidden shrink-0">
                    {item.image ? (
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">💎</div>
                    )}
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.handle}`} className="font-medium text-sm line-clamp-2 hover:text-gold-400 transition">{item.title}</Link>
                    <p className="text-xs text-gold-400 mt-1">{item.type}</p>
                    <p className="font-bold text-gold-400 mt-2">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-500 transition p-1">
                      <Trash2 size={16} />
                    </button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full border border-gray-700 flex items-center justify-center hover:border-gold-400 transition text-xs">−</button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full border border-gray-700 flex items-center justify-center hover:border-gold-400 transition text-xs">+</button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={clearCart} className="text-red-500 text-sm hover:underline">Clear Cart</button>
            </div>

            {/* Summary */}
            <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 h-fit sticky top-24">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-400">FREE</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                {total < 50 && (
                  <p className="text-xs text-gold-400 bg-gold-400/10 rounded-lg px-3 py-2">
                    Add ${(50 - total).toFixed(2)} more for free shipping! 🎉
                  </p>
                )}
                <div className="border-t border-gray-700 pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-gold-400">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <button onClick={() => setCheckoutStep('info')} className="w-full mt-6 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
                Proceed to Checkout
              </button>
              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                <Lock size={12} />
                <span>Secured by Stripe</span>
                <div className="flex gap-1 ml-2">
                  <span className="bg-dark-600 px-2 py-0.5 rounded text-xs">Visa</span>
                  <span className="bg-dark-600 px-2 py-0.5 rounded text-xs">MC</span>
                  <span className="bg-dark-600 px-2 py-0.5 rounded text-xs">Amex</span>
                  <span className="bg-dark-600 px-2 py-0.5 rounded text-xs">PayPal</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {checkoutStep === 'info' && (
          <div className="max-w-xl mx-auto">
            <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 mb-6">
              <h3 className="font-semibold mb-4">Contact & Shipping Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
                    <input value={info.name} onChange={e => setInfo({...info, name: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder="John Smith" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Email</label>
                    <input value={info.email} onChange={e => setInfo({...info, email: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Street Address</label>
                  <input value={info.address} onChange={e => setInfo({...info, address: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder="123 Bling Street" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="text-xs text-gray-400 mb-1 block">City</label>
                    <input value={info.city} onChange={e => setInfo({...info, city: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder="New York" />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs text-gray-400 mb-1 block">ZIP Code</label>
                    <input value={info.zip} onChange={e => setInfo({...info, zip: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder="10001" />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs text-gray-400 mb-1 block">Country</label>
                    <select value={info.country} onChange={e => setInfo({...info, country: e.target.value})} className="w-full bg-dark-700 border border-gray-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition">
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 mb-6">
              <div className="flex justify-between font-bold mb-3">
                <span>Order Total</span>
                <span className="text-gold-400">${grandTotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400">
                {shipping === 0 ? 'Free shipping applied' : `Shipping: $${shipping.toFixed(2)}`}
              </p>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setCheckoutStep('cart')} className="px-6 py-4 border border-gray-700 rounded-full text-sm hover:border-gold-400 transition">
                Back
              </button>
              <button onClick={handleCheckout} disabled={loading} className="flex-1 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all flex items-center justify-center gap-2">
                {loading ? 'Processing...' : <><CreditCard size={16} /> Pay ${grandTotal.toFixed(2)}</>}
              </button>
            </div>
            <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
              <Lock size={12} /> Payments are securely processed by Stripe
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
