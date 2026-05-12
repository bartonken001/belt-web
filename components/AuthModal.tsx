'use client'
import { useState, useEffect } from 'react'
import { X, Eye, EyeOff, User, Loader2 } from 'lucide-react'
import { useAuth } from '@/lib/auth'

interface AuthModalProps {
  open: boolean
  onClose: () => void
  initialTab?: 'login' | 'register'
}

export default function AuthModal({ open, onClose, initialTab = 'login' }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab)
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const { login, register, loading, user } = useAuth()

  useEffect(() => {
    if (open) {
      setTab(initialTab)
      setForm({ name: '', email: '', password: '' })
      setError('')
    }
  }, [open, initialTab])

  useEffect(() => {
    if (user) onClose()
  }, [user, onClose])

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const result = tab === 'login'
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password)
    if (!result.success) {
      setError(result.error || 'An error occurred')
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-dark-800 border border-gray-700 rounded-3xl p-8 w-full max-w-md shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition">
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gold-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <User size={28} className="text-gold-400" />
          </div>
          <h2 className="text-xl font-bold">
            {tab === 'login' ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            {tab === 'login' ? 'Sign in to your account' : 'Join CrystalBelt for exclusive access'}
          </p>
        </div>

        {/* Tab Switch */}
        <div className="flex bg-dark-700 rounded-full p-1 mb-6">
          <button onClick={() => setTab('login')} className={`flex-1 py-2 rounded-full text-sm font-medium transition ${tab === 'login' ? 'bg-gold-400 text-black' : 'text-gray-400 hover:text-white'}`}>
            Sign In
          </button>
          <button onClick={() => setTab('register')} className={`flex-1 py-2 rounded-full text-sm font-medium transition ${tab === 'register' ? 'bg-gold-400 text-black' : 'text-gray-400 hover:text-white'}`}>
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'register' && (
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Smith"
                className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition"
              />
            </div>
          )}
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="jane@example.com"
              className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-dark-700 border border-gray-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-gold-400 transition pr-12"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold py-3 rounded-xl text-sm hover:shadow-lg hover:shadow-gold-400/30 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : (tab === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        {tab === 'login' && (
          <p className="text-center text-xs text-gray-500 mt-4">
            Demo: Enter any email & password to sign in
          </p>
        )}
      </div>
    </div>
  )
}
