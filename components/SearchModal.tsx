'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Search, ArrowRight } from 'lucide-react'
import products from '@/data/products.json'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof products>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setResults([])
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const q = query.toLowerCase()
    const filtered = products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.handle.toLowerCase().includes(q)
    ).slice(0, 8)
    setResults(filtered)
  }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-dark-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-700">
          <Search size={20} className="text-gray-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-white text-lg outline-none placeholder-gray-500"
          />
          <button onClick={onClose} className="text-gray-500 hover:text-white transition shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {results.length > 0 ? (
            <div className="p-2">
              {results.map(product => (
                <Link
                  key={product.id}
                  href={`/products/${product.handle}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-dark-700 transition group"
                >
                  <div className="relative w-14 h-14 bg-dark-600 rounded-lg overflow-hidden shrink-0">
                    {product.image ? (
                      <Image src={product.image} alt={product.title} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl">💎</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1 group-hover:text-gold-400 transition">{product.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{product.type}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-gold-400">${product.price.toFixed(2)}</span>
                    <ArrowRight size={16} className="text-gray-600 group-hover:text-gold-400 transition" />
                  </div>
                </Link>
              ))}
            </div>
          ) : query.trim() ? (
            <div className="p-8 text-center">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-gray-400 text-sm">No products found for "{query}"</p>
              <p className="text-gray-600 text-xs mt-1">Try a different search term</p>
            </div>
          ) : (
            <div className="p-6">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Rhinestone Belt', 'Heart Buckle', 'Keychain', 'Skull', 'Gold Belt', 'T-Shirt'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="bg-dark-700 border border-gray-700 text-gray-300 px-3 py-1.5 rounded-full text-xs hover:border-gold-400/50 hover:text-gold-400 transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
