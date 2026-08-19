import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const CATEGORIES = [
  {
    id: 'fresh-flowers',
    title: 'Fresh Flower Decoration',
    subtitle: 'Nature\'s Finest Blooms',
    desc: 'Lush arrangements of fresh roses, marigolds, jasmine, orchids and seasonal blooms. From bridal bouquets to grand stage backdrops — every petal placed with artistic precision.',
    features: ['Bridal Bouquets', 'Stage Backdrops', 'Mandap Florals', 'Centrepieces', 'Floral Arches', 'Car Decoration'],
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80',
    color: '#B98289',
  },
  {
    id: 'cloth-decoration',
    title: 'Cloth & Fabric Draping',
    subtitle: 'Luxurious Textile Art',
    desc: 'Elegant fabric draping using premium silks, satins, organza and chiffon. We transform bare venues into richly textured, cinematic spaces through the art of cloth decoration.',
    features: ['Ceiling Draping', 'Stage Backdrop', 'Pillar Wrapping', 'Entrance Canopy', 'Table Linen', 'Chair Covers'],
    img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80',
    color: '#C6A15B',
  },
  {
    id: 'artificial-flowers',
    title: 'Artificial Flower Décor',
    subtitle: 'Everlasting Elegance',
    desc: 'Premium quality artificial flower arrangements that look breathtakingly real. Perfect for long events, outdoor venues and permanent installations. Zero wilting, infinite beauty.',
    features: ['Foam Flowers', 'Silk Arrangements', 'Wall Art', 'Hanging Décor', 'Photo Walls', 'Reusable Sets'],
    img: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900&q=80',
    color: '#A8B5A2',
  },
  {
    id: 'thematic',
    title: 'Thematic Floral Sets',
    subtitle: 'Story-Driven Designs',
    desc: 'Complete themed decoration packages — Royal Garden, Tropical Paradise, Vintage Romance, Modern Minimal, Traditional South Indian — curated from florals and cloth together.',
    features: ['Royal Garden', 'Tropical Theme', 'Vintage Romance', 'Traditional', 'Modern Minimal', 'Custom Theme'],
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80',
    color: '#B98289',
  },
]

export default function FlowerDecoration() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.15 })
  const { ref: contentRef, hasEntered: contentIn } = useInView({ threshold: 0.08 })

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const floralY1 = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const floralY2 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  const current = CATEGORIES[active]

  return (
    <section
      id="flower-decoration"
      ref={sectionRef}
      className="relative overflow-hidden section-py"
      style={{ background: '#F7F3EE' }}
      aria-label="Flower and cloth decoration section"
    >
      {/* Floating floral SVGs */}
      <motion.div style={{ y: floralY1 }}
        className="absolute -left-12 top-1/4 pointer-events-none opacity-[0.06]"
        aria-hidden="true">
        <LargeFloralSVG />
      </motion.div>
      <motion.div style={{ y: floralY2 }}
        className="absolute -right-12 bottom-1/4 pointer-events-none opacity-[0.06]"
        aria-hidden="true">
        <LargeFloralSVG mirror />
      </motion.div>

      <div className="section-px relative z-10">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.3em', fontSize: '0.6rem' }}>
              Flora & Fabric
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="h-section" style={{ color: '#4A1F2A', maxWidth: 500 }}>
              Flower & Cloth{' '}
              <em style={{ color: '#B98289', fontStyle: 'italic' }}>Decoration</em>
            </h2>
            <p className="body-lg max-w-sm" style={{ color: '#5a4a44' }}>
              From fragrant fresh blooms to luxurious fabric draping — we turn every venue
              into a living, breathing work of art.
            </p>
          </div>
        </motion.div>

        {/* Animated botanical SVG strip */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={headIn ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
          className="mb-14"
          aria-hidden="true"
        >
          <BotanicalStrip />
        </motion.div>

        {/* Tab selector */}
        <div ref={contentRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contentIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap gap-2 mb-10"
            role="tablist"
            aria-label="Decoration categories"
          >
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className="label transition-all duration-300"
                style={{
                  fontSize: '0.6rem', letterSpacing: '0.16em',
                  padding: '8px 18px',
                  background: active === i ? '#4A1F2A' : 'transparent',
                  color: active === i ? '#F7F3EE' : '#4A1F2A',
                  border: `1px solid ${active === i ? '#4A1F2A' : 'rgba(74,31,42,0.2)'}`,
                  transition: 'all 0.3s',
                }}
              >
                {cat.title.split(' ')[0]} {cat.title.split(' ')[1]}
              </button>
            ))}
          </motion.div>

          {/* Main content panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <motion.img
                  src={current.img}
                  alt={current.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(74,31,42,0.3), transparent 60%)' }} />

                {/* Floating floral corner decorations */}
                <div className="absolute top-4 left-4 opacity-60" aria-hidden="true">
                  <CornerFloral color={current.color} />
                </div>
                <div className="absolute bottom-4 right-4 opacity-60"
                  style={{ transform: 'rotate(180deg)' }} aria-hidden="true">
                  <CornerFloral color={current.color} />
                </div>

                {/* Category badge */}
                <div className="absolute bottom-5 left-5 px-4 py-2"
                  style={{ background: 'rgba(74,31,42,0.8)', backdropFilter: 'blur(8px)' }}>
                  <p className="label" style={{ color: '#C6A15B', fontSize: '0.58rem', letterSpacing: '0.18em' }}>
                    {current.subtitle}
                  </p>
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col gap-6">
                {/* Animated flower icon */}
                <div aria-hidden="true">
                  <AnimatedFlowerIcon color={current.color} />
                </div>

                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)',
                  fontWeight: 300, color: '#4A1F2A', lineHeight: 1.2,
                }}>
                  {current.title}
                </h3>

                <p className="body-lg" style={{ color: '#5a4a44' }}>{current.desc}</p>

                {/* Features grid */}
                <div className="grid grid-cols-2 gap-2">
                  {current.features.map((feat, i) => (
                    <motion.div
                      key={feat}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: current.color }} aria-hidden="true" />
                      <span className="body-sm" style={{ color: '#5a4a44', fontSize: '0.76rem' }}>
                        {feat}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline-dark self-start"
                >
                  Book This Service
                  <ArrowRight />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom gallery strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={contentIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 md:grid-cols-6 gap-2"
          aria-label="Decoration gallery preview"
        >
          {[
            'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=70',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=70',
            'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400&q=70',
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=70',
            'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=400&q=70',
            'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=70',
          ].map((src, i) => (
            <motion.div
              key={i}
              className="relative overflow-hidden group"
              style={{ aspectRatio: '1/1' }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
            >
              <img src={src} alt={`Decoration work ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(74,31,42,0.4)' }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── SVG Components ──────────────────────────────────────────────────────── */

function BotanicalStrip() {
  return (
    <svg width="100%" height="60" viewBox="0 0 1000 60" fill="none" preserveAspectRatio="none">
      {/* Main stem */}
      <motion.path
        d="M0 30 Q200 10 400 30 Q600 50 800 30 Q900 20 1000 30"
        stroke="#C6A15B" strokeWidth="0.8" fill="none" strokeOpacity="0.4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      {/* Leaves along stem */}
      {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((x, i) => {
        const y = 30 + Math.sin(x / 100) * 10
        return (
          <g key={x}>
            <motion.ellipse cx={x} cy={y - 12} rx="6" ry="14"
              fill="#A8B5A2" opacity="0.25"
              transform={`rotate(${i % 2 === 0 ? -30 : 30} ${x} ${y - 12})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.25 }}
              transition={{ delay: i * 0.12, duration: 0.4 }}
            />
            <motion.ellipse cx={x} cy={y + 12} rx="5" ry="12"
              fill="#A8B5A2" opacity="0.2"
              transform={`rotate(${i % 2 === 0 ? 30 : -30} ${x} ${y + 12})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.2 }}
              transition={{ delay: i * 0.12 + 0.05, duration: 0.4 }}
            />
            {/* Small flower bud */}
            <motion.circle cx={x} cy={y} r="3"
              fill="#B98289" opacity="0.4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.12 + 0.1, duration: 0.3, type: 'spring' }}
            />
          </g>
        )
      })}
    </svg>
  )
}

function LargeFloralSVG({ mirror = false }) {
  return (
    <svg width="280" height="280" viewBox="0 0 280 280" fill="none"
      style={{ transform: mirror ? 'scaleX(-1)' : undefined }}>
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => (
        <ellipse key={a} cx="140" cy="140" rx="10" ry="80"
          fill="#4A1F2A" opacity="0.4"
          transform={`rotate(${a} 140 140)`} />
      ))}
      <circle cx="140" cy="140" r="18" fill="#4A1F2A" opacity="0.6" />
      <circle cx="140" cy="140" r="8" fill="#C6A15B" opacity="0.4" />
    </svg>
  )
}

function AnimatedFlowerIcon({ color = '#B98289' }) {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <motion.ellipse key={a}
          cx="26" cy="26" rx="4" ry="13"
          fill={color} opacity="0.5"
          transform={`rotate(${a} 26 26)`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ delay: i * 0.06, duration: 0.4, type: 'spring' }}
        />
      ))}
      <motion.circle cx="26" cy="26" r="6"
        fill={color}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.3, type: 'spring' }}
      />
    </svg>
  )
}

function CornerFloral({ color = '#B98289' }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      {[0, 60, 120, 180, 240, 300].map(a => (
        <ellipse key={a} cx="20" cy="20" rx="3" ry="10"
          fill={color} opacity="0.6"
          transform={`rotate(${a} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4" fill={color} opacity="0.8" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
