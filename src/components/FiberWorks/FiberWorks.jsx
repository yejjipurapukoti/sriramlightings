import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const ITEMS = [
  {
    id: 'arches',
    number: '01',
    title: 'Wedding Arches',
    subtitle: 'Grand Entry Structures',
    desc: 'Towering fiber glass arches with embedded LED lights — crafted to create a magical gateway for weddings and receptions. Every arch is custom built to your exact dimensions and design vision.',
    tags: ['LED Embedded', 'Custom Sizes', 'Weather Proof', 'Indoor / Outdoor'],
    icon: <ArchIcon />,
    illustration: <ArchIllustration />,
  },
  {
    id: 'idols',
    number: '02',
    title: 'Fiber Idols & Sculptures',
    subtitle: 'Handcrafted Masterpieces',
    desc: 'Intricately hand-sculpted fiber glass idols — Ganesha, Lakshmi, peacocks, swans and custom characters — with internal LED glow for a divine, luminous presence at every celebration.',
    tags: ['Hand Sculpted', 'Internal LED Glow', 'All Deities', 'Custom Characters'],
    icon: <IdolIcon />,
    illustration: <IdolIllustration />,
  },
  {
    id: 'panels',
    number: '03',
    title: 'Decorative Panels',
    subtitle: 'Stage & Backdrop Art',
    desc: 'Large back-lit fiber panels with intricate patterns — florals, mandalas, geometric motifs — used as stunning stage backdrops, photo booth walls and venue feature walls.',
    tags: ['Back Lit', 'Custom Patterns', 'Stage Use', 'Photo Walls'],
    icon: <PanelIcon />,
    illustration: <PanelIllustration />,
  },
  {
    id: 'optic',
    number: '04',
    title: 'Fiber Optic Lighting',
    subtitle: 'Star Ceiling & Floor Effects',
    desc: 'Thousands of fine fiber optic strands creating a breathtaking star-ceiling or glowing floor. Perfect for wedding halls, mandaps and reception venues across Vizianagaram and Vizag.',
    tags: ['Star Ceiling', 'Colour Changing', 'Floor Effects', 'Hall Installations'],
    icon: <OpticIcon />,
    illustration: <OpticIllustration />,
  },
  {
    id: 'pillars',
    number: '05',
    title: 'Illuminated Pillars',
    subtitle: 'Venue Boundary & Entrance',
    desc: 'Elegant tall fiber pillars with colour-changing LED cores, used to line venue entrances, mandap boundaries and stage edges — creating a royal, premium atmosphere.',
    tags: ['Colour Change', 'Tall Formats', 'Reusable', 'Stage Edges'],
    icon: <PillarIcon />,
    illustration: <PillarIllustration />,
  },
  {
    id: 'custom',
    number: '06',
    title: 'Custom Creations',
    subtitle: 'Bespoke to Your Vision',
    desc: 'Logo structures, name boards, themed characters, cars, thrones and any shape you can imagine. Our Garividi workshop manufactures fully custom fiber glass objects for any event.',
    tags: ['Fully Custom', 'Logo & Name', 'Any Shape', 'Workshop Made'],
    icon: <CustomIcon />,
    illustration: <CustomIllustration />,
  },
]

export default function FiberWorks() {
  const [active, setActive] = useState(null)
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.15 })
  const { ref: gridRef, hasEntered: gridIn } = useInView({ threshold: 0.05 })

  return (
    <section
      id="fiber-works"
      className="relative overflow-hidden"
      style={{ background: '#4A1F2A' }}
      aria-label="Fiber works section"
    >
      {/* Subtle dot grid bg */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]" aria-hidden="true">
        <DotGrid />
      </div>

      {/* Top gold rule */}
      <div className="gold-rule-full" aria-hidden="true" />

      {/* ── HEADER ──────────────────────────────────────────────────── */}
      <div className="section-px pt-24 pb-16 relative z-10">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#C6A15B', letterSpacing: '0.32em', fontSize: '0.6rem' }}>
              Our Specialty · Made in Garividi
            </span>
          </div>

          {/* Heading + desc side by side on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
              fontWeight: 300, color: '#F7F3EE', lineHeight: 1.08,
              letterSpacing: '-0.01em',
            }}>
              Fiber Works &amp;
              <br />
              <em style={{ color: '#E8CFC8', fontStyle: 'italic' }}>
                Illuminated Creations
              </em>
            </h2>

            <div className="flex flex-col gap-5">
              <p className="body-lg" style={{ color: 'rgba(247,243,238,0.6)', lineHeight: 1.8 }}>
                Sriram Lightings designs and manufactures premium fiber glass works entirely
                from our workshop in <strong style={{ color: '#C6A15B' }}>Garividi, Vizianagaram</strong>.
                From glowing idols to grand wedding arches — every piece is handcrafted with precision
                and lit to perfection.
              </p>
              <div className="flex items-center gap-6">
                {[['500+', 'Fiber Pieces Made'], ['8+', 'Years Crafting'], ['100%', 'Custom Built']].map(([v, l]) => (
                  <div key={l}>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem',
                      fontWeight: 300, color: '#C6A15B', lineHeight: 1 }}>{v}</p>
                    <p className="label mt-1" style={{ color: 'rgba(247,243,238,0.4)',
                      fontSize: '0.55rem', letterSpacing: '0.16em' }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated fiber strand divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headIn ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-14"
          aria-hidden="true"
        >
          <FiberStrandDivider />
        </motion.div>
      </div>

      {/* ── ITEMS GRID ──────────────────────────────────────────────── */}
      <div className="section-px pb-24 relative z-10" ref={gridRef}>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 36 }}
              animate={gridIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <FiberCard
                item={item}
                isActive={active === item.id}
                onToggle={() => setActive(active === item.id ? null : item.id)}
              />
            </motion.div>
          ))}
        </div>

        {/* ── CTA ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={gridIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-20 flex flex-col items-center gap-6 text-center"
        >
          {/* Gold floral */}
          <div aria-hidden="true" className="opacity-30">
            <GoldFloral />
          </div>

          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 300, fontStyle: 'italic', color: '#E8CFC8', maxWidth: 480 }}>
            "Every fiber creation we make carries the soul of a craftsman and the glow of a celebration."
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.68rem',
                fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                padding: '14px 32px', background: '#C6A15B', color: '#4A1F2A',
                border: 'none', cursor: 'pointer', display: 'inline-flex',
                alignItems: 'center', gap: 8, transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#DFC48A'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#C6A15B'; e.currentTarget.style.transform = 'none' }}
            >
              Order Custom Fiber Work
              <ArrowIcon color="#4A1F2A" />
            </button>
            <a href="tel:+919347587455"
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.68rem',
                fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                padding: '14px 32px', background: 'transparent', color: '#F7F3EE',
                border: '1px solid rgba(247,243,238,0.3)', display: 'inline-flex',
                alignItems: 'center', gap: 8, textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#F7F3EE'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(247,243,238,0.3)'}
            >
              <PhoneIcon />
              +91 93475 87455
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom gold rule */}
      <div className="gold-rule-full" aria-hidden="true" />
    </section>
  )
}

/* ── Fiber Card ──────────────────────────────────────────────────────────── */
function FiberCard({ item, isActive, onToggle }) {
  return (
    <motion.div
      onClick={onToggle}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28 }}
      className="flex flex-col cursor-pointer group"
      style={{
        background: isActive ? 'rgba(198,161,91,0.1)' : 'rgba(247,243,238,0.04)',
        border: `1px solid ${isActive ? 'rgba(198,161,91,0.45)' : 'rgba(247,243,238,0.1)'}`,
        transition: 'border-color 0.3s, background 0.3s',
      }}
      role="button"
      aria-expanded={isActive}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onToggle()}
    >
      {/* Illustration area */}
      <div className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: 200,
          background: isActive
            ? 'rgba(198,161,91,0.08)'
            : 'rgba(247,243,238,0.03)',
          borderBottom: '1px solid rgba(247,243,238,0.07)',
          transition: 'background 0.3s',
        }}>

        {/* Number watermark */}
        <span style={{
          position: 'absolute', top: 16, left: 20,
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '4.5rem', fontWeight: 200,
          color: 'rgba(198,161,91,0.1)', lineHeight: 1,
          pointerEvents: 'none', userSelect: 'none',
        }} aria-hidden="true">{item.number}</span>

        {/* SVG Illustration */}
        <div className="relative z-10 p-8">
          {item.illustration}
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ background: 'radial-gradient(circle at 50% 50%, rgba(198,161,91,0.08), transparent 70%)' }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-6">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="label mb-1.5" style={{ color: '#C6A15B', fontSize: '0.58rem', letterSpacing: '0.2em' }}>
              {item.subtitle}
            </p>
            <h3 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.25rem, 2vw, 1.55rem)',
              fontWeight: 400, color: '#F7F3EE', lineHeight: 1.2,
            }}>
              {item.title}
            </h3>
          </div>
          <motion.div
            animate={{ rotate: isActive ? 45 : 0, color: isActive ? '#C6A15B' : 'rgba(247,243,238,0.3)' }}
            transition={{ duration: 0.3 }}
            style={{ flexShrink: 0, marginTop: 4 }}
            aria-hidden="true"
          >
            <PlusIcon />
          </motion.div>
        </div>

        {/* Description — expands on click */}
        <AnimatePresence>
          {isActive && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="body-sm"
              style={{ color: 'rgba(247,243,238,0.6)', fontSize: '0.78rem', lineHeight: 1.75, overflow: 'hidden' }}
            >
              {item.desc}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2"
          style={{ borderTop: '1px solid rgba(247,243,238,0.07)' }}>
          {item.tags.map(tag => (
            <span key={tag} className="label"
              style={{
                fontSize: '0.53rem', letterSpacing: '0.12em',
                padding: '3px 9px', color: 'rgba(198,161,91,0.8)',
                border: '1px solid rgba(198,161,91,0.2)',
                background: 'rgba(198,161,91,0.05)',
              }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   SVG ILLUSTRATIONS — one per fiber work type
══════════════════════════════════════════════════════════════════════════ */

function ArchIllustration() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Arch structure */}
      <path d="M20 130 L20 60 Q20 10 80 10 Q140 10 140 60 L140 130"
        stroke="#C6A15B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Inner arch */}
      <path d="M34 130 L34 65 Q34 26 80 26 Q126 26 126 65 L126 130"
        stroke="rgba(198,161,91,0.4)" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* LED dots along arch */}
      {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180].map((deg, i) => {
        const rad = (deg - 90) * Math.PI / 180
        const r = 60
        const cx = 80 + r * Math.cos(rad)
        const cy = 70 + r * Math.sin(rad)
        if (cy > 130) return null
        return (
          <motion.circle key={deg} cx={cx} cy={cy} r="2.5" fill="#C6A15B"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, delay: i * 0.12, repeat: Infinity }} />
        )
      })}
      {/* Floral top center */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
        <ellipse key={a} cx="80" cy="10" rx="2.5" ry="7"
          fill="#E8CFC8" opacity="0.5"
          transform={`rotate(${a} 80 10)`} />
      ))}
      <circle cx="80" cy="10" r="3.5" fill="#C6A15B" />
      {/* Ground line */}
      <line x1="10" y1="130" x2="150" y2="130" stroke="rgba(198,161,91,0.3)" strokeWidth="1" />
    </svg>
  )
}

function IdolIllustration() {
  return (
    <svg width="140" height="150" viewBox="0 0 140 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Pedestal */}
      <rect x="40" y="120" width="60" height="20" rx="2" fill="rgba(198,161,91,0.2)" stroke="#C6A15B" strokeWidth="1" />
      <rect x="50" y="110" width="40" height="14" rx="1" fill="rgba(198,161,91,0.15)" stroke="rgba(198,161,91,0.5)" strokeWidth="0.8" />
      {/* Body */}
      <ellipse cx="70" cy="85" rx="22" ry="28" fill="rgba(198,161,91,0.1)" stroke="#C6A15B" strokeWidth="1.5" />
      {/* Head */}
      <circle cx="70" cy="50" r="16" fill="rgba(198,161,91,0.1)" stroke="#C6A15B" strokeWidth="1.5" />
      {/* Crown / mukut */}
      <path d="M54 42 L58 30 L64 38 L70 26 L76 38 L82 30 L86 42"
        stroke="#C6A15B" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      {/* Halo */}
      <circle cx="70" cy="50" r="22" stroke="rgba(198,161,91,0.3)" strokeWidth="0.8" strokeDasharray="3 4" />
      {/* Glow dots */}
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
        const rad = a * Math.PI / 180
        return (
          <motion.circle key={a} cx={70 + 22 * Math.cos(rad)} cy={50 + 22 * Math.sin(rad)}
            r="1.8" fill="#C6A15B"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }} />
        )
      })}
      {/* Internal glow */}
      <ellipse cx="70" cy="80" rx="14" ry="18" fill="rgba(198,161,91,0.06)" />
      {/* Base glow */}
      <ellipse cx="70" cy="138" rx="35" ry="4" fill="rgba(198,161,91,0.15)" />
    </svg>
  )
}

function PanelIllustration() {
  return (
    <svg width="160" height="130" viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Panel frame */}
      <rect x="15" y="10" width="130" height="100" rx="2"
        stroke="#C6A15B" strokeWidth="1.5" fill="rgba(198,161,91,0.04)" />
      {/* Inner frame */}
      <rect x="22" y="17" width="116" height="86" rx="1"
        stroke="rgba(198,161,91,0.3)" strokeWidth="0.8" fill="none" />
      {/* Mandala center */}
      <circle cx="80" cy="60" r="28" stroke="rgba(198,161,91,0.4)" strokeWidth="0.8" fill="none" />
      <circle cx="80" cy="60" r="18" stroke="rgba(198,161,91,0.5)" strokeWidth="0.8" fill="none" />
      <circle cx="80" cy="60" r="8"  stroke="#C6A15B" strokeWidth="1" fill="rgba(198,161,91,0.1)" />
      {/* Mandala petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
        <ellipse key={a} cx="80" cy="60" rx="3" ry="10"
          fill="rgba(198,161,91,0.25)"
          transform={`rotate(${a} 80 60)`} />
      ))}
      {/* Corner ornaments */}
      {[[22, 17], [136, 17], [22, 103], [136, 103]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#C6A15B" opacity="0.6" />
      ))}
      {/* Back-light glow */}
      <motion.rect x="15" y="10" width="130" height="100" rx="2"
        fill="rgba(198,161,91,0)"
        animate={{ fill: ['rgba(198,161,91,0)', 'rgba(198,161,91,0.06)', 'rgba(198,161,91,0)'] }}
        transition={{ duration: 3, repeat: Infinity }} />
      {/* LED strip bottom */}
      {[30, 46, 62, 78, 94, 110, 126].map((x, i) => (
        <motion.circle key={x} cx={x} cy="105" r="2" fill="#C6A15B"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, delay: i * 0.15, repeat: Infinity }} />
      ))}
    </svg>
  )
}

function OpticIllustration() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ceiling bar */}
      <rect x="10" y="8" width="140" height="6" rx="2" fill="rgba(198,161,91,0.3)" />
      {/* Fiber strands */}
      {[20, 35, 50, 65, 80, 95, 110, 125, 140].map((x, i) => {
        const endX = x + (i % 3 - 1) * 12
        const endY = 115 + (i % 2) * 12
        return (
          <g key={x}>
            <motion.line x1={x} y1="14" x2={endX} y2={endY}
              stroke="#C6A15B" strokeWidth="0.7" strokeOpacity="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: i * 0.1 }} />
            <motion.circle cx={endX} cy={endY} r="3" fill="#C6A15B"
              animate={{ opacity: [0.4, 1, 0.4], r: [2.5, 4, 2.5] }}
              transition={{ duration: 1.5 + i * 0.2, repeat: Infinity }} />
          </g>
        )
      })}
      {/* Floor reflection */}
      <ellipse cx="80" cy="132" rx="70" ry="5" fill="rgba(198,161,91,0.08)" />
      {/* Star dots */}
      {[[40, 50], [90, 40], [120, 70], [30, 80], [110, 90], [60, 95]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="1.5" fill="#E8CFC8"
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }} />
      ))}
      <text x="80" y="128" textAnchor="middle"
        style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '7px',
          fill: 'rgba(198,161,91,0.5)', letterSpacing: '0.18em' }}>
        FIBER OPTIC SYSTEM
      </text>
    </svg>
  )
}

function PillarIllustration() {
  return (
    <svg width="140" height="150" viewBox="0 0 140 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left pillar */}
      <rect x="18" y="20" width="28" height="115" rx="3"
        stroke="#C6A15B" strokeWidth="1.5" fill="rgba(198,161,91,0.06)" />
      <rect x="22" y="20" width="20" height="115" rx="2"
        fill="rgba(198,161,91,0.04)" />
      {/* Right pillar */}
      <rect x="94" y="20" width="28" height="115" rx="3"
        stroke="#C6A15B" strokeWidth="1.5" fill="rgba(198,161,91,0.06)" />
      <rect x="98" y="20" width="20" height="115" rx="2"
        fill="rgba(198,161,91,0.04)" />
      {/* Capital tops */}
      <rect x="13" y="12" width="38" height="10" rx="1" fill="rgba(198,161,91,0.3)" />
      <rect x="89" y="12" width="38" height="10" rx="1" fill="rgba(198,161,91,0.3)" />
      {/* Base */}
      <rect x="13" y="133" width="38" height="8" rx="1" fill="rgba(198,161,91,0.3)" />
      <rect x="89" y="133" width="38" height="8" rx="1" fill="rgba(198,161,91,0.3)" />
      {/* LED strips inside pillars */}
      {[35, 55, 75, 95, 115].map((y, i) => (
        <g key={y}>
          <motion.circle cx="32" cy={y} r="2.5" fill="#C6A15B"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }} />
          <motion.circle cx="108" cy={y} r="2.5" fill="#C6A15B"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, delay: i * 0.2 + 0.1, repeat: Infinity }} />
        </g>
      ))}
      {/* Center path between pillars */}
      <line x1="46" y1="75" x2="94" y2="75"
        stroke="rgba(198,161,91,0.2)" strokeWidth="0.8" strokeDasharray="4 4" />
      {/* Glow base */}
      <ellipse cx="32" cy="141" rx="20" ry="4" fill="rgba(198,161,91,0.15)" />
      <ellipse cx="108" cy="141" rx="20" ry="4" fill="rgba(198,161,91,0.15)" />
    </svg>
  )
}

function CustomIllustration() {
  return (
    <svg width="160" height="140" viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Grid of dots — workshop blueprint feel */}
      {[0,1,2,3,4].map(row => [0,1,2,3,4,5,6].map(col => (
        <circle key={`${row}-${col}`}
          cx={18 + col * 22} cy={18 + row * 22}
          r="1" fill="rgba(198,161,91,0.2)" />
      )))}
      {/* Star shape center — custom creation */}
      <motion.path
        d="M80 30 L88 54 L114 54 L93 69 L101 93 L80 78 L59 93 L67 69 L46 54 L72 54 Z"
        stroke="#C6A15B" strokeWidth="1.5" fill="rgba(198,161,91,0.08)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      {/* Inner star */}
      <motion.path
        d="M80 44 L84 56 L97 56 L87 63 L91 75 L80 68 L69 75 L73 63 L63 56 L76 56 Z"
        stroke="rgba(198,161,91,0.5)" strokeWidth="0.8" fill="rgba(198,161,91,0.05)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
      />
      {/* Center circle */}
      <motion.circle cx="80" cy="62" r="6" fill="#C6A15B"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring' }} />
      {/* Corner bracket marks — blueprint style */}
      {[[15, 15], [145, 15], [15, 125], [145, 125]].map(([x, y], i) => {
        const dx = i % 2 === 0 ? 8 : -8
        const dy = i < 2 ? 8 : -8
        return (
          <path key={i}
            d={`M${x} ${y + dy} L${x} ${y} L${x + dx} ${y}`}
            stroke="rgba(198,161,91,0.4)" strokeWidth="1.5"
            fill="none" strokeLinecap="round" />
        )
      })}
      {/* Label */}
      <text x="80" y="116" textAnchor="middle"
        style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '7px',
          fill: 'rgba(198,161,91,0.5)', letterSpacing: '0.2em' }}>
        CUSTOM DESIGN
      </text>
    </svg>
  )
}

/* ── Supporting SVGs ─────────────────────────────────────────────────────── */

function FiberStrandDivider() {
  return (
    <svg width="100%" height="50" viewBox="0 0 1000 50" fill="none" preserveAspectRatio="none">
      <motion.path
        d="M0 25 Q125 5 250 25 Q375 45 500 25 Q625 5 750 25 Q875 45 1000 25"
        stroke="rgba(198,161,91,0.25)" strokeWidth="1" fill="none"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      {[100, 250, 400, 500, 600, 750, 900].map((x, i) => (
        <motion.circle key={x} cx={x} cy={25 + Math.sin(x / 80) * 12}
          r="2.5" fill="#C6A15B"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ delay: i * 0.18 + 0.5, duration: 0.3 }} />
      ))}
    </svg>
  )
}

function DotGrid() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 200 }, (_, i) => (
        <circle key={i}
          cx={(i % 20) * 22 + 10} cy={Math.floor(i / 20) * 22 + 10}
          r="0.8" fill="#F7F3EE" opacity="0.6" />
      ))}
    </svg>
  )
}

function GoldFloral() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => (
        <ellipse key={a} cx="32" cy="32" rx="4" ry="18"
          fill="#C6A15B" opacity="0.45"
          transform={`rotate(${a} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="6" fill="#C6A15B" opacity="0.8" />
      <circle cx="32" cy="32" r="2.5" fill="#4A1F2A" />
    </svg>
  )
}

function ArrowIcon({ color = '#F7F3EE' }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

// Small icons for card header (not used for images)
function ArchIcon() { return null }
function IdolIcon() { return null }
function PanelIcon() { return null }
function OpticIcon() { return null }
function PillarIcon() { return null }
function CustomIcon() { return null }
