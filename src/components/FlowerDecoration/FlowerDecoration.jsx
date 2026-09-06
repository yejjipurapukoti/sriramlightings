import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { FLOWER_IMAGES, WEBP } from '../../data/images'

const CATEGORIES = [
  {
    id: 'fresh',
    title: 'Fresh Flower Decoration',
    subtitle: "Nature's Finest Blooms",
    desc: 'Lush arrangements of fresh roses, marigolds, jasmine, orchids and seasonal blooms. From bridal bouquets to grand stage backdrops — every petal placed with artistic precision.',
    features: ['Bridal Bouquets', 'Stage Backdrops', 'Mandap Florals', 'Centrepieces', 'Entrance Arches', 'Car Decoration'],
    img: FLOWER_IMAGES.fresh,
    color: '#B98289',
  },
  {
    id: 'cloth',
    title: 'Cloth & Fabric Draping',
    subtitle: 'Luxurious Textile Art',
    desc: 'Elegant fabric draping using premium silks, satins, organza and chiffon. We transform bare venues into richly textured, cinematic spaces through the art of cloth decoration.',
    features: ['Ceiling Draping', 'Stage Backdrop', 'Pillar Wrapping', 'Entrance Canopy', 'Table Linen', 'Chair Covers'],
    img: FLOWER_IMAGES.cloth,
    color: '#C6A15B',
  },
  {
    id: 'artificial',
    title: 'Artificial Flower Décor',
    subtitle: 'Everlasting Elegance',
    desc: 'Premium quality artificial flower arrangements that look breathtakingly real. Perfect for long events, outdoor venues and permanent installations. Zero wilting, infinite beauty.',
    features: ['Foam Flowers', 'Silk Arrangements', 'Wall Art', 'Hanging Décor', 'Photo Walls', 'Reusable Sets'],
    img: FLOWER_IMAGES.artificial,
    color: '#A8B5A2',
  },
  {
    id: 'thematic',
    title: 'Thematic Floral Sets',
    subtitle: 'Story-Driven Designs',
    desc: 'Complete themed decoration packages — Royal Garden, Temple Style, Vintage Romance, Modern Minimal, Traditional South Indian — curated from florals and cloth together.',
    features: ['Royal Garden', 'Temple Theme', 'Vintage Romance', 'Traditional', 'Modern Minimal', 'Custom Theme'],
    img: FLOWER_IMAGES.thematic,
    color: '#B98289',
  },
]

// Strip: use 6 different webp images for the bottom row
const STRIP = [WEBP[4], WEBP[6], WEBP[11], WEBP[12], WEBP[7], WEBP[5]]

/* ── Fast image ──────────────────────────────────────────────────────────── */
function FastImg({ src, alt, eager = false, className = '' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!loaded && (
        <div style={{ position: 'absolute', inset: 0, background: '#c8b8b0', zIndex: 1 }}
          aria-hidden="true" />
      )}
      <img src={src} alt={alt}
        loading={eager ? 'eager' : 'lazy'} decoding="async"
        onLoad={() => setLoaded(true)}
        className={className}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center top',
          display: 'block',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      />
    </div>
  )
}

export default function FlowerDecoration() {
  const [active, setActive]    = useState(0)
  const sectionRef             = useRef(null)
  const { ref: headRef,    hasEntered: headIn }    = useInView({ threshold: 0.15 })
  const { ref: contentRef, hasEntered: contentIn } = useInView({ threshold: 0.08 })

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const floralY1 = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const floralY2 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  const current = CATEGORIES[active]

  return (
    <section id="flower-decoration" ref={sectionRef}
      className="relative overflow-hidden section-py"
      style={{ background: '#F7F3EE', position: 'relative' }}
      aria-label="Flower and cloth decoration"
    >
      {/* Floating background florals */}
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
        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 26 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>
              Flora &amp; Fabric
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="h-section" style={{ color: '#4A1F2A', maxWidth: 500 }}>
              Flower &amp; Cloth{' '}
              <em style={{ color: '#B98289', fontStyle: 'italic' }}>Decoration</em>
            </h2>
            <p className="body-lg max-w-sm" style={{ color: '#5a4a44' }}>
              From fragrant fresh blooms to luxurious fabric draping — we turn every
              venue into a living, breathing work of art.
            </p>
          </div>
        </motion.div>

        {/* Animated botanical strip */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={headIn ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
          className="mb-14"
          aria-hidden="true"
        >
          <BotanicalStrip />
        </motion.div>

        {/* Tabs + content */}
        <div ref={contentRef}>
          {/* Tab buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={contentIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}
            className="flex flex-wrap gap-2 mb-10"
            role="tablist" aria-label="Decoration categories"
          >
            {CATEGORIES.map((cat, i) => (
              <button key={cat.id} role="tab" aria-selected={active === i}
                onClick={() => setActive(i)}
                className="label transition-all duration-250"
                style={{
                  fontSize: '0.6rem', letterSpacing: '0.14em',
                  padding: '7px 16px', cursor: 'pointer',
                  background: active === i ? '#4A1F2A' : 'transparent',
                  color:      active === i ? '#F7F3EE' : '#4A1F2A',
                  border:     `1px solid ${active === i ? '#4A1F2A' : 'rgba(74,31,42,0.18)'}`,
                  transition: 'all 0.25s',
                }}>
                {cat.title.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </motion.div>

          {/* Content panel */}
          <AnimatePresence mode="wait">
            <motion.div key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Real photo */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <motion.div className="w-full h-full"
                  initial={{ scale: 1.04 }} animate={{ scale: 1 }}
                  transition={{ duration: 0.7 }}>
                  <FastImg src={current.img.src} alt={current.img.alt} eager />
                </motion.div>

                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(74,31,42,0.28), transparent 60%)' }} />

                {/* Floral corner decorations */}
                <div className="absolute top-3 left-3 opacity-55" aria-hidden="true">
                  <CornerFloral color={current.color} />
                </div>
                <div className="absolute bottom-3 right-3 opacity-55"
                  style={{ transform: 'rotate(180deg)' }} aria-hidden="true">
                  <CornerFloral color={current.color} />
                </div>

                {/* Subtitle badge */}
                <div className="absolute bottom-4 left-4 px-4 py-2"
                  style={{ background: 'rgba(74,31,42,0.82)', backdropFilter: 'blur(6px)' }}>
                  <p className="label"
                    style={{ color: '#C6A15B', fontSize: '0.56rem', letterSpacing: '0.16em' }}>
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
                  fontSize: 'clamp(1.6rem, 2.6vw, 2.3rem)',
                  fontWeight: 300, color: '#4A1F2A', lineHeight: 1.2,
                }}>
                  {current.title}
                </h3>

                <p className="body-lg" style={{ color: '#5a4a44' }}>{current.desc}</p>

                {/* Features grid */}
                <div className="grid grid-cols-2 gap-2">
                  {current.features.map((feat, i) => (
                    <motion.div key={feat}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.055 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: current.color }} aria-hidden="true" />
                      <span className="body-sm" style={{ color: '#5a4a44', fontSize: '0.74rem' }}>
                        {feat}
                      </span>
                    </motion.div>
                  ))}
                </div>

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

        {/* ── Photo strip — 6 real webp images ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={contentIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 md:grid-cols-6 gap-2"
          aria-label="Decoration gallery preview"
        >
          {STRIP.map((p, i) => (
            <motion.div key={i}
              className="relative overflow-hidden group"
              style={{ aspectRatio: '1/1' }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.25 }}
            >
              <FastImg src={p.src} alt={p.alt}
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                              transition-opacity duration-280"
                style={{ background: 'rgba(74,31,42,0.32)' }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── SVG components ──────────────────────────────────────────────────────── */
function BotanicalStrip() {
  return (
    <svg width="100%" height="54" viewBox="0 0 1000 54" fill="none" preserveAspectRatio="none">
      <motion.path
        d="M0 27 Q200 9 400 27 Q600 45 800 27 Q900 18 1000 27"
        stroke="#C6A15B" strokeWidth="0.8" fill="none" strokeOpacity="0.4"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
      {[100,220,340,500,620,740,880].map((x, i) => {
        const y = 27 + Math.sin(x / 90) * 9
        return (
          <g key={x}>
            <motion.ellipse cx={x} cy={y - 10} rx="5" ry="12"
              fill="#A8B5A2" opacity="0.22"
              transform={`rotate(${i % 2 === 0 ? -28 : 28} ${x} ${y - 10})`}
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4 }} />
            <motion.circle cx={x} cy={y} r="2.5" fill="#B98289" opacity="0.4"
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 + 0.08, duration: 0.3, type: 'spring' }} />
          </g>
        )
      })}
    </svg>
  )
}

function LargeFloralSVG({ mirror = false }) {
  return (
    <svg width="260" height="260" viewBox="0 0 260 260" fill="none"
      style={{ transform: mirror ? 'scaleX(-1)' : undefined }}>
      {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
        <ellipse key={a} cx="130" cy="130" rx="9" ry="72"
          fill="#4A1F2A" opacity="0.4" transform={`rotate(${a} 130 130)`} />
      ))}
      <circle cx="130" cy="130" r="16" fill="#4A1F2A" opacity="0.55" />
    </svg>
  )
}

function AnimatedFlowerIcon({ color = '#B98289' }) {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      {[0,45,90,135,180,225,270,315].map((a, i) => (
        <motion.ellipse key={a} cx="24" cy="24" rx="3.5" ry="12"
          fill={color} opacity="0.5"
          transform={`rotate(${a} 24 24)`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ delay: i * 0.055, duration: 0.38, type: 'spring' }} />
      ))}
      <motion.circle cx="24" cy="24" r="5.5" fill={color}
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 0.48, duration: 0.3, type: 'spring' }} />
    </svg>
  )
}

function CornerFloral({ color = '#B98289' }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      {[0,60,120,180,240,300].map(a => (
        <ellipse key={a} cx="18" cy="18" rx="2.8" ry="9"
          fill={color} opacity="0.6" transform={`rotate(${a} 18 18)`} />
      ))}
      <circle cx="18" cy="18" r="3.5" fill={color} opacity="0.8" />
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
