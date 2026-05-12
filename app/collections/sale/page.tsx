'use client'
import Link from 'next/link'
import Image from 'next/image'
import products from '@/data/products.json'
import { Sparkles, ChevronRight } from 'lucide-react'
import { useI18n } from '@/lib/i18n'

const saleProducts = products.filter(p => p.tags?.includes('sale'))

export default function SalePage() {
  const { t } = useI18n()

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
            <Sparkles size={14} className="text-red-400" />
            <span className="text-red-400 text-sm font-medium">{t('sale.limitedOffers')}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">{t('sale.saleTag')}</h1>
          <p className="text-gray-400">{t('sale.upToOff')}</p>
        </div>

        {saleProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map(product => (
              <Link key={product.id} href={`/products/${product.handle}`} className="group bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/5 hover:-translate-y-1">
                <div className="relative aspect-square bg-dark-700 overflow-hidden">
                  {product.image ? (
                    <Image src={product.image} alt={product.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">💎</div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">{t('sale.saleTag')}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gold-400 mb-1">{product.type}</p>
                  <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-2">{product.title}</h3>
                  <p className="text-lg font-bold text-red-400">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 mb-4">{t('sale.noSaleItems')}</p>
            <Link href="/products" className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition">
              {t('sale.browseAll')} <ChevronRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
