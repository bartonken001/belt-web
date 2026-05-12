'use client'
import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  time: string
}

const GREETING = "Hi there! 💎 Welcome to CrystalBelt! I'm your shopping assistant. How can I help you today? I can help with product recommendations, order status, shipping info, or returns."

const QUICK_REPLIES = [
  "Show me rhinestone belts",
  "What's your best seller?",
  "Shipping & delivery time",
  "How to track my order?",
]

const BOT_RESPONSES: Record<string, string> = {
  default: "Thanks for your message! Our team is here to help. For immediate assistance, you can email us at support@crystalbelt.com or browse our product catalog. Is there anything specific I can help you find today?",
  belts: "We have an amazing collection of rhinestone belts! Our best sellers include the Heart Buckle Series, Skull Bullet Belts, and Globe Buckle designs. Each belt is hand-crafted with premium crystals. Would you like me to show you our top picks? 💎",
  shipping: "Great question! We offer:\n\n📦 Standard Shipping (5-8 business days) - $5.95\n📦 Express (2-4 business days) - $12.95\n🚚 Free shipping on orders over $50!\n\nAll orders include tracking. Most orders ship within 24 hours!",
  order: "To track your order, you'll receive a tracking number via email once your order ships. You can enter it on our tracking page or use the link in your confirmation email. Questions about a specific order? Just reply with your order number!",
  returns: "We offer a 30-day hassle-free return policy! ✨ Items must be unworn and in original packaging. Simply contact us at returns@crystalbelt.com for a return authorization. We offer full refunds or exchanges. Your satisfaction is our priority!",
  bestseller: "Our #1 best seller is the Gold Heart Buckle Rhinestone Belt! ❤️ It features a stunning crystal-encrusted heart buckle with a premium glitter strap. Pairs perfectly with any outfit from casual to glam! Shop it here: /products/heart-buckle-rhinestone-belt",
  price: "Our belts range from $0.89 to $3.00 depending on the design and crystal density. Keychains start at just $0.20! We offer wholesale pricing for bulk orders (10+ items). Want to see our price list?",
  wholesale: "We offer wholesale pricing for bulk orders! Minimum order: 10 items. Contact us at wholesale@crystalbelt.com with your requirements and we'll send you our dealer catalog with up to 40% off retail prices. 💎",
  contact: "You can reach us at:\n📧 support@crystalbelt.com\n📞 +1 (888) 888-BELT\n💬 Live chat (here!)\n\nOur team is available Mon-Fri 9AM-6PM EST. We typically respond within 2 hours!",
}

function getBotResponse(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('belt') || lower.includes('rhinestone')) return BOT_RESPONSES.belts
  if (lower.includes('ship') || lower.includes('delivery') || lower.includes('track')) return BOT_RESPONSES.shipping
  if (lower.includes('order') || lower.includes('track')) return BOT_RESPONSES.order
  if (lower.includes('return') || lower.includes('refund') || lower.includes('exchange')) return BOT_RESPONSES.returns
  if (lower.includes('best') || lower.includes('top') || lower.includes('popular') || lower.includes('seller')) return BOT_RESPONSES.bestseller
  if (lower.includes('price') || lower.includes('cost') || lower.includes('wholesale')) return BOT_RESPONSES.price
  if (lower.includes('wholesale') || lower.includes('bulk') || lower.includes('dealer')) return BOT_RESPONSES.wholesale
  if (lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('help')) return BOT_RESPONSES.contact
  return BOT_RESPONSES.default
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [unread, setUnread] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{
        id: 1,
        text: GREETING,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
    }
    if (open) setUnread(0)
  }, [open])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (text?: string) => {
    const msgText = text || input.trim()
    if (!msgText) return

    const userMsg: Message = {
      id: Date.now(),
      text: msgText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')

    // Simulate bot typing delay
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        text: getBotResponse(msgText),
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botMsg])
      if (!open) setUnread(prev => prev + 1)
    }, 800 + Math.random() * 600)
  }

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center">
                <Sparkles size={18} className="text-gold-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">CrystalBelt Support</p>
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                  Online now
                </p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition">
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-msg ${msg.sender}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-black/40' : 'text-gray-500'}`}>{msg.time}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 3 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {QUICK_REPLIES.map(qr => (
                <button
                  key={qr}
                  onClick={() => sendMessage(qr)}
                  className="text-xs bg-dark-700 border border-gold-400/30 text-gold-400 px-3 py-1.5 rounded-full hover:bg-gold-400/10 transition"
                >
                  {qr}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={() => sendMessage()} className="shrink-0">
              <Send size={16} className="text-black" />
            </button>
          </div>
        </div>
      )}

      <button className="chat-toggle pulse-gold" onClick={() => setOpen(!open)}>
        {open ? <X size={24} className="text-black" /> : <MessageCircle size={24} className="text-black" />}
        {unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{unread}</span>
        )}
      </button>
    </div>
  )
}
