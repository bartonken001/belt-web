'use client'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-dark-800 border-t border-gray-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-display text-xl gold-gradient mb-4">CrystalBelt</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{t('footer.tagline')}</p>
            {/* Social Icons in Footer */}
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="#FFFFFF" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.34 6.26 6.26 0 001.88-4.48V8.73a8.26 8.26 0 004.85 1.55V6.84a4.83 4.83 0 01-1.15-.15z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-dark-600 rounded-full flex items-center justify-center text-gray-400 hover:text-gold-400 hover:bg-dark-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4">{t('footer.shop')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/products" className="hover:text-gold-400 transition">{t('footer.allProducts')}</a></li>
              <li><a href="/products?tag=new-arrivals" className="hover:text-gold-400 transition">{t('footer.newArrivals')}</a></li>
              <li><a href="/products?tag=hot" className="hover:text-gold-400 transition">{t('footer.hotThisWeek')}</a></li>
              <li><a href="/collections/sale" className="hover:text-gold-400 transition">{t('footer.sale')}</a></li>
              <li><a href="/about" className="hover:text-gold-400 transition">{t('footer.aboutUs')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/contact" className="hover:text-gold-400 transition">{t('footer.contactUs')}</a></li>
              <li><a href="/shipping" className="hover:text-gold-400 transition">{t('footer.shippingInfo')}</a></li>
              <li><a href="/returns" className="hover:text-gold-400 transition">{t('footer.returnsExchanges')}</a></li>
              <li><a href="/size-guide" className="hover:text-gold-400 transition">{t('footer.sizeGuide')}</a></li>
              <li><a href="/wholesale" className="hover:text-gold-400 transition">{t('footer.wholesale')}</a></li>
              <li><a href="/faq" className="hover:text-gold-400 transition">{t('footer.faq')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold-400 mb-4">{t('footer.weAccept')}</h4>
            <div className="flex gap-2 flex-wrap mb-3">
              <div className="bg-white rounded px-2 py-1 flex items-center gap-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#1A1F71"/><text x="8" y="22" fontFamily="Arial" fontSize="14" fontWeight="bold" fill="white">VISA</text></svg>
              </div>
              <div className="bg-white rounded px-2 py-1 flex items-center gap-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#000"/><circle cx="18" cy="16" r="9" fill="#EB001B"/><circle cx="30" cy="16" r="9" fill="#F79E1B"/></svg>
              </div>
              <div className="bg-white rounded px-2 py-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#2E77BC"/><text x="6" y="21" fontFamily="Arial" fontSize="9" fontWeight="bold" fill="white">AMEX</text></svg>
              </div>
              <div className="bg-white rounded px-2 py-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#fff"/><text x="5" y="21" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#003087">Pay</text><text x="22" y="21" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#009cde">Pal</text></svg>
              </div>
              <div className="bg-white rounded px-2 py-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#000"/><text x="4" y="21" fontFamily="Arial" fontSize="9" fontWeight="bold" fill="white">Apple</text></svg>
              </div>
              <div className="bg-white rounded px-2 py-1">
                <svg className="w-8 h-5" viewBox="0 0 48 32" fill="none"><rect width="48" height="32" rx="4" fill="#635BFF"/><text x="6" y="21" fontFamily="Arial" fontSize="11" fontWeight="bold" fill="white">stripe</text></svg>
              </div>
            </div>
            <p className="text-gray-500 text-xs">🔒 {t('footer.secureCheckout')}</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          © 2026 CrystalBelt. {t('footer.allRights')}
        </div>
      </div>
    </footer>
  )
}
