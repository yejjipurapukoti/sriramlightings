import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { EVENT_IMAGES } from '../../data/images'

const EVENTS = [
  {
    id: 'weddings',
    title: 'Weddings',
    sub: 'Romantic · Floral · Cinematic',
    desc: 'From intimate garden ceremonies to grand receptions, we craft every detail of your wedding into a timeless story — stage, lighting, florals and more.',
    img: EVENT_IMAGES.weddings,
    tag: 'Most Popular',
  },
  {
    id: 'stage',
    title: 'Stage Design',
    sub: 'LED · Architectural · Grand',
    desc: 'Magnificent stage designs — LED panels, temple-inspired structures, floral backdrops. Every stage we build becomes the centrepiece of your celebration.',
    img: EVENT_IMAGES.stage,
    tag: 'Our Specialty',
  },
  {
    id: 'floral',
    title: 'Floral Décor',
    sub: 'Fresh Blooms · Arch · Vibrant',
    desc: 'Breathtaking floral setups — entrance arches, flower walls, mandap garlands and botanical backdrops that transform every venue into a garden of beauty.',
    img: EVENT_IMAGES.floral,
    tag: '',
  },
  {
    id: 'mandap',
    title: 'Mandap & Canopy',
    sub: 'Traditional · Golden · Sacred',
    desc: 'Royal mandap structures with ornate canopies, flower garlands and traditional motifs — a sacred space designed to honour every ritual with grandeur.',
    img: EVENT_IMAGES.mandap,
    tag: '',
  },
  {
    id: 'reception',
    title: 'Receptions',
    sub: 'Elegant · Illuminated · Festive',
    desc: 'Grand reception setups with premium lighting, fabric draping and floral installations that create a warm, luxurious atmosphere for your guests.',
    img: EVENT_IMAGES.reception,
    tag: '',
  },
  {
    id: 'engagement',
    title: 'Engagements',
    sub: 'Intimate · Elegant · Memorable',
    desc: 'Beautiful engagement ceremony setups — from simple and intimate to grand and elaborate, tailored to perfectly match your personal style.',
    img: EVENT_IMAGES.engagement,
    tag: '',
  },
  {
    id: 'birthday',
    title: 'Birthdays',
    sub: 'Joyful · Premium · Colourful',
    desc: 'From first birthdays to milestone celebrations, we design premium birthday experiences with themed stages, balloon arches and beautiful décor.',
    img: EVENT_IMAGES.birthday,
    tag: '',
  },
  {
    id: 'traditional',
    title: 'Traditional Events',
    sub: 'Cultural · Sacred · Authentic',
    desc: 'Authentic traditional setups for poojas, naming ceremonies, housewarming events and all sacred occasions with cultural integrity and beauty.',
    img: EVENT_IMAGES.traditional,
    tag: '',
  },
]

export default function EventShowcase() {
  const [active, setActive] = useState(0)
  const { ref, hasEntered } = useInView({ threshold: 0.08 })
  const current = EVENTS[active]

  return (
    <section id="events"
      className="relative section-py overflow-hidden"
      style={{ background: '#EDE5DC', position: 'relative' }}
      aria-label="Events showcase"
    >
      <div className="section-px" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>
              What We Create
            </span>
          </div>
          <h2 className="h-section" style={{ color: '#4A1F2A', maxWidth: 480 }}>
            Every Event,{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Extraordinary.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-start">

          {/* Category list */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            animate={hasEntered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            role="tablist" aria-label="Event categories"
          >
            {EVENTS.map((ev, i) => {
              const isAct = active === i
              return (
                <button key={ev.id} role="tab" aria-selected={isAct}
                  onClick={() => setActive(i)}
                  className="w-full flex items-center gap-4 py-3.5 text-left group"
                  style={{
                    borderBottom: `1px solid ${isAct
                      ? 'rgba(198,161,91,0.45)'
                      : 'rgba(74,31,42,0.08)'}`,
                    cursor: 'pointer', transition: 'border-color 0.3s',
                  }}
                >
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '0.72rem', fontWeight: 300, width: 22, flexShrink: 0,
                    color: isAct ? '#C6A15B' : 'rgba(74,31,42,0.3)',
                    transition: 'color 0.3s',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.05rem', fontWeight: isAct ? 500 : 400,
                      color: isAct ? '#4A1F2A' : 'rgba(74,31,42,0.5)',
                      transition: 'all 0.3s', lineHeight: 1.3,
                    }}>
                      {ev.title}
                    </p>
                    {isAct && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="label mt-0.5"
                        style={{ color: '#B98289', fontSize: '0.56rem', letterSpacing: '0.16em' }}
                      >
                        {ev.sub}
                      </motion.p>
                    )}
                  </div>

                  {ev.tag && (
                    <span className="hidden sm:block label flex-shrink-0" style={{
                      color: '#C6A15B', fontSize: '0.52rem',
                      border: '1px solid rgba(198,161,91,0.3)',
                      padding: '2px 7px', letterSpacing: '0.12em',
                    }}>
                      {ev.tag}
                    </span>
                  )}

                  <motion.span
                    animate={{ x: isAct ? 0 : -5, opacity: isAct ? 1 : 0 }}
                    style={{ color: '#C6A15B', fontSize: '0.85rem', flexShrink: 0 }}
                    aria-hidden="true"
                  >→</motion.span>
                </button>
              )
            })}
          </motion.div>

          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            animate={hasEntered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={current.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <EventCard event={current} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Event Card ──────────────────────────────────────────────────────────── */
function EventCard({ event }) {
  const [loaded, setLoaded] = useState(false)
  const [tilt,   setTilt]   = useState({ x: 0, y: 0 })

  return (
    <motion.div
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x:  ((e.clientX - r.left) / r.width  - 0.5) * 7,
          y: -((e.clientY - r.top)  / r.height - 0.5) * 7,
        })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateY: tilt.x * 0.4, rotateX: tilt.y * 0.4 }}
      transition={{ type: 'spring', stiffness: 160, damping: 24 }}
      className="relative overflow-hidden group"
      style={{
        aspectRatio: '16/10',
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
    >
      {/* Shimmer */}
      {!loaded && (
        <div className="absolute inset-0 z-10"
          style={{ background: '#c8b8b0' }} aria-hidden="true" />
      )}

      {/* Photo */}
      <img
        src={event.img.src}
        alt={event.img.alt}
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className="transition-transform duration-700 group-hover:scale-105"
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center top',
          display: 'block',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease, transform 0.7s ease',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.92) 0%, transparent 50%)' }} />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="label mb-1" style={{ color: '#C6A15B', fontSize: '0.58rem', letterSpacing: '0.2em' }}>
          {event.sub}
        </p>
        <h3 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)',
          fontWeight: 400, color: '#F7F3EE', lineHeight: 1.15, marginBottom: 8,
        }}>
          {event.title}
        </h3>
        <p className="body-sm mb-5"
          style={{ color: 'rgba(247,243,238,0.65)', maxWidth: 400, fontSize: '0.78rem' }}>
          {event.desc}
        </p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-outline"
          style={{ fontSize: '0.6rem', padding: '8px 18px' }}
        >
          Book This Style
        </button>
      </div>

      {/* Corner accent */}
      <div className="absolute top-4 right-4" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M24 0 L24 24 L0 24"
            stroke="#C6A15B" strokeWidth="0.8" strokeOpacity="0.55" />
        </svg>
      </div>
    </motion.div>
  )
}
