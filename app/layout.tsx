import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import ChatWidget from '@/components/ChatWidget'
import AnnouncementBar from '@/components/AnnouncementBar'
import Footer from '@/components/Footer'
import { CartProvider } from '@/lib/cart'
import { AuthProvider } from '@/lib/auth'
import { I18nProvider } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'CrystalBelt - Premium Rhinestone Belts & Accessories',
  description: 'Discover premium rhinestone belts, keychains, and bling accessories. Free shipping on orders over $50.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-dark-900 text-white min-h-screen">
        <CartProvider>
          <AuthProvider>
            <I18nProvider>
              <AnnouncementBar />
              <Navbar />
              <main className="pt-[112px]">{children}</main>
              <Footer />
              <ChatWidget />
            </I18nProvider>
          </AuthProvider>
        </CartProvider>
      </body>
    </html>
  )
}
