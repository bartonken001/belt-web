'use client'
import Image from 'next/image'
import Link from 'next/link'
import products from '@/data/products.json'
import { useCart } from '@/lib/cart'
import { useState } from 'react'
import { ShoppingBag, Heart, Truck, Shield, RefreshCw, Star, Check } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

export default function ProductPage({ params }: { params: { handle: string } }) {
  const { handle } = params
  const product = products.find(p => p.handle === handle)
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)
  const { t } = useI18n()

  if (!product) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-2xl font-bold mb-4">{t('product.productNotFound')}</h1>
        <Link href="/products" className="text-gold-400 hover:underline">{t('product.backToShop')}</Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      handle: product.handle,
      price: product.price,
      image: product.image,
      type: product.type,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = products.filter(p => p.type === product.type && p.id !== product.id).slice(0, 4)

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-gold-400 transition">{t('home.bling')}</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gold-400 transition">{t('productsList.shopAllProducts')}</Link>
          <span>/</span>
          <Link href={`/products?type=${encodeURIComponent(product.type)}`} className="hover:text-gold-400 transition">{t(`types.${product.type}`)}</Link>
          <span>/</span>
          <span className="text-white truncate max-w-xs">{product.title}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Product Image */}
          <div>
            <div className="relative aspect-square bg-dark-800 rounded-3xl overflow-hidden border border-gray-800">
              {product.image ? (
                <Image src={product.image} alt={product.title} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl">💎</div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-gold-400/15 text-gold-400 text-xs font-bold px-3 py-1 rounded-full">{t(`types.${product.type}`)}</span>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-gold-400 fill-gold-400" />)}
                <span className="text-gray-400 text-xs ml-1">(124 {t('product.reviews')})</span>
              </div>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-gold-400">${product.price.toFixed(2)}</span>
              <span className="text-gray-500 text-sm">{t('product.freeShipping')}</span>
            </div>

            <p className="text-gray-400 leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: product.description }} />

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-3">{t('product.quantity')}</p>
              <div className="flex items-center gap-4">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-gold-400 transition text-lg">−</button>
                <span className="font-semibold w-12 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:border-gold-400 transition text-lg">+</button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-full font-bold text-sm transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-gold-400 to-gold-600 text-black hover:shadow-lg hover:shadow-gold-400/30'
                }`}
              >
                {added ? (
                  <><Check size={18} /> {t('product.addedToCart')}</>
                ) : (
                  <><ShoppingBag size={18} /> {t('product.addToCart')}</>
                )}
              </button>
              <button className="w-14 h-14 rounded-full border border-gray-700 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition">
                <Heart size={20} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-dark-800 border border-gray-800 rounded-xl p-3 text-center">
                <Truck size={20} className="text-gold-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">{t('product.freeShipping')}</p>
              </div>
              <div className="bg-dark-800 border border-gray-800 rounded-xl p-3 text-center">
                <Shield size={20} className="text-gold-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">{t('product.secureCheckout')}</p>
              </div>
              <div className="bg-dark-800 border border-gray-800 rounded-xl p-3 text-center">
                <RefreshCw size={20} className="text-gold-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">{t('product.dayReturns')}</p>
              </div>
            </div>

            {/* Product Details */}
            <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6">
              <h3 className="font-semibold mb-4">{t('product.productDetails')}</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• {t('product.premiumQuality')}</li>
                <li>• {t('product.handcrafted')}</li>
                <li>• {t('product.durableMetal')}</li>
                <li>• {t('product.adjustableFit')}</li>
                <li>• {t('product.suitable')}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">{t('product.youMayAlsoLike')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => (
                <Link key={p.id} href={`/products/${p.handle}`} className="group bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-gold-400/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-square bg-dark-700 overflow-hidden">
                    {p.image ? (
                      <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">💎</div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm line-clamp-2 mb-1">{p.title}</h3>
                    <p className="font-bold text-gold-400">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
