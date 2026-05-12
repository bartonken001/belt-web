'use client'
import { useState, useMemo, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import products from '@/data/products.json'
import { Filter, Grid, List, Search } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

const TYPES = ['All', 'Belts', 'Heart Belts', 'Globe Belts', 'Bullet Belts', 'Skeleton Hand Belts', 'Keychain', 'T-shirts', 'Rhinestone Cuban Link Chain', 'Caps', 'Gold Rhinestone Belts', 'Black Rhinestone Belts', 'Red Rhinestone Belts', 'Custom Belt', 'Rhinestone Cross Pendants', 'Ring']

function ProductsContent() {
  const { t } = useI18n()
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type') || 'All'

  const [selectedType, setSelectedType] = useState(typeParam)
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest')
  const [search, setSearch] = useState('')
  const [gridView, setGridView] = useState(true)

  const filtered = useMemo(() => {
    let list = [...products]
    if (selectedType !== 'All') {
      list = list.filter(p => p.type === selectedType || p.type.includes(selectedType))
    }
    if (search) {
      list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [selectedType, search, sortBy])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2">{t('productsList.shopAllProducts')}</h1>
          <p className="text-gray-400">{filtered.length} {t('productsList.products')}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-56 shrink-0">
            <div className="bg-dark-800 border border-gray-800 rounded-2xl p-5 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter size={16} className="text-gold-400" />
                <h3 className="font-semibold text-sm">{t('productsList.categories')}</h3>
              </div>
              <div className="space-y-1">
                {TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      selectedType === type
                        ? 'bg-gold-400/15 text-gold-400 font-medium'
                        : 'text-gray-400 hover:text-white hover:bg-dark-700'
                    }`}
                  >
                    {t(`types.${type}`)}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder={t('productsList.searchProducts')}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-dark-800 border border-gray-700 rounded-full py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 outline-none focus:border-gold-400 transition"
                />
              </div>
              <div className="flex gap-2 items-center">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="bg-dark-800 border border-gray-700 rounded-full px-4 py-3 text-sm text-white outline-none focus:border-gold-400 transition"
                >
                  <option value="newest">{t('productsList.newest')}</option>
                  <option value="price-asc">{t('productsList.priceLow')}</option>
                  <option value="price-desc">{t('productsList.priceHigh')}</option>
                </select>
                <div className="flex bg-dark-800 border border-gray-700 rounded-full p-1">
                  <button onClick={() => setGridView(true)} className={`p-2 rounded-full transition ${gridView ? 'bg-gold-400 text-black' : 'text-gray-400'}`}>
                    <Grid size={16} />
                  </button>
                  <button onClick={() => setGridView(false)} className={`p-2 rounded-full transition ${!gridView ? 'bg-gold-400 text-black' : 'text-gray-400'}`}>
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <h3 className="text-xl font-semibold mb-2">{t('productsList.noProductsFound')}</h3>
                <p className="text-gray-400">{t('productsList.tryAdjustingFilters')}</p>
              </div>
            ) : gridView ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map(product => (
                  <Link key={product.id} href={`/products/${product.handle}`} className="group bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-gold-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/5 hover:-translate-y-1">
                    <div className="relative aspect-square bg-dark-700 overflow-hidden">
                      {product.image ? (
                        <Image src={product.image} alt={product.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">💎</div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gold-400 mb-1 truncate">{product.type}</p>
                      <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-2">{product.title}</h3>
                      <p className="text-lg font-bold text-gold-400">${product.price.toFixed(2)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map(product => (
                  <Link key={product.id} href={`/products/${product.handle}`} className="group flex bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-gold-400/50 transition p-4">
                    <div className="relative w-24 h-24 bg-dark-700 rounded-xl overflow-hidden shrink-0">
                      {product.image ? (
                        <Image src={product.image} alt={product.title} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">💎</div>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-xs text-gold-400 mb-1">{product.type}</p>
                      <h3 className="font-medium text-sm mb-2">{product.title}</h3>
                      <p className="text-lg font-bold text-gold-400">${product.price.toFixed(2)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-gray-400">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  )
}
