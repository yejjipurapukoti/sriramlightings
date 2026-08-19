import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function WeddingExperience() {
  const sectionRef = useRef(null)
  const { ref: textRef, hasEntered } = useInView({ threshold: 0.2 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 0.95])
  const textY = useTransform(scrollYProgress, [0.1, 0.6], ['30px', '-20px'])
  const petalY1 = useTransform(scrollYProgress, [0, 1], ['-10%', '15%'])
  const petalY2 = useTransform(scrollYProgress, [0, 1], ['10%', '-15%'])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-midnight flex items-center"
      aria-label="Wedding experience section"
    >
      {/* Full bleed image */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ scale: imgScale }} className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=80"
            alt="Elegant wedding setup"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/70 to-midnight/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-midnight/40" />
      </div>

      {/* Floating decorative petals — left */}
      <motion.div
        style={{ y: petalY1 }}
        className="absolute left-4 top-1/4 opacity-20 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <PetalCluster />
      </motion.div>

      {/* Floating decorative petals — right */}
      <motion.div
        style={{ y: petalY2 }}
        className="absolute right-4 bottom-1/4 opacity-15 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <PetalCluster mirror />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 section-padding py-28 md:py-36 max-w-3xl">
        <motion.div
          ref={textRef}
          style={{ y: textY }}
        >
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={hasEntered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="divider-gold" />
            <span className="font-body text-xs tracking-[0.4em] uppercase text-gold/80">
              Our Signature
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="heading-display text-5xl md:text-6xl lg:text-7xl text-cream leading-tight mb-8"
          >
            Your Dream Wedding.
            <br />
            <em className="text-gradient-gold not-italic">Designed Beautifully.</em>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-cream/60 text-lg leading-relaxed mb-10 max-w-lg"
          >
            From the moment your guests arrive to the final dance, every element of your
            wedding is choreographed to perfection. Lush florals, cinematic lighting, and
            impeccable service — this is your story, told beautifully.
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {['Floral Design', 'Stage & Mandap', 'Lighting', 'Photography', 'Catering'].map((tag) => (
              <span
                key={tag}
                className="font-body text-xs tracking-widest uppercase text-gold/70 border border-gold/20 px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Plan Your Wedding
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated SVG path on right edge */}
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 pointer-events-none opacity-20" aria-hidden="true">
        <AnimatedSidePath />
      </div>
    </section>
  )
}

function PetalCluster({ mirror = false }) {
  const petals = [
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 0 },
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 45 },
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 90 },
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 135 },
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 180 },
    { cx: 30, cy: 30, rx: 8, ry: 20, angle: 225 },
  ]
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 60 60"
      fill="none"
      style={{ transform: mirror ? 'scaleX(-1)' : undefined }}
    >
      {petals.map((p) => (
        <ellipse
          key={p.angle}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          fill="#c9a96e"
          opacity="0.6"
          transform={`rotate(${p.angle} ${p.cx} ${p.cy})`}
        />
      ))}
      <circle cx="30" cy="30" r="5" fill="#c9a96e" />
    </svg>
  )
}

function AnimatedSidePath() {
  return (
    <svg viewBox="0 0 60 800" fill="none" className="w-full h-full" preserveAspectRatio="none">
      <motion.path
        d="M30 0 Q50 100 10 200 Q-10 300 30 400 Q70 500 10 600 Q-10 700 30 800"
        stroke="#c9a96e"
        strokeWidth="0.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, ease: 'easeInOut', delay: 0.5 }}
      />
    </svg>
  )
}
