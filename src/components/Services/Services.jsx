import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { services } from '../../data/services'
import { ServiceIcons } from './ServiceIcons'

const ORBIT_R = 155

export default function Services() {
  const [active, setActive] = useState(0)
  const { ref, hasEntered } = useInView({ threshold: 0.08 })
  const current = services[active]

  return (
    <section id="services"
      className="relative section-py overflow-hidden"
      style={{ background: '#F7F3EE' }}
      aria-label="Services section"
    >
      {/* Subtle top border */}
      <div className="gold-rule-full mb-0" aria-hidden="true" />

      <div className="section-px" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-lg">
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>What We Offer</span>
          </div>
          <h2 className="h-section" style={{ color: '#4A1F2A' }}>
            Services Built for{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Perfection.</em>
          </h2>
        </motion.div>

        <div className="flex flex-col xl:flex-row items-center gap-16 xl:gap-24">

          {/* Radial selector — desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={hasEntered ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden xl:block relative flex-shrink-0"
            style={{ width: 390, height: 390 }}
            aria-label="Service selector wheel"
          >
            {/* SVG orbit rings */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 390 390" fill="none" aria-hidden="true">
              <circle cx="195" cy="195" r={ORBIT_R} stroke="#4A1F2A" strokeWidth="0.4" strokeOpacity="0.18" strokeDasharray="4 6" />
              <circle cx="195" cy="195" r="100" stroke="#C6A15B" strokeWidth="0.3" strokeOpacity="0.15" />
              <circle cx="195" cy="195" r="48"  stroke="#4A1F2A" strokeWidth="0.4" strokeOpacity="0.2" />
            </svg>

            {/* Centre */}
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div key={current.id}
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center w-28">
                  <span style={{ color: '#4A1F2A' }}>
                    <ServiceIcons id={current.id} size={28} />
                  </span>
                  <p className="label mt-2" style={{ color: '#B98289', fontSize: '0.58rem',
                    letterSpacing: '0.14em', lineHeight: 1.4 }}>
                    {current.title}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Orbit buttons */}
            {services.map((svc, i) => {
              const rad = (i * (360 / services.length) - 90) * (Math.PI / 180)
              const x = 195 + ORBIT_R * Math.cos(rad)
              const y = 195 + ORBIT_R * Math.sin(rad)
              const isAct = active === i
              return (
                <button key={svc.id}
                  onClick={() => setActive(i)}
                  aria-pressed={isAct}
                  aria-label={svc.title}
                  style={{
                    position: 'absolute', left: x - 20, top: y - 20,
                    width: 40, height: 40, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isAct ? '#4A1F2A' : 'rgba(74,31,42,0.05)',
                    border: `1px solid ${isAct ? '#4A1F2A' : 'rgba(74,31,42,0.2)'}`,
                    color: isAct ? '#F7F3EE' : '#4A1F2A',
                    transition: 'all 0.3s',
                    boxShadow: isAct ? '0 4px 20px rgba(74,31,42,0.25)' : 'none',
                  }}>
                  <ServiceIcons id={svc.id} size={14} />
                </button>
              )
            })}
          </motion.div>

          {/* Mobile grid */}
          <div className="xl:hidden grid grid-cols-4 gap-2.5 w-full max-w-xs mx-auto">
            {services.map((svc, i) => (
              <button key={svc.id} onClick={() => setActive(i)} aria-pressed={active === i}
                className="flex flex-col items-center gap-1.5 p-3 transition-all duration-300"
                style={{
                  background: active === i ? 'rgba(74,31,42,0.08)' : 'transparent',
                  border: `1px solid ${active === i ? 'rgba(74,31,42,0.3)' : 'rgba(74,31,42,0.08)'}`,
                }}>
                <span style={{ color: active === i ? '#4A1F2A' : 'rgba(74,31,42,0.35)' }}>
                  <ServiceIcons id={svc.id} size={16} />
                </span>
                <span className="label text-center leading-tight"
                  style={{ color: active === i ? '#4A1F2A' : 'rgba(74,31,42,0.35)',
                    fontSize: '0.52rem', letterSpacing: '0.1em' }}>
                  {svc.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="flex-1 max-w-md">
            <AnimatePresence mode="wait">
              <motion.div key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '5.5rem',
                  fontWeight: 200, color: 'rgba(74,31,42,0.06)', lineHeight: 1, display: 'block', marginBottom: -16 }}>
                  {String(active + 1).padStart(2, '0')}
                </span>
                <div style={{ color: '#4A1F2A', marginBottom: 14 }}>
                  <ServiceIcons id={current.id} size={32} />
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                  fontWeight: 400, color: '#4A1F2A', lineHeight: 1.2, marginBottom: 14 }}>
                  {current.title}
                </h3>
                <p className="body-lg mb-8" style={{ color: '#5a4a44' }}>{current.desc}</p>

                {/* Nav dots */}
                <div className="flex gap-2 mb-8">
                  {services.map((_, i) => (
                    <button key={i} onClick={() => setActive(i)} aria-label={`Service ${i + 1}`}
                      style={{
                        borderRadius: 999, transition: 'all 0.3s',
                        width: active === i ? 22 : 6, height: 6,
                        background: active === i ? '#4A1F2A' : 'rgba(74,31,42,0.2)',
                      }} />
                  ))}
                </div>

                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline-dark">
                  Enquire About This Service
                  <ArrowRight />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
