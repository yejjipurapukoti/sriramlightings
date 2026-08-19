import { useRef, useEffect, lazy, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const HeroScene = lazy(() => import('../../three/HeroScene'))

export default function Hero() {
  const mx = useRef(0)
  const my = useRef(0)
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  useEffect(() => {
    const onMove = (e) => {
      mx.current = (e.clientX / window.innerWidth - 0.5) * 2
      my.current = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14 } },
  }
  const rise = {
    hidden: { opacity: 0, y: 36 },
    show:   { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="home" ref={ref}
      className="relative w-full h-screen min-h-[680px] flex items-center overflow-hidden"
      style={{ background: '#4A1F2A' }}
      aria-label="Hero section"
    >
      {/* 3D layer */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene mx={mx} my={my} />
        </Suspense>
      </div>

      {/* Vignette overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(74,31,42,0.65) 100%)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-56 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #4A1F2A, transparent)' }} />
      <div className="absolute top-0 left-0 right-0 h-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(74,31,42,0.5), transparent)' }} />

      {/* Content */}
      <motion.div
        style={reduced ? {} : { opacity, y }}
        className="relative z-20 section-px w-full max-w-6xl mx-auto"
      >
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Eyebrow */}
          <motion.div variants={rise} className="flex items-center gap-3 mb-7">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#C6A15B', letterSpacing: '0.3em', fontSize: '0.6rem' }}>
              Luxury Event Specialists · Garividi, Vizianagaram
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1 variants={rise} className="h-hero mb-6 max-w-3xl"
            style={{ color: '#F7F3EE' }}>
            We Turn Your{' '}
            <em style={{ color: '#E8CFC8', fontStyle: 'italic' }}>Beautiful</em>
            <br />Moments Into{' '}
            <span style={{
              background: 'linear-gradient(135deg,#C6A15B,#DFC48A,#C6A15B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Timeless Memories.
            </span>
          </motion.h1>

          {/* Decorative SVG underline */}
          <motion.div variants={rise} className="mb-8" aria-hidden="true">
            <svg width="220" height="14" viewBox="0 0 220 14" fill="none">
              <motion.path
                d="M0 7 Q55 1 110 7 Q165 13 220 7"
                stroke="#C6A15B" strokeWidth="0.8" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.8, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>

          {/* Subtext */}
          <motion.p variants={rise} className="body-lg max-w-lg mb-10"
            style={{ color: 'rgba(247,243,238,0.65)' }}>
            From intimate celebrations to extraordinary weddings, we design every moment
            with creativity, emotion, and unforgettable detail.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={rise} className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
              style={{ background: '#F7F3EE', color: '#4A1F2A', border: 'none' }}
              onMouseEnter={e => e.currentTarget.style.background = '#EDE5DC'}
              onMouseLeave={e => e.currentTarget.style.background = '#F7F3EE'}
            >
              Start Planning Your Event
              <ArrowRight color="#4A1F2A" />
            </button>
            <button
              onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline"
            >
              Explore Our Celebrations
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        aria-label="Scroll down"
      >
        <span className="label" style={{ color: 'rgba(247,243,238,0.4)', letterSpacing: '0.25em', fontSize: '0.55rem' }}>Scroll</span>
        <svg width="18" height="30" viewBox="0 0 18 30" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="16" height="28" rx="8" stroke="rgba(247,243,238,0.3)" strokeWidth="1" />
          <motion.rect x="7.5" y="5" width="3" height="5" rx="1.5" fill="#C6A15B"
            animate={{ y: [5, 14, 5] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
        </svg>
      </motion.div>

      {/* Vertical label right edge */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col items-center gap-4"
        aria-hidden="true">
        <span className="writing-vertical label"
          style={{ color: 'rgba(247,243,238,0.3)', fontSize: '0.55rem', letterSpacing: '0.25em' }}>
          Weddings · Birthdays · Corporate
        </span>
        <span className="w-px h-16" style={{ background: 'rgba(198,161,91,0.3)' }} />
      </div>
    </section>
  )
}

function ArrowRight({ color = '#F7F3EE' }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
