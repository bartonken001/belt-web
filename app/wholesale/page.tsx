'use client'
import { Store, Package, TrendingUp, Shield, Clock, Check } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function WholesalePage() {
  const { t } = useI18n()
  const { data } = useSWR('/api/content/wholesale', fetcher, { revalidateOnFocus: true })
  const content = data?.value || ''

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <Store size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('wholesale.title')}</h1>
          <p className="text-gray-400">{t('wholesale.subtitle')}</p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <TrendingUp size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('wholesale.upTo40')}</h3>
            <p className="text-gray-400 text-sm">{t('wholesale.upTo40Desc')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <Package size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('wholesale.lowMinimum')}</h3>
            <p className="text-gray-400 text-sm">{t('wholesale.lowMinimumDesc')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <Shield size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('wholesale.qualityGuaranteed')}</h3>
            <p className="text-gray-400 text-sm">{t('wholesale.qualityGuaranteedDesc')}</p>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-6">{t('wholesale.volumePricing')}</h2>
          <div className="space-y-4">
            {[
              { qty: '10-24', discount: '15%', note: 'popularBoutiques' },
              { qty: '25-49', discount: '25%', note: 'eventPlanners' },
              { qty: '50-99', discount: '35%', note: 'contactCustom' },
              { qty: '100+', discount: '40%', note: 'contactCustom' },
            ].map(tier => (
              <div key={tier.qty} className="flex items-center justify-between p-4 bg-dark-700 rounded-xl">
                <div>
                  <h3 className="font-semibold">{tier.qty} {t('wholesale.units')}</h3>
                  <p className="text-gray-500 text-sm">{tier.note === 'contactCustom' ? t('wholesale.contactCustom') : t(`wholesale.${tier.note}`)}</p>
                </div>
                <div className="text-gold-400 font-bold text-lg">{tier.discount} off</div>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">{t('wholesale.whatsIncluded')}</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.wholesalePricing')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.accountManager')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.priorityProduction')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.customPackaging')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.dropshipping')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('wholesale.productSamples')}</li>
          </ul>
          {content && (
            <div className="mt-4 pt-4 border-t border-gray-700 text-gray-400 text-sm whitespace-pre-line">
              {content}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-400 mb-4">{t('wholesale.readyPartner')}</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
            {t('wholesale.contactWholesale')}
          </a>
        </div>
      </div>
    </div>
  )
}
