'use client'
import { useState, useRef, useEffect } from 'react'
import { locales, localeNames, Locale, useI18n } from '@/lib/i18n'
import { Globe, ChevronDown } from 'lucide-react'

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { locale, setLocale } = useI18n()

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const switchLocale = (l: Locale) => {
    setLocale(l)
    localStorage.setItem('locale', l)
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 p-2 text-gray-300 hover:text-gold-400 transition text-sm"
      >
        <Globe size={16} />
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 bg-dark-800 border border-gray-700 rounded-xl shadow-xl py-2 min-w-[140px] z-[60]">
          {locales.map(l => (
            <button
              key={l}
              onClick={() => switchLocale(l)}
              className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition ${
                locale === l
                  ? 'text-gold-400 bg-gold-400/10'
                  : 'text-gray-300 hover:text-white hover:bg-dark-700'
              }`}
            >
              <span>{localeNames[l]}</span>
              {locale === l && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
