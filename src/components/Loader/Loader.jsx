import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const lineRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 2800)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#F7F3EE' }}
      aria-label="Loading"
      role="status"
      aria-live="polite"
    >
      {/* Floral SVG ornament */}
      <div className="mb-8 opacity-60" aria-hidden="true">
        <LoaderFloral />
      </div>

      {/* Animated gold line */}
      <div className="mb-8" aria-hidden="true">
        <svg width="180" height="20" viewBox="0 0 180 20" fill="none">
          <motion.path
            d="M0 10 Q45 2 90 10 Q135 18 180 10"
            stroke="#C6A15B"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="90" cy="10" r="2.5"
            fill="#C6A15B"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          />
        </svg>
      </div>

      {/* Brand */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.7rem', color: '#4A1F2A', fontWeight: 300, letterSpacing: '0.06em' }}
      >
        Sriram Lightings
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="label mt-2"
        style={{ color: '#B98289', letterSpacing: '0.3em' }}
      >
        Creating Beautiful Moments…
      </motion.p>

      {/* Bottom thin line progress */}
      <motion.div
        className="absolute bottom-0 left-0 h-px"
        style={{ background: '#C6A15B' }}
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 2.6, ease: 'linear' }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

function LoaderFloral() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <motion.ellipse
          key={a}
          cx="36" cy="36" rx="5" ry="16"
          fill="#E8CFC8"
          transform={`rotate(${a} 36 36)`}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ delay: i * 0.07, duration: 0.5 }}
        />
      ))}
      <motion.circle
        cx="36" cy="36" r="6"
        fill="#C6A15B"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5, type: 'spring' }}
      />
    </svg>
  )
}
