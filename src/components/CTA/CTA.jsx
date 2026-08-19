import { useRef, lazy, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function CTA() {
  const { ref: inRef, hasEntered } = useInView({ threshold: 0.2 })
  const secRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: secRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const rise = (d = 0) => ({
    hidden: { opacity: 0, y: 24 },
    show:   { opacity: 1, y: 0, transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] } },
  })

  return (
    <section ref={secRef}
      className="relative overflow-hidden section-py"
      style={{ background: '#4A1F2A' }}
      aria-label="Call to action section"
    >
      {/* Floating particles BG */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08]" aria-hidden="true">
        <FloatingParticlesBg />
      </div>

      {/* Radial glow centre */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(198,161,91,0.08), transparent)' }}
        aria-hidden="true" />

      {/* Animated SVG border */}
      <div className="absolute inset-4 md:inset-8 pointer-events-none" aria-hidden="true">
        <motion.svg className="w-full h-full" viewBox="0 0 100 100"
          preserveAspectRatio="none" fill="none">
          <motion.rect x="0.5" y="0.5" width="99" height="99"
            stroke="#C6A15B" strokeWidth="0.3" strokeOpacity="0.35"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: 'easeInOut' }} />
        </motion.svg>
      </div>

      <div className="section-px relative z-10">
        <div ref={inRef} className="text-center max-w-2xl mx-auto">
          <motion.div variants={rise(0)} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
            className="flex items-center justify-center gap-3 mb-8">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#C6A15B', letterSpacing: '0.28em', fontSize: '0.6rem' }}>Ready to Begin?</span>
            <span className="gold-rule" />
          </motion.div>

          <motion.h2 variants={rise(0.1)} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
            className="h-section mb-6" style={{ color: '#F7F3EE' }}>
            Your Celebration Starts
            <br />
            <em style={{ color: '#E8CFC8' }}>With A Single Idea.</em>
          </motion.h2>

          <motion.p variants={rise(0.2)} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
            className="body-lg mb-12" style={{ color: 'rgba(247,243,238,0.55)' }}>
            Tell us your dream. Together, we'll turn it into an unforgettable experience
            that lives forever in the hearts of everyone who attends.
          </motion.p>

          <motion.div variants={rise(0.3)} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.68rem',
                fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                padding: '14px 32px',
                background: '#F7F3EE', color: '#4A1F2A',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#EDE5DC'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#F7F3EE'; e.currentTarget.style.transform = 'none' }}>
              Begin Your Story
              <ArrowRight color="#4A1F2A" />
            </button>
            <a href="tel:+919347587455" className="btn-outline"
              aria-label="Call Sriram Lightings">
              <PhoneIcon />
              +91 93475 87455
            </a>
          </motion.div>

          {/* Gold floral */}
          <motion.div variants={rise(0.45)} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
            className="mt-14 flex justify-center opacity-25" aria-hidden="true">
            <GoldFloral />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function GoldFloral() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
      {[0,40,80,120,160,200,240,280,320].map(a => (
        <ellipse key={a} cx="44" cy="44" rx="5" ry="20"
          fill="#C6A15B" opacity="0.5" transform={`rotate(${a} 44 44)`} />
      ))}
      <circle cx="44" cy="44" r="7" fill="#C6A15B" opacity="0.8" />
      <circle cx="44" cy="44" r="3" fill="#4A1F2A" />
    </svg>
  )
}

function FloatingParticlesBg() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="w-full h-full">
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i}
          cx={(i % 8) * 52 + 12} cy={Math.floor(i / 8) * 68 + 16}
          r="1.2" fill="#F7F3EE" opacity="0.6" />
      ))}
    </svg>
  )
}

function ArrowRight({ color = '#F7F3EE' }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}
