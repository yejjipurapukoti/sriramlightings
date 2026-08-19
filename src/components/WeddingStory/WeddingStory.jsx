import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const SCENES = [
  {
    num: '01', title: 'The First Dream',
    body: 'It begins with a feeling — a vision of flowers, candlelight, and a moment so perfect it feels unreal. We listen to every detail of your dream.',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80',
    alt: 'Wedding flowers and soft light',
  },
  {
    num: '02', title: 'The Perfect Design',
    body: 'Our creative team transforms your vision into a living canvas — mood boards, floral palettes, stage concepts, and lighting designs crafted exclusively for you.',
    img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=80',
    alt: 'Elegant wedding stage design',
  },
  {
    num: '03', title: 'The Celebration',
    body: 'On your day, every detail falls perfectly into place. The lighting shimmers, the flowers bloom, and the atmosphere feels like a world built entirely for you.',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=900&q=80',
    alt: 'Grand wedding celebration',
  },
  {
    num: '04', title: 'The Forever Memory',
    body: 'Long after the last dance, the memories remain — photographs, laughter, tears of joy. This is what we exist to create: moments that live forever.',
    img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80',
    alt: 'Wedding couple forever memory',
  },
]

export default function WeddingStory() {
  const sectionRef = useRef(null)
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.2 })

  return (
    <section ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#4A1F2A' }}
      aria-label="Wedding storytelling section"
    >
      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" aria-hidden="true">
        <BgDots />
      </div>

      {/* Top gold rule */}
      <div className="gold-rule-full" aria-hidden="true" />

      <div className="section-px section-py">
        {/* Header */}
        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 26 }} animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#C6A15B', letterSpacing: '0.28em', fontSize: '0.6rem' }}>Our Promise</span>
            <span className="gold-rule" />
          </div>
          <h2 className="h-section mb-5" style={{ color: '#F7F3EE' }}>
            A Wedding Is More Than A Day.
            <br />
            <em style={{ color: '#E8CFC8' }}>It's A Memory Forever.</em>
          </h2>
          <p className="body-lg" style={{ color: 'rgba(247,243,238,0.55)' }}>
            Scroll through the journey we create — from the first dream to the forever memory.
          </p>
        </motion.div>

        {/* Story scenes */}
        <div className="flex flex-col gap-28 lg:gap-36 max-w-5xl mx-auto">
          {SCENES.map((scene, i) => (
            <SceneCard key={scene.num} scene={scene} index={i} />
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="text-center mt-24">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline">
            Begin Your Love Story
          </button>
        </motion.div>
      </div>

      {/* Bottom gold rule */}
      <div className="gold-rule-full" aria-hidden="true" />
    </section>
  )
}

function SceneCard({ scene, index }) {
  const ref = useRef(null)
  const isEven = index % 2 === 0

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 0.96])
  const textY    = useTransform(scrollYProgress, [0, 1], ['18px', '-18px'])

  const { ref: inRef, hasEntered } = useInView({ threshold: 0.2 })

  return (
    <div ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${!isEven ? 'lg:direction-rtl' : ''}`}>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -28 : 28 }}
        animate={hasEntered ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden ${!isEven ? 'lg:order-2' : ''}`}
        style={{ aspectRatio: '4/3' }}
      >
        <motion.div style={{ scale: imgScale }} className="w-full h-full">
          <img src={scene.img} alt={scene.alt}
            className="w-full h-full object-cover" loading="lazy" />
        </motion.div>
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(74,31,42,0.3), transparent)' }} />
        {/* Scene number overlay */}
        <div className="absolute top-5 left-5">
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '5rem',
            fontWeight: 200, color: 'rgba(198,161,91,0.18)', lineHeight: 1 }}>
            {scene.num}
          </span>
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        ref={inRef}
        style={{ y: textY }}
        className={`flex flex-col gap-5 ${!isEven ? 'lg:order-1' : ''}`}
      >
        <motion.span
          initial={{ opacity: 0, width: 0 }} animate={hasEntered ? { opacity: 1, width: 40 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ height: 1, background: '#C6A15B', display: 'block' }}
          aria-hidden="true" />

        <motion.p
          initial={{ opacity: 0, y: 14 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="label" style={{ color: '#C6A15B', fontSize: '0.6rem', letterSpacing: '0.25em' }}>
          Scene {scene.num}
        </motion.p>

        <motion.h3
          initial={{ opacity: 0, y: 18 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.22 }}
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
            fontWeight: 300, color: '#F7F3EE', lineHeight: 1.2 }}>
          {scene.title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 14 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="body-lg" style={{ color: 'rgba(247,243,238,0.58)', maxWidth: 380 }}>
          {scene.body}
        </motion.p>

        {/* Floral accent */}
        <motion.div
          initial={{ opacity: 0 }} animate={hasEntered ? { opacity: 0.4 } : {}}
          transition={{ delay: 0.5 }} aria-hidden="true">
          <SceneFloral />
        </motion.div>
      </motion.div>
    </div>
  )
}

function SceneFloral() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
        <ellipse key={a} cx="24" cy="24" rx="3.5" ry="11"
          fill="#E8CFC8" opacity="0.5" transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="4" fill="#C6A15B" opacity="0.6" />
    </svg>
  )
}

function BgDots() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
      {Array.from({ length: 50 }, (_, i) => (
        <circle key={i} cx={(i % 10) * 11 + 5} cy={Math.floor(i / 10) * 22 + 8}
          r="0.3" fill="#F7F3EE" />
      ))}
    </svg>
  )
}
