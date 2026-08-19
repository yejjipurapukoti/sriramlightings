import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PHONE = '919347587455'
const WA_URL = `https://wa.me/${PHONE}`

const QUICK_REPLIES = [
  { id: 'wedding',    label: '💍 Wedding Planning' },
  { id: 'fiber',      label: '💡 Fiber Works' },
  { id: 'flowers',    label: '🌸 Flower Decoration' },
  { id: 'birthday',   label: '🎂 Birthday Event' },
  { id: 'corporate',  label: '🏢 Corporate Event' },
  { id: 'price',      label: '💰 Pricing & Packages' },
  { id: 'location',   label: '📍 Location & Contact' },
]

const BOT_RESPONSES = {
  wedding:   'We specialise in luxury weddings — floral design, lighting, stage decor, photography & full planning. Let\'s create your dream wedding! 💐\n\nWould you like to speak directly with our team?',
  fiber:     'Our **Fiber Works** team crafts premium fiber glass arches, illuminated idols, decorative panels, fiber optic ceilings and custom sculptures — all made in our Garividi workshop! 💡\n\nCall us to see our portfolio: **+91 93475 87455**',
  flowers:   'We offer **Fresh Flower Decoration**, Cloth & Fabric Draping, Artificial Flower arrangements and complete Thematic Sets for weddings, receptions and all events. 🌸\n\nWant to book a decoration consultation?',
  birthday:  'From intimate birthdays to grand celebrations, we design every detail beautifully. 🎉\n\nTell us your date and vision — we\'ll handle the rest!',
  corporate: 'Professional gala dinners, product launches & conferences — all handled with elegance. 🏆\n\nReach out and let\'s plan your next event.',
  price:     'Our packages are customised to your vision and guest count. Prices vary by event type, venue and scale.\n\nFor a personalised quote, please contact us at **+91 93475 87455** or chat on WhatsApp! 📞',
  location:  '📍 We are based in **Garividi, Vizianagaram**, serving events across Andhra Pradesh & Odisha.\n\nCall us: **+91 93475 87455**',
}

function getBotReply(id) {
  return BOT_RESPONSES[id] || 'Thank you for reaching out! Our team will get back to you shortly. You can also call us at +91 93475 87455.'
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 0,
      from: 'bot',
      text: 'Hello! 👋 Welcome to **Sriram Lightings**.\n\nHow can we help you plan your perfect celebration today?',
    },
  ])
  const [inputVal, setInputVal] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open, typing])

  const sendQuick = (qr) => {
    const userMsg = { id: Date.now(), from: 'user', text: qr.label }
    setMessages(prev => [...prev, userMsg])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        from: 'bot',
        text: getBotReply(qr.id),
        showWa: true,
      }])
    }, 1200)
  }

  const sendText = (e) => {
    e.preventDefault()
    const txt = inputVal.trim()
    if (!txt) return
    const userMsg = { id: Date.now(), from: 'user', text: txt }
    setMessages(prev => [...prev, userMsg])
    setInputVal('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        from: 'bot',
        text: 'Thank you for your message! For a quick response, please reach us on WhatsApp or call **+91 93475 87455**. 📞',
        showWa: true,
      }])
    }, 1400)
  }

  // Format bold markdown
  const formatText = (txt) =>
    txt.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      return (
        <span key={i} className="block">
          {parts.map((p, j) =>
            j % 2 === 1
              ? <strong key={j} style={{ color: '#4A1F2A', fontWeight: 600 }}>{p}</strong>
              : <span key={j}>{p}</span>
          )}
        </span>
      )
    })

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
        style={{ background: '#4A1F2A' }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close"
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}
            >
              <CloseIcon />
            </motion.span>
          ) : (
            <motion.span key="chat"
              initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}
            >
              <ChatIcon />
            </motion.span>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: '#4A1F2A' }} aria-hidden="true" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-[100] w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            style={{ background: '#F7F3EE', border: '1px solid rgba(198,161,91,0.2)', maxHeight: '520px' }}
            role="dialog"
            aria-modal="true"
            aria-label="Chat with Sriram Lightings"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3" style={{ background: '#4A1F2A' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(198,161,91,0.2)' }}>
                <BotAvatar />
              </div>
              <div>
                <p className="label text-white" style={{ letterSpacing: '0.12em', fontSize: '0.62rem' }}>
                  Sriram Lightings
                </p>
                <p className="body-sm" style={{ color: '#E8CFC8', fontSize: '0.7rem' }}>
                  Event Planning Assistant
                </p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                <span className="body-sm text-green-300" style={{ fontSize: '0.65rem' }}>Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 no-scrollbar"
              style={{ minHeight: 0, maxHeight: '300px' }}>
              {messages.map(msg => (
                <div key={msg.id}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[80%] px-3.5 py-2.5 rounded-2xl body-sm leading-relaxed"
                    style={msg.from === 'bot'
                      ? { background: '#EDE5DC', color: '#24201E', borderBottomLeftRadius: 4, fontSize: '0.78rem' }
                      : { background: '#4A1F2A', color: '#F7F3EE', borderBottomRightRadius: 4, fontSize: '0.78rem' }
                    }
                  >
                    {formatText(msg.text)}
                    {msg.showWa && (
                      <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                        className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                        style={{ background: '#25D366', color: '#fff', fontSize: '0.7rem', fontWeight: 500, textDecoration: 'none' }}
                        aria-label="Chat on WhatsApp">
                        <WhatsAppIcon />
                        Chat on WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl flex gap-1 items-center"
                    style={{ background: '#EDE5DC', borderBottomLeftRadius: 4 }}>
                    {[0, 1, 2].map(i => (
                      <motion.span key={i} className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#B98289' }}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 flex flex-wrap gap-1.5"
              style={{ borderTop: '1px solid rgba(198,161,91,0.15)' }}>
              {QUICK_REPLIES.map(qr => (
                <button key={qr.id} onClick={() => sendQuick(qr)}
                  className="px-2.5 py-1 rounded-full transition-all duration-200 hover:scale-105"
                  style={{ background: '#EDE5DC', color: '#4A1F2A', fontSize: '0.68rem', fontWeight: 500,
                    border: '1px solid rgba(74,31,42,0.12)' }}>
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={sendText}
              className="flex items-center gap-2 px-3 py-3"
              style={{ borderTop: '1px solid rgba(198,161,91,0.15)' }}>
              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Type your message…"
                aria-label="Chat message"
                className="flex-1 px-3 py-2 rounded-xl outline-none body-sm"
                style={{ background: '#EDE5DC', color: '#24201E', fontSize: '0.78rem',
                  border: '1px solid rgba(74,31,42,0.1)' }}
              />
              <button type="submit" aria-label="Send message"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-105"
                style={{ background: '#4A1F2A' }}>
                <SendIcon />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F7F3EE" strokeWidth="1.6" strokeLinecap="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F7F3EE" strokeWidth="1.8" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
function BotAvatar() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C6A15B" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 2 L14.5 9 H22 L16 13.5 L18.5 20.5 L12 16 L5.5 20.5 L8 13.5 L2 9 H9.5 Z" />
    </svg>
  )
}
function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F7F3EE" strokeWidth="1.8" strokeLinecap="round">
      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}
function WhatsAppIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}
