'use client'
import { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

const defaultFaqs = [
  { q: 'qHowLongShipping', a: 'aHowLongShipping' },
  { q: 'qFreeShipping', a: 'aFreeShipping' },
  { q: 'qReturnPolicy', a: 'aReturnPolicy' },
  { q: 'qTrackOrder', a: 'aTrackOrder' },
  { q: 'qCustomize', a: 'aCustomize' },
  { q: 'qDurable', a: 'aDurable' },
  { q: 'qWholesalePricing', a: 'aWholesalePricing' },
  { q: 'qPaymentMethods', a: 'aPaymentMethods' },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { t } = useI18n()
  const { data } = useSWR('/api/content/faq', fetcher, { revalidateOnFocus: true })

  // Parse FAQ content from backend (format: "Q: question\nA: answer\n\nQ: ...")
  let faqs = defaultFaqs
  if (data?.value) {
    try {
      const parsed = data.value.split('\n\n').filter(Boolean).reduce((acc: { q: string; a: string }[], block: string) => {
        const lines = block.split('\n')
        const q = lines.find(l => l.startsWith('Q:'))?.replace('Q:', '').trim()
        const a = lines.find(l => l.startsWith('A:'))?.replace('A:', '').trim()
        if (q && a) acc.push({ q, a })
        return acc
      }, [])
      if (parsed.length > 0) faqs = parsed
    } catch {
      // Use defaults
    }
  }

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <HelpCircle size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('faq.title')}</h1>
          <p className="text-gray-400">{t('faq.subtitle')}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-dark-800 border border-gray-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-dark-700 transition"
              >
                <span className="font-semibold pr-4">{t(`faq.${faq.q}`)}</span>
                <ChevronDown size={20} className={`text-gold-400 shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4">
                  {t(`faq.${faq.a}`)}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center bg-dark-800 border border-gray-800 rounded-2xl p-8">
          <p className="text-gray-400 mb-4">{t('faq.stillQuestions')}</p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
            {t('faq.contactUs')}
          </a>
        </div>
      </div>
    </div>
  )
}
