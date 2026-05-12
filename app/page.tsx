'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Star, Truck, Shield, RefreshCw, Gem, ChevronRight, Sparkles } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(res => res.json())

const defaultProducts = [
  { id: '1', title: 'Crystal Crown Belt', handle: 'crystal-crown-belt', price: 89.99, image: null, type: 'belt' },
  { id: '2', title: 'Star Charm Keychain', handle: 'star-charm-keychain', price: 24.99, image: null, type: 'keychain' },
  { id: '3', title: 'Heart Rhinestone Charm', handle: 'heart-rhinestone-charm', price: 15.99, image: null, type: 'charm' },
]

const categories = [
  { name: 'Rhinestone Belts', type: 'belt', emoji: '⚡', desc: 'From $0.89', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
  { name: 'Heart Buckle Series', type: 'Heart Belts', emoji: '❤️', desc: 'Best Sellers', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' },
  { name: 'Keychains & Charms', type: 'keychain', emoji: '🔑', desc: 'From $0.20', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { name: 'Rhinestone T-Shirts', type: 'tshirt', emoji: '👕', desc: 'From $0.90', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80' },
  { name: 'Cuban Link Chains', type: 'chain', emoji: '⛓️', desc: 'Premium Bling', img: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80' },
  { name: 'Rhinestone Caps', type: 'cap', emoji: '🧢', desc: 'Funky & Fresh', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80' },
]

export default function HomePage() {
  const { t } = useI18n()
  const { data: productsData } = useSWR('/api/products', fetcher, { revalidateOnFocus: true })
  const { data: hotData } = useSWR('/api/collections/hot_this_week', fetcher, { revalidateOnFocus: true })
  const { data: newData } = useSWR('/api/collections/new_arrivals', fetcher, { revalidateOnFocus: true })

  const products = productsData?.products || defaultProducts
  const hotProducts = hotData?.products || products.slice(0, 4)
  const newProducts = newData?.products || products.slice(0, 4)

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gold-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-gold-400 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 rounded-full px-4 py-1.5 mb-6">
              <Sparkles size={14} className="text-gold-400" />
              <span className="text-gold-400 text-sm font-medium">250+ Designs • Wholesale Available</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="gold-gradient">{t('home.bling')}</span> {t('home.subtitle')}<br />
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0 mb-8">
              {t('home.tagline')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/products" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full hover:shadow-lg hover:shadow-gold-400/30 transition-all duration-300 text-sm">
                {t('home.shopCollection')}
                <ChevronRight size={18} />
              </Link>
              <Link href="/products?type=Belts" className="inline-flex items-center justify-center gap-2 border border-gold-400/50 text-gold-400 font-semibold px-8 py-4 rounded-full hover:bg-gold-400/10 transition text-sm">
                {t('home.browseBelts')}
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10 justify-center md:justify-start">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-gold-400 fill-gold-400" />)}
              </div>
              <span className="text-gray-400 text-sm">4.9/5 from 2,400+ reviews</span>
            </div>
          </div>
          <div className="flex-1 relative">
            <Link href={`/products/${products[0]?.handle || 'crystal-crown-belt'}`} className="block relative w-80 h-80 md:w-[500px] md:h-[500px] mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-400/20 to-transparent animate-pulse"></div>
              <Image
                src={products[0]?.image || "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"}
                alt={products[0]?.title || 'Rhinestone Belt'}
                fill
                className="object-cover rounded-3xl shadow-2xl cursor-pointer"
                style={{ objectFit: 'cover' }}
              />
              <div className="absolute -bottom-4 -right-4 bg-dark-800 border border-gold-400/30 rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-xs text-gray-400">Starting at</p>
                <p className="text-2xl font-bold text-gold-400">${products[0]?.price?.toFixed(2) || '0.89'}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-dark-800 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <Truck size={24} className="text-gold-400 shrink-0" />
            <div>
              <p className="font-semibold text-sm">{t('home.freeShipping')}</p>
              <p className="text-gray-500 text-xs">{t('home.freeShippingDesc')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-gold-400 shrink-0" />
            <div>
              <p className="font-semibold text-sm">{t('home.securePayment')}</p>
              <p className="text-gray-500 text-xs">{t('home.securePaymentDesc')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RefreshCw size={24} className="text-gold-400 shrink-0" />
            <div>
              <p className="font-semibold text-sm">{t('home.returns')}</p>
              <p className="text-gray-500 text-xs">{t('home.returnsDesc')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Gem size={24} className="text-gold-400 shrink-0" />
            <div>
              <p className="font-semibold text-sm">{t('home.premium')}</p>
              <p className="text-gray-500 text-xs">{t('home.premiumDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">{t('home.shopByCategory')}</h2>
            <p className="text-gray-400 mt-2">{t('home.findYourBling')}</p>
          </div>
          <Link href="/products" className="text-gold-400 text-sm font-medium hover:text-gold-300 transition flex items-center gap-1">
            {t('home.viewAll')} <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link key={cat.type} href={`/products?type=${encodeURIComponent(cat.type)}`} className="group bg-dark-800 border border-gray-800 rounded-2xl p-4 hover:border-gold-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/10 text-center">
              <div className="relative w-full h-28 rounded-xl overflow-hidden mb-3">
                <Image src={cat.img} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <p className="text-2xl mb-1">{cat.emoji}</p>
              <p className="font-semibold text-sm">{cat.name}</p>
              <p className="text-gray-500 text-xs mt-1">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hot This Week */}
      {hotProducts.length > 0 && (
        <section className="bg-dark-800/50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold">🔥 Hot This Week</h2>
                <p className="text-gray-400 mt-2">Our most popular picks this week</p>
              </div>
              <Link href="/products" className="text-gold-400 text-sm font-medium hover:text-gold-300 transition flex items-center gap-1">
                {t('home.viewAll')} <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {hotProducts.slice(0, 4).map(product => (
                <Link key={product.id} href={`/products/${product.handle}`} className="group bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-gold-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/5 hover:-translate-y-1">
                  <div className="relative aspect-square bg-dark-700 overflow-hidden">
                    {product.image ? (
                      <Image src={product.image} alt={product.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">💎</div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="bg-gold-400 text-black text-xs font-bold px-2 py-1 rounded-full">HOT</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gold-400 mb-1">{product.type}</p>
                    <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-2">{product.title}</h3>
                    <p className="text-lg font-bold text-gold-400">${product.price?.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">✨ New Arrivals</h2>
              <p className="text-gray-400 mt-2">Fresh styles just dropped</p>
            </div>
            <Link href="/products" className="text-gold-400 text-sm font-medium hover:text-gold-300 transition flex items-center gap-1">
              {t('home.viewAll')} <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newProducts.slice(0, 4).map(product => (
              <Link key={product.id} href={`/products/${product.handle}`} className="group bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-gold-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/5 hover:-translate-y-1">
                <div className="relative aspect-square bg-dark-700 overflow-hidden">
                  {product.image ? (
                    <Image src={product.image} alt={product.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🆕</div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">NEW</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gold-400 mb-1">{product.type}</p>
                  <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-2">{product.title}</h3>
                  <p className="text-lg font-bold text-gold-400">${product.price?.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Wholesale CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative bg-gradient-to-r from-gold-400/10 to-gold-400/5 border border-gold-400/30 rounded-3xl p-8 md:p-14 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl"></div>
          <div className="relative">
            <span className="text-4xl mb-4 block">🏪</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{t('home.wholesaleCta')}</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              {t('home.wholesaleDesc')}
            </p>
            <Link href="/wholesale" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full hover:shadow-lg hover:shadow-gold-400/30 transition-all text-sm">
              {t('home.contactWholesale')}
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram-style Gallery */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold mb-2">@CrystalBelt_Official</h2>
          <p className="text-gray-400">Follow us for daily bling inspiration</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80',
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80',
            'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=300&q=80',
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80',
            'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&q=80',
          ].map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
              <Image src={src} alt={`Gallery ${i+1}`} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-2xl">❤️</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
