import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const EVENTS = [
  {
    id: 'weddings', title: 'Weddings', sub: 'Romantic · Floral · Cinematic',
    desc: 'From intimate garden ceremonies to grand ballroom receptions, we craft every detail of your wedding into a timeless story — floral arrangements, lighting, stage, and more.',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80',
    accent: '#B98289', tag: 'Most Popular',
  },
  {
    id: 'birthdays', title: 'Birthdays', sub: 'Joyful · Premium · Memorable',
    desc: 'Whether a first birthday or a milestone celebration, we design birthday experiences that go far beyond the ordinary — elegant, warm, and full of joy.',
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80',
    accent: '#A8B5A2', tag: 'Fan Favourite',
  },
  {
    id: 'engagements', title: 'Engagements', sub: 'Intimate · Elegant · Emotional',
    desc: 'Mark the start of forever with an engagement celebration that captures the magic of the moment — intimate settings, exquisite florals, and unforgettable ambiance.',
    img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80',
    accent: '#C6A15B', tag: '',
  },
  {
    id: 'corporate', title: 'Corporate Events', sub: 'Professional · Sophisticated · Bold',
    desc: 'Conferences, product launches, gala dinners — we bring professionalism and creativity together to make your corporate event truly remarkable.',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    accent: '#4A1F2A', tag: '',
  },
  {
    id: 'babyshowers', title: 'Baby Showers', sub: 'Soft · Warm · Playful',
    desc: 'Soft palettes, whimsical décor, and heartfelt moments — our baby shower setups create the warmest of welcomes for your little one.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    accent: '#E8CFC8', tag: '',
  },
  {
    id: 'anniversaries', title: 'Anniversaries', sub: 'Romantic · Timeless · Refined',
    desc: 'From silver to golden anniversaries, we design intimate gatherings and lavish celebrations that honour every year of love shared together.',
    img: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1200&q=80',
    accent: '#C6A15B', tag: '',
  },
  {
    id: 'private', title: 'Private Parties', sub: 'Your World · Your Vision',
    desc: 'Pool parties, themed evenings, cocktail nights — whatever your vision, we execute it flawlessly with style and precision that leaves guests speechless.',
    img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
    accent: '#B98289', tag: '',
  },
]

export default function EventShowcase() {
  const [active, setActive] = useState(0)
  const { ref, hasEntered } = useInView({ threshold: 0.08 })
  const current = EVENTS[active]

  return (
    <section id="events"
      className="relative section-py overflow-hidden"
      style={{ background: '#EDE5DC' }}
      aria-label="Events showcase"
    >
      <div className="section-px" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>What We Create</span>
          </div>
          <h2 className="h-section" style={{ color: '#4A1F2A', maxWidth: 480 }}>
            Every Event,{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Extraordinary.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr] gap-8 lg:gap-12 items-start">

          {/* Category list */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            animate={hasEntered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            role="tablist" aria-label="Event categories">
            {EVENTS.map((ev, i) => {
              const isAct = active === i
              return (
                <button key={ev.id} role="tab" aria-selected={isAct}
                  onClick={() => setActive(i)}
                  className="w-full flex items-center gap-4 py-4 text-left transition-all duration-300 group"
                  style={{ borderBottom: `1px solid ${isAct ? 'rgba(198,161,91,0.4)' : 'rgba(74,31,42,0.08)'}` }}>
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '0.72rem', fontWeight: 300,
                    color: isAct ? '#C6A15B' : 'rgba(74,31,42,0.3)',
                    width: 24, transition: 'color 0.3s',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.05rem', fontWeight: isAct ? 500 : 400,
                      color: isAct ? '#4A1F2A' : 'rgba(74,31,42,0.5)',
                      transition: 'all 0.3s',
                    }}>
                      {ev.title}
                    </p>
                    {isAct && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                        className="label mt-0.5"
                        style={{ color: '#B98289', fontSize: '0.58rem', letterSpacing: '0.18em' }}>
                        {ev.sub}
                      </motion.p>
                    )}
                  </div>
                  {ev.tag && (
                    <span className="hidden sm:block label"
                      style={{ color: '#C6A15B', fontSize: '0.55rem', border: '1px solid rgba(198,161,91,0.35)',
                        padding: '2px 8px', whiteSpace: 'nowrap', letterSpacing: '0.14em' }}>
                      {ev.tag}
                    </span>
                  )}
                  <motion.span animate={{ x: isAct ? 0 : -6, opacity: isAct ? 1 : 0 }}
                    style={{ color: '#C6A15B', fontSize: '0.9rem' }} aria-hidden="true">→</motion.span>
                </button>
              )
            })}
          </motion.div>

          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            animate={hasEntered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
            <AnimatePresence mode="wait">
              <motion.div key={current.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                <EventCard event={current} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function EventCard({ event }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  return (
    <motion.div
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 8, y: -((e.clientY - r.top) / r.height - 0.5) * 8 })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateY: tilt.x * 0.5, rotateX: tilt.y * 0.5 }}
      transition={{ type: 'spring', stiffness: 180, damping: 28 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="relative overflow-hidden aspect-[16/10] cursor-pointer group"
    >
      <img src={event.img} alt={`${event.title} by Sriram Lightings`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy" />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.88) 0%, transparent 55%)' }} />
      <div className="absolute bottom-0 left-0 right-0 p-7">
        <p className="label mb-1.5" style={{ color: '#C6A15B', fontSize: '0.6rem', letterSpacing: '0.22em' }}>
          {event.sub}
        </p>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem',
          fontWeight: 400, color: '#F7F3EE', lineHeight: 1.1, marginBottom: 10 }}>
          {event.title}
        </h3>
        <p className="body-sm mb-5" style={{ color: 'rgba(247,243,238,0.65)', maxWidth: 420 }}>{event.desc}</p>
        <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-outline" style={{ fontSize: '0.62rem', padding: '9px 20px' }}
          aria-label={`Explore ${event.title}`}>
          Explore Event
        </button>
      </div>
      {/* Corner accent */}
      <div className="absolute top-5 right-5" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M32 0 L32 32 L0 32" stroke="#C6A15B" strokeWidth="0.7" strokeOpacity="0.5" />
        </svg>
      </div>
    </motion.div>
  )
}
