'use client'
import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react'
import useSWR from 'swr'
import { useI18n } from '@/lib/i18n'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const { t } = useI18n()
  const { data } = useSWR('/api/content/contact_us', fetcher, { revalidateOnFocus: true })

  const content = data?.value || ''
  // Parse content if available: format is "email:xxx\nphone:xxx\nhours:xxx"
  const contentLines = content.split('\n').reduce((acc: Record<string, string>, line: string) => {
    const [key, ...value] = line.split(':')
    if (key && value.length) acc[key.trim()] = value.join(':').trim()
    return acc
  }, {})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-36 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h1 className="font-display text-4xl font-bold mb-3">{t('contact.title')}</h1>
          <p className="text-gray-400">{t('contact.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center hover:border-gold-400/30 transition">
            <Mail size={28} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-1">{t('contact.emailUs')}</h3>
            <p className="text-gray-400 text-sm">{contentLines.email || 'support@crystalbelt.com'}</p>
            <p className="text-gray-500 text-xs mt-1">{t('contact.emailReply')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center hover:border-gold-400/30 transition">
            <Phone size={28} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-1">{t('contact.callUs')}</h3>
            <p className="text-gray-400 text-sm">{contentLines.phone || '+1 (888) 888-BELT'}</p>
            <p className="text-gray-500 text-xs mt-1">{t('contact.hoursLabel')}</p>
          </div>
          <div className="bg-dark-800 border border-gray-800 rounded-2xl p-6 text-center hover:border-gold-400/30 transition">
            <MessageCircle size={28} className="text-gold-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-1">{t('contact.liveChat')}</h3>
            <p className="text-gray-400 text-sm">{t('contact.liveChatDesc')}</p>
            <p className="text-gray-500 text-xs mt-1">{t('contact.instantResponse')}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">{t('contact.sendMessage')}</h2>
            {sent ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
                <p className="text-4xl mb-4">✅</p>
                <h3 className="text-xl font-bold mb-2">{t('contact.messageSent')}</h3>
                <p className="text-gray-400">{t('contact.messageSentDesc')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">{t('contact.name')}</label>
                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder={t('contact.yourName')} />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition" placeholder={t('contact.yourEmail')} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">{t('contact.subject')}</label>
                  <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition">
                    <option value="">{t('contact.selectTopic')}</option>
                    <option value="order">{t('contact.orderInquiry')}</option>
                    <option value="product">{t('contact.productQuestion')}</option>
                    <option value="returns">{t('contact.returnsExchanges')}</option>
                    <option value="wholesale">{t('contact.wholesaleInquiry')}</option>
                    <option value="other">{t('contact.other')}</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">{t('contact.message')}</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition resize-none" placeholder={t('contact.howCanHelp')} />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold py-4 rounded-xl text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all flex items-center justify-center gap-2">
                  <Send size={16} /> {t('contact.sendBtn')}
                </button>
              </form>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold mb-6">{t('contact.otherWays')}</h2>
            <div className="space-y-4">
              <div className="bg-dark-800 border border-gray-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-gold-400 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.businessHours')}</h3>
                    <p className="text-gray-400 text-sm">{contentLines.hours || `${t('contact.hoursWeekday')}\n${t('contact.hoursSaturday')}\n${t('contact.hoursSunday')}`}</p>
                  </div>
                </div>
              </div>
              <div className="bg-dark-800 border border-gray-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-gold-400 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.mailingAddress')}</h3>
                    <p className="text-gray-400 text-sm">{contentLines.address || `${t('contact.returnsAddress')}\n${t('contact.returnsAddressLine2')}\n${t('contact.returnsAddressLine3')}\n${t('contact.returnsAddressLine4')}`}</p>
                  </div>
                </div>
              </div>
              <div className="bg-dark-800 border border-gray-800 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Mail size={20} className="text-gold-400 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.wholesaleInquiries')}</h3>
                    <p className="text-gray-400 text-sm">{contentLines.wholesale || t('contact.wholesaleEmail')}</p>
                    <p className="text-gray-500 text-xs mt-1">{t('contact.bulkOrders')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
