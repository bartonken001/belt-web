'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n'

interface MenuItem {
  labelKey: string
  href?: string
  featured?: { title: string; href: string; img?: string }[]
  sub?: { titleKey: string; href: string; descKey?: string }[]
}

const MENU: MenuItem[] = [
  {
    labelKey: 'nav.newArrivals',
    href: '/products?tag=new',
    sub: [
      { titleKey: 'nav.newArrivals', href: '/products?tag=new-arrivals', descKey: 'nav.freshDrops' },
      { titleKey: 'nav.hotThisWeek', href: '/products?tag=hot', descKey: 'nav.trendingNow' },
      { titleKey: 'nav.preOrder', href: '/products?tag=preorder', descKey: 'nav.comingSoon' },
    ],
  },
  {
    labelKey: 'nav.weekendPicks',
    href: '/collections/weekend-picks',
    sub: [
      { titleKey: 'nav.casualBling', href: '/products?type=Belts', descKey: 'nav.everydaySparkle' },
      { titleKey: 'nav.streetStyle', href: '/products?type=Belts', descKey: 'nav.boldEdgy' },
      { titleKey: 'nav.giftSets', href: '/products?tag=gift', descKey: 'nav.perfectPresents' },
    ],
  },
  {
    labelKey: 'nav.limitedTime',
    href: '/collections/sale',
    featured: [
      { title: 'Buy 2 Get 1 Free', href: '/collections/sale', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' },
      { title: 'Flash Sale - 30% Off', href: '/collections/sale', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
      { title: 'Bundle Deals', href: '/collections/sale' },
    ],
  },
  {
    labelKey: 'nav.outfits',
    href: '/collections/outfits',
    sub: [
      { titleKey: 'nav.rhinestoneBelts', href: '/products?type=Belts', descKey: 'nav.signaturePieces' },
      { titleKey: 'nav.keychainsCharms', href: '/products?type=Keychain', descKey: 'nav.addSparkle' },
      { titleKey: 'nav.tShirts', href: '/products?type=T-shirts', descKey: 'nav.blingedOut' },
      { titleKey: 'nav.chains', href: '/products?type=Rhinestone+Cuban+Link+Chain', descKey: 'nav.neckPieces' },
      { titleKey: 'nav.capsHats', href: '/products?type=Caps', descKey: 'nav.headwear' },
    ],
  },
  {
    labelKey: 'nav.shopAll',
    href: '/products',
  },
]

export default function MegaMenu() {
  const { t } = useI18n()
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSub, setMobileSub] = useState<MenuItem | null>(null)
  const timerRef = useRef<NodeJS.Timeout>()

  const handleMouseEnter = (label: string) => {
    clearTimeout(timerRef.current)
    setActive(label)
  }

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setActive(null), 200)
  }

  const handleSubEnter = () => {
    clearTimeout(timerRef.current)
  }

  return (
    <>
      {/* Desktop Menu */}
      <nav className="hidden lg:flex items-center gap-1">
        {MENU.map(item => (
          <div
            key={item.labelKey}
            className="relative"
            onMouseEnter={() => item.sub || item.featured ? handleMouseEnter(item.labelKey) : null}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href={item.href || '#'}
              className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition ${
                active === item.labelKey ? 'text-gold-400' : 'text-gray-300 hover:text-gold-400'
              }`}
              onMouseEnter={() => item.sub || item.featured ? handleMouseEnter(item.labelKey) : null}
            >
              {t(item.labelKey)}
              {(item.sub || item.featured) && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              )}
            </Link>

            {/* Mega Dropdown */}
            {active === item.labelKey && (item.sub || item.featured) && (
              <div
                className="absolute top-full left-0 min-w-[600px] bg-dark-800 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 p-6 z-50"
                onMouseEnter={handleSubEnter}
                onMouseLeave={handleMouseLeave}
              >
                {item.featured ? (
                  <div>
                    <p className="text-xs text-gold-400 font-semibold mb-4 uppercase tracking-wider">{t('nav.featuredDeals')}</p>
                    <div className="grid grid-cols-3 gap-4">
                      {item.featured.map(f => (
                        <Link key={f.title} href={f.href} className="group">
                          {f.img && (
                            <div className="relative h-28 rounded-xl overflow-hidden mb-2">
                              <Image src={f.img} alt={f.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                            </div>
                          )}
                          <p className="font-medium text-sm">{f.title}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-6">
                    {item.sub?.map(s => (
                      <Link key={s.titleKey} href={s.href} className="group">
                        <p className="font-medium text-sm group-hover:text-gold-400 transition">{t(s.titleKey)}</p>
                        {s.descKey && <p className="text-xs text-gray-500 mt-0.5">{t(s.descKey)}</p>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Mobile Menu */}
      <div className="lg:hidden">
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-300">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
        </button>

        {mobileOpen && (
          <div className="fixed inset-0 top-20 bg-dark-900 z-40 overflow-y-auto">
            <div className="p-6 space-y-2">
              {MENU.map(item => (
                <div key={item.labelKey}>
                  {item.sub || item.featured ? (
                    <>
                      <button
                        onClick={() => setMobileSub(mobileSub?.labelKey === item.labelKey ? null : item)}
                        className="w-full flex items-center justify-between py-3 text-lg font-medium hover:text-gold-400 transition"
                      >
                        {t(item.labelKey)}
                        <svg className={`w-5 h-5 transition ${mobileSub?.labelKey === item.labelKey ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      {mobileSub?.labelKey === item.labelKey && (
                        <div className="pl-4 space-y-3 pb-2">
                          {item.sub?.map(s => (
                            <Link key={s.titleKey} href={s.href} className="block py-2 text-gray-400 hover:text-gold-400 transition" onClick={() => setMobileOpen(false)}>
                              {t(s.titleKey)}
                              {s.descKey && <span className="block text-xs text-gray-600">{t(s.descKey)}</span>}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={item.href || '/products'} className="block py-3 text-lg font-medium hover:text-gold-400 transition" onClick={() => setMobileOpen(false)}>
                      {t(item.labelKey)}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
