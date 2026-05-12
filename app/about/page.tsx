'use client'
import { Sparkles, Award, Heart, Users } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function AboutPage() {
  const { t } = useI18n()
  const { data } = useSWR('/api/content/about_us', fetcher, { revalidateOnFocus: true })
  const content = data?.value || ''

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <Sparkles size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('about.title')}</h1>
          <p className="text-gray-400">{t('about.subtitle')}</p>
        </div>

        {/* Story - from backend or default */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">{t('about.story')}</h2>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            {content ? (
              <p>{content}</p>
            ) : (
              <>
                <p>{t('about.storyText1')}</p>
                <p>{t('about.storyText2')}</p>
                <p>{t('about.storyText3')}</p>
              </>
            )}
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <Award size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('about.qualityFirst')}</h3>
            <p className="text-gray-400 text-sm">{t('about.qualityFirstDesc')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <Heart size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('about.madeWithLove')}</h3>
            <p className="text-gray-400 text-sm">{t('about.madeWithLoveDesc')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center">
            <Users size={32} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">{t('about.customerLove')}</h3>
            <p className="text-gray-400 text-sm">{t('about.customerLoveDesc')}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-gold-400/10 to-gold-400/5 border border-gold-400/30 rounded-2xl p-8 mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-gold-400">250+</p>
              <p className="text-gray-400 text-sm">{t('about.uniqueDesigns')}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold-400">50K+</p>
              <p className="text-gray-400 text-sm">{t('about.happyCustomers')}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold-400">2018</p>
              <p className="text-gray-400 text-sm">{t('about.founded')}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold-400">4.9/5</p>
              <p className="text-gray-400 text-sm">{t('about.customerRating')}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-400 mb-4">{t('about.readyToAdd')}</p>
          <a href="/products" className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold px-8 py-4 rounded-full text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all">
            {t('about.shopCollection')}
          </a>
        </div>
      </div>
    </div>
  )
}
