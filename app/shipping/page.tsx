'use client'
import { Truck, Clock, MapPin, Package } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function ShippingPage() {
  const { t } = useI18n()
  const { data } = useSWR('/api/content/shipping_info', fetcher, { revalidateOnFocus: true })
  const content = data?.value || ''

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <Truck size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('shipping.title')}</h1>
          <p className="text-gray-400">{t('shipping.subtitle')}</p>
        </div>

        {/* Shipping Options */}
        <div className="space-y-4 mb-14">
          <h2 className="font-display text-2xl font-bold mb-4">{t('shipping.shippingOptions')}</h2>
          {[
            { name: 'standardShipping', time: 'standardTime', price: '$5.95', free: 'Free on orders over $50', highlight: false },
            { name: 'expressShipping', time: 'expressTime', price: '$12.95', free: '', highlight: false },
            { name: 'priorityShipping', time: 'priorityTime', price: '$24.95', free: '', highlight: false },
            { name: 'sameDayDispatch', time: 'sameDayTime', price: '$19.95', free: 'orderBefore', highlight: true },
          ].map(opt => (
            <div key={opt.name} className={`bg-dark-800 border rounded-2xl p-6 ${opt.highlight ? 'border-gold-400/50' : 'border-gray-800'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t(`shipping.${opt.name}`)}</h3>
                    {opt.highlight && <span className="bg-gold-400/20 text-gold-400 text-xs font-bold px-2 py-0.5 rounded-full">{t('shipping.popular')}</span>}
                  </div>
                  <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                    <Clock size={14} /> {t(`shipping.${opt.time}`)}
                  </p>
                  {opt.free && <p className="text-green-400 text-xs mt-1">✨ {opt.free === 'orderBefore' ? t('shipping.orderBefore') : opt.free}</p>}
                </div>
                <span className="text-xl font-bold text-gold-400">{opt.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6">
            <MapPin size={24} className="text-gold-400 mb-3" />
            <h3 className="font-semibold mb-2">{t('shipping.whereWeShip')}</h3>
            <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{content || t('shipping.shippingTo50')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6">
            <Package size={24} className="text-gold-400 mb-3" />
            <h3 className="font-semibold mb-2">{t('shipping.orderProcessing')}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t('shipping.orderProcessingDesc')}</p>
          </div>
        </div>

        {/* Tracking */}
        <div className="bg-dark-800 border border-gold-400/30 rounded-2xl p-8 text-center">
          <h2 className="font-display text-2xl font-bold mb-3">{t('shipping.trackYourOrder')}</h2>
          <p className="text-gray-400 mb-6">{t('shipping.trackDesc')}</p>
          <a href="/orders" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-6 py-3 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
            {t('shipping.goToOrderHistory')}
          </a>
        </div>
      </div>
    </div>
  )
}
