'use client'
import { Ruler, Check } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

const defaultContent = 'beltRecommendation'

export default function SizeGuidePage() {
  const { t } = useI18n()
  const { data } = useSWR('/api/content/size_guide', fetcher, { revalidateOnFocus: true })
  const content = data?.value || defaultContent

  const belts = [
    { size: 'XS', waist: '22-24"', hips: '32-34"', recommended: '24"' },
    { size: 'S', waist: '26-28"', hips: '36-38"', recommended: '28"' },
    { size: 'M', waist: '30-32"', hips: '40-42"', recommended: '32"' },
    { size: 'L', waist: '34-36"', hips: '44-46"', recommended: '36"' },
    { size: 'XL', waist: '38-40"', hips: '48-50"', recommended: '40"' },
    { size: '2XL', waist: '42-44"', hips: '52-54"', recommended: '44"' },
  ]

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <Ruler size={48} className="text-gold-400 mx-auto mb-4" />
          <h1 className="font-display text-4xl font-bold mb-3">{t('sizeGuide.title')}</h1>
          <p className="text-gray-400">{t('sizeGuide.subtitle')}</p>
        </div>

        {/* Belt Size Chart */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-6">{t('sizeGuide.beltSizeChart')}</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gold-400 font-semibold">{t('sizeGuide.size')}</th>
                  <th className="text-left py-3 px-4 text-gold-400 font-semibold">{t('sizeGuide.waist')}</th>
                  <th className="text-left py-3 px-4 text-gold-400 font-semibold">{t('sizeGuide.hips')}</th>
                  <th className="text-left py-3 px-4 text-gold-400 font-semibold">{t('sizeGuide.recommended')}</th>
                </tr>
              </thead>
              <tbody>
                {belts.map(b => (
                  <tr key={b.size} className="border-b border-gray-800 hover:bg-dark-700 transition">
                    <td className="py-3 px-4 font-semibold">{b.size}</td>
                    <td className="py-3 px-4 text-gray-400">{b.waist}</td>
                    <td className="py-3 px-4 text-gray-400">{b.hips}</td>
                    <td className="py-3 px-4 text-gold-400">{b.recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How to Measure */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8 mb-10">
          <h2 className="font-display text-2xl font-bold mb-6">{t('sizeGuide.howToMeasure')}</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gold-400 text-black rounded-full flex items-center justify-center font-bold shrink-0">1</div>
              <div>
                <h3 className="font-semibold mb-1">{t('sizeGuide.measureWaist')}</h3>
                <p className="text-gray-400 text-sm">{t('sizeGuide.measureWaistDesc')}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gold-400 text-black rounded-full flex items-center justify-center font-bold shrink-0">2</div>
              <div>
                <h3 className="font-semibold mb-1">{t('sizeGuide.measureHips')}</h3>
                <p className="text-gray-400 text-sm">{t('sizeGuide.measureHipsDesc')}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gold-400 text-black rounded-full flex items-center justify-center font-bold shrink-0">3</div>
              <div>
                <h3 className="font-semibold mb-1">{t('sizeGuide.chooseSize')}</h3>
                <p className="text-gray-400 text-sm">{t('sizeGuide.chooseSizeDesc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-dark-800 border border-gray-800 rounded-2xl p-8">
          <h2 className="font-display text-2xl font-bold mb-4">{t('sizeGuide.fitTips')}</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('sizeGuide.tipNatural')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('sizeGuide.tipSnug')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('sizeGuide.tipLoose')}</li>
            <li className="flex items-center gap-2"><Check size={16} className="text-gold-400" /> {t('sizeGuide.tipAdjust')}</li>
          </ul>
          {content && (
            <div className="mt-4 pt-4 border-t border-gray-700 text-gray-400 text-sm whitespace-pre-line">
              {content === 'beltRecommendation' ? t('sizeGuide.beltRecommendation') : content}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
