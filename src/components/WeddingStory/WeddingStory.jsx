import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { STORY_IMAGES } from '../../data/images'

const SCENES = [
  {
    num: '01', title: 'The First Dream',
    body: 'It begins with a feeling — a vision of flowers, candlelight, and a moment so perfect it feels unreal. We listen to every detail of your dream.',
  },
  {
    num: '02', title: 'The Perfect Design',
    body: 'Our creative team crafts a bespoke event concept — stage, floral palettes, lighting moods and fabric choices designed exclusively around your personality.',
  },
  {
    num: '03', title: 'The Celebration',
    body: 'On your day, every detail falls perfectly into place. The flowers bloom, the lights shimmer, the stage becomes a world built entirely for you.',
  },
  {
    num: '04', title: 'The Forever Memory',
    body: 'Long after the last dance, the memories remain — photographs, laughter, tears of joy. This is what we exist to create.',
  },
]

/* ── Fast image component ────────────────────────────────────────────────── */
function FastImg({ src, alt, style = {} }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
      {!loaded && (
        <div style={{ position: 'absolute', inset: 0, background: '#2a0f18', zIndex: 1 }}
          aria-hidden="true" />
      )}
      <img src={src} alt={alt}
        loading="lazy" decoding="async"
        onLoad={() => setLoaded(true)}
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

export default function WeddingStory() {
  const sectionRef = useRef(null)
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.2 })

  return (
    <section ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#4A1F2A', position: 'relative' }}
      aria-label="Wedding story section"
    >
      {/* Background dots */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 50 }, (_, i) => (
            <circle key={i}
              cx={(i % 10) * 11 + 5} cy={Math.floor(i / 10) * 22 + 8}
              r="0.3" fill="#F7F3EE" />
          ))}
        </svg>
      </div>

      <div className="gold-rule-full" aria-hidden="true" />

      <div className="section-px section-py">

        {/* Header */}
        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 26 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#C6A15B', letterSpacing: '0.28em', fontSize: '0.6rem' }}>
              Our Promise
            </span>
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

        {/* Scenes */}
        <div className="flex flex-col gap-20 lg:gap-28 max-w-5xl mx-auto">
          {SCENES.map((scene, i) => (
            <SceneCard
              key={scene.num}
              scene={scene}
              index={i}
              img={STORY_IMAGES[i] || STORY_IMAGES[0]}
            />
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85 }}
          className="text-center mt-20"
        >
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline"
          >
            Begin Your Love Story
          </button>
        </motion.div>
      </div>

      <div className="gold-rule-full" aria-hidden="true" />
    </section>
  )
}

function SceneCard({ scene, index, img }) {
  const ref = useRef(null)
  const isEven = index % 2 === 0
  const { ref: inRef, hasEntered } = useInView({ threshold: 0.2 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 0.96])
  const textY    = useTransform(scrollYProgress, [0, 1], ['14px', '-14px'])

  return (
    <div ref={ref}
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -26 : 26 }}
        animate={hasEntered ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden ${!isEven ? 'lg:order-2' : ''}`}
        style={{ aspectRatio: '4/3' }}
      >
        <motion.div style={{ scale: imgScale }} className="w-full h-full">
          <FastImg src={img.src} alt={img.alt} />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(74,31,42,0.28), transparent 60%)' }} />

        {/* Scene number watermark */}
        <span className="absolute top-4 left-5 select-none pointer-events-none"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '4rem', fontWeight: 200,
            color: 'rgba(247,243,238,0.1)', lineHeight: 1,
          }}
          aria-hidden="true"
        >
          {scene.num}
        </span>
      </motion.div>

      {/* Text */}
      <motion.div ref={inRef} style={{ y: textY }}
        className={`flex flex-col gap-5 ${!isEven ? 'lg:order-1' : ''}`}
      >
        <motion.span
          initial={{ opacity: 0, width: 0 }}
          animate={hasEntered ? { opacity: 1, width: 40 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ height: 1, background: '#C6A15B', display: 'block' }}
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.14 }}
          className="label"
          style={{ color: '#C6A15B', fontSize: '0.58rem', letterSpacing: '0.24em' }}
        >
          Scene {scene.num}
        </motion.p>

        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.2 }}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(1.8rem, 2.8vw, 2.7rem)',
            fontWeight: 300, color: '#F7F3EE', lineHeight: 1.2,
          }}
        >
          {scene.title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="body-lg"
          style={{ color: 'rgba(247,243,238,0.58)', maxWidth: 380 }}
        >
          {scene.body}
        </motion.p>

        {/* Small floral accent */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={hasEntered ? { opacity: 0.4 } : {}}
          transition={{ delay: 0.45 }}
          aria-hidden="true"
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            {[0,45,90,135,180,225,270,315].map(a => (
              <ellipse key={a} cx="22" cy="22" rx="3" ry="10"
                fill="#E8CFC8" opacity="0.5" transform={`rotate(${a} 22 22)`} />
            ))}
            <circle cx="22" cy="22" r="3.5" fill="#C6A15B" opacity="0.65" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  )
}
