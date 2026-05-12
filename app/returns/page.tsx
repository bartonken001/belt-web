'use client'
import { RotateCcw, Shield, Clock, Package } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function ReturnsPage() {
  const { t } = useI18n()
  const { data } = useSWR('/api/content/returns_exchanges', fetcher, { revalidateOnFocus: true })
  const content = data?.value || ''

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <RotateCcw size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('returns.title')}</h1>
          <p className="text-gray-400">{t('returns.subtitle')}</p>
        </div>

        {/* Policy */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-6">{t('returns.policy30')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <Clock size={32} className="text-gold-400 mb-3" />
              <h3 className="font-semibold mb-1">{t('returns.days30')}</h3>
              <p className="text-gray-400 text-sm">{t('returns.days30Desc')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield size={32} className="text-gold-400 mb-3" />
              <h3 className="font-semibold mb-1">{t('returns.fullRefund')}</h3>
              <p className="text-gray-400 text-sm">{t('returns.fullRefundDesc')}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw size={32} className="text-gold-400 mb-3" />
              <h3 className="font-semibold mb-1">{t('returns.freeExchanges')}</h3>
              <p className="text-gray-400 text-sm">{t('returns.freeExchangesDesc')}</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-6">{t('returns.howToReturn')}</h2>
          <div className="space-y-4">
            {[
              { step: '1', title: t('returns.emailUs'), desc: t('returns.emailUsDesc') },
              { step: '2', title: t('returns.getAuth'), desc: t('returns.getAuthDesc') },
              { step: '3', title: t('returns.packShip'), desc: t('returns.packShipDesc') },
              { step: '4', title: t('returns.receiveRefund'), desc: t('returns.receiveRefundDesc') },
            ].map(item => (
              <div key={item.step} className="flex gap-4 bg-dark-800 border border-gray-800 rounded-2xl p-5">
                <div className="w-10 h-10 bg-gold-400 text-black rounded-full flex items-center justify-center font-bold shrink-0">{item.step}</div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conditions */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">{t('returns.returnConditions')}</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>✅ {t('returns.condition1')}</li>
            <li>✅ {t('returns.condition2')}</li>
            <li>✅ {t('returns.condition3')}</li>
            <li>❌ {t('returns.condition4')}</li>
            <li>❌ {t('returns.condition5')}</li>
            <li>❌ {t('returns.condition6')}</li>
          </ul>
          {content && (
            <div className="mt-4 pt-4 border-t border-gray-700 text-gray-400 text-sm whitespace-pre-line">
              {content}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-400 mb-4">{t('returns.questionsSupport')}</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
            {t('returns.contactSupport')}
          </a>
        </div>
      </div>
    </div>
  )
}
