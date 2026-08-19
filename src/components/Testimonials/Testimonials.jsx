import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const { ref, hasEntered } = useInView({ threshold: 0.2 })

  useEffect(() => {
    if (!auto || !hasEntered) return
    const t = setInterval(() => setActive(v => (v + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [auto, hasEntered])

  const cur = testimonials[active]

  return (
    <section id="testimonials"
      className="relative section-py overflow-hidden"
      style={{ background: '#E8CFC8' }}
      aria-label="Testimonials section"
    >
      {/* Large bg quote */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]" aria-hidden="true">
        <BigQuote />
      </div>

      <div className="section-px" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 26 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#4A1F2A', letterSpacing: '0.28em', fontSize: '0.6rem', opacity: 0.6 }}>Voices of Joy</span>
            <span className="gold-rule" />
          </div>
          <h2 className="h-section" style={{ color: '#4A1F2A' }}>
            What Our Clients{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Say.</em>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={cur.id}
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-center">
              {/* Small quote mark */}
              <div className="flex justify-center mb-7" aria-hidden="true">
                <SmallQuote />
              </div>

              {/* Quote */}
              <blockquote
                style={{ fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)',
                  fontWeight: 300, fontStyle: 'italic',
                  color: '#4A1F2A', lineHeight: 1.65,
                  marginBottom: 36 }}>
                "{cur.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <img src={cur.avatar} alt={cur.name}
                    className="w-14 h-14 rounded-full object-cover"
                    style={{ border: '2px solid rgba(198,161,91,0.4)' }} />
                  <div className="absolute inset-0 rounded-full"
                    style={{ border: '1px solid rgba(198,161,91,0.2)', transform: 'scale(1.15)' }} aria-hidden="true" />
                </div>
                <div>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem',
                    fontWeight: 500, color: '#4A1F2A' }}>{cur.name}</p>
                  <p className="label mt-0.5" style={{ color: '#B98289', fontSize: '0.58rem', letterSpacing: '0.18em' }}>
                    {cur.event} · {cur.location}
                  </p>
                </div>
                <div className="flex gap-1" aria-label={`${cur.rating} out of 5 stars`}>
                  {Array.from({ length: cur.rating }).map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#C6A15B" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-5 mt-12"
            onMouseEnter={() => setAuto(false)} onMouseLeave={() => setAuto(true)}>
            <button onClick={() => setActive(v => (v - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous" className="w-9 h-9 flex items-center justify-center transition-all"
              style={{ border: '1px solid rgba(74,31,42,0.2)', borderRadius: 2 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A1F2A" strokeWidth="1.5"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setActive(i); setAuto(false) }}
                  aria-label={`Testimonial ${i + 1}`} aria-current={active === i}
                  style={{ borderRadius: 999, transition: 'all 0.3s',
                    width: active === i ? 22 : 6, height: 6,
                    background: active === i ? '#4A1F2A' : 'rgba(74,31,42,0.25)' }} />
              ))}
            </div>
            <button onClick={() => setActive(v => (v + 1) % testimonials.length)}
              aria-label="Next" className="w-9 h-9 flex items-center justify-center transition-all"
              style={{ border: '1px solid rgba(74,31,42,0.2)', borderRadius: 2 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A1F2A" strokeWidth="1.5"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BigQuote() {
  return (
    <svg width="320" height="220" viewBox="0 0 320 220" fill="none">
      <path d="M30 160Q10 120 50 80Q70 55 100 65Q125 75 115 110Q105 135 80 135Q95 150 110 175L80 190Q50 168 30 160Z" fill="#4A1F2A"/>
      <path d="M180 160Q160 120 200 80Q220 55 250 65Q275 75 265 110Q255 135 230 135Q245 150 260 175L230 190Q200 168 180 160Z" fill="#4A1F2A"/>
    </svg>
  )
}

function SmallQuote() {
  return (
    <svg width="36" height="28" viewBox="0 0 36 28" fill="none">
      <path d="M3 20Q1 16 5 11Q7 8 10 9Q12.5 10 12 13Q11.5 16 9 16Q10.5 18 12 21L9 23Q6 21 3 20Z" fill="#B98289" opacity="0.7"/>
      <path d="M20 20Q18 16 22 11Q24 8 27 9Q29.5 10 29 13Q28.5 16 26 16Q27.5 18 29 21L26 23Q23 21 20 20Z" fill="#B98289" opacity="0.7"/>
    </svg>
  )
}
