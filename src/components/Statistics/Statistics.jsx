import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const STATS = [
  { value: 500,   suffix: '+', label: 'Events Organised',  note: 'From intimate to grand' },
  { value: 8,     suffix: '+', label: 'Years of Excellence', note: 'Crafting since 2016' },
  { value: 50,    suffix: '+', label: 'Creative Partners',  note: 'Curated vendors & artists' },
  { value: 10000, suffix: '+', label: 'Happy Guests',       note: 'Smiles at every event' },
]

function useCountUp(target, duration = 1800, start = false, reduced = false) {
  const [count, setCount] = useState(0)
  const raf = useRef(null)
  useEffect(() => {
    if (!start) return
    if (reduced) { setCount(target); return }
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(e * target))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [start, target, duration, reduced])
  return count
}

function StatItem({ stat, visible, reduced }) {
  const n = useCountUp(stat.value, 1800, visible, reduced)
  return (
    <motion.div initial={{ opacity: 0, y: 22 }} animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="text-center group py-8">
      <p style={{ fontFamily: 'Cormorant Garamond, serif',
        fontSize: 'clamp(2.4rem, 4vw, 3.5rem)', fontWeight: 300,
        color: '#F7F3EE', lineHeight: 1 }}>
        {n.toLocaleString()}{stat.suffix}
      </p>
      <p className="label mt-2 mb-1" style={{ color: '#C6A15B', fontSize: '0.62rem', letterSpacing: '0.2em' }}>
        {stat.label}
      </p>
      <p className="body-sm" style={{ color: 'rgba(247,243,238,0.4)', fontSize: '0.72rem' }}>
        {stat.note}
      </p>
    </motion.div>
  )
}

export default function Statistics() {
  const { ref, hasEntered } = useInView({ threshold: 0.3 })
  const reduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden" style={{ background: '#4A1F2A' }}
      aria-label="Company statistics">
      <div className="gold-rule-full" aria-hidden="true" />
      <div className="section-px py-16" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ borderLeft: '1px solid transparent' }}>
          {STATS.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 18 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              style={{ borderRight: i < STATS.length - 1 ? '1px solid rgba(198,161,91,0.12)' : 'none' }}>
              <StatItem stat={s} visible={hasEntered} reduced={reduced} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="gold-rule-full" aria-hidden="true" />
    </section>
  )
}
