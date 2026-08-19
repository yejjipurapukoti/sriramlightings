import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function About() {
  const sectionRef = useRef(null)
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.2 })
  const { ref: contentRef, hasEntered: contentIn } = useInView({ threshold: 0.1 })

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imgY   = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const svgY   = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  const rise = (delay = 0) => ({
    hidden: { opacity: 0, y: 28 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } },
  })

  return (
    <section id="about" ref={sectionRef}
      className="relative section-py overflow-hidden"
      style={{ background: '#F7F3EE' }}
      aria-label="About section"
    >
      {/* Background SVG ornament */}
      <motion.div style={{ y: svgY }}
        className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none opacity-[0.04]"
        aria-hidden="true">
        <WheelOrnament />
      </motion.div>

      <div className="section-px relative z-10">
        {/* Label */}
        <motion.div ref={headRef}
          initial="hidden" animate={headIn ? 'show' : 'hidden'}
          variants={rise(0)}
          className="flex items-center gap-3 mb-8">
          <span className="gold-rule" />
          <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>
            Our Story
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial="hidden" animate={headIn ? 'show' : 'hidden'}
          variants={rise(0.08)}
          className="h-section max-w-xl mb-16"
          style={{ color: '#4A1F2A' }}>
          Every Celebration
          <br />
          Has a{' '}
          <em style={{ color: '#B98289', fontStyle: 'italic' }}>Story.</em>
        </motion.h2>

        {/* Two-column */}
        <div ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={contentIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            <motion.div style={{ y: imgY }} className="relative overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80"
                alt="Elegant event by Sriram Lightings"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Blush overlay */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.55), transparent 50%)' }} />
            </motion.div>

            {/* Floating stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={contentIn ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:-right-8 p-6"
              style={{ background: '#4A1F2A', minWidth: 148 }}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem',
                fontWeight: 300, color: '#C6A15B', lineHeight: 1 }}>500+</p>
              <p className="label mt-1" style={{ color: 'rgba(247,243,238,0.6)', fontSize: '0.58rem', letterSpacing: '0.2em' }}>
                Events Created
              </p>
            </motion.div>

            {/* Gold vertical accent */}
            <div className="absolute -left-3 top-1/4 bottom-1/4 w-px"
              style={{ background: 'linear-gradient(to bottom, transparent, #C6A15B, transparent)' }}
              aria-hidden="true" />

            {/* Floral SVG corner */}
            <div className="absolute -top-5 -left-5 opacity-50" aria-hidden="true">
              <SmallFloral />
            </div>
          </motion.div>

          {/* Right — text */}
          <div className="flex flex-col gap-6">
            {[
              { delay: 0, el: (
                <p className="h-sub" style={{ color: '#4A1F2A' }}>
                  "We don't just organise events — we craft living memories that last a lifetime."
                </p>
              )},
              { delay: 0.1, el: (
                <p className="body-lg" style={{ color: '#5a4a44' }}>
                  Sriram Lightings was born from a simple belief: every celebration deserves to be
                  extraordinary. Based in <strong style={{ color: '#4A1F2A' }}>Garividi, Vizianagaram</strong>,
                  we serve events across Andhra Pradesh and Odisha — bringing premium lighting,
                  breathtaking stage design, and meticulous planning to every occasion.
                </p>
              )},
              { delay: 0.18, el: (
                <p className="body-lg" style={{ color: '#5a4a44' }}>
                  From the first consultation to the final flourish, our team of passionate designers,
                  planners, and artisans transforms your ideas into immersive experiences that move
                  hearts and capture souls.
                </p>
              )},
            ].map(({ delay, el }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 22 }}
                animate={contentIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}>
                {el}
              </motion.div>
            ))}

            {/* Mini stats row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="grid grid-cols-2 gap-5 pt-5"
              style={{ borderTop: '1px solid rgba(198,161,91,0.2)' }}>
              {[
                { v: '500+', l: 'Events Organised' },
                { v: '8+',   l: 'Years of Excellence' },
                { v: '50+',  l: 'Creative Partners' },
                { v: '10K+', l: 'Happy Guests' },
              ].map(s => (
                <div key={s.l}>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.9rem',
                    fontWeight: 300, color: '#4A1F2A', lineHeight: 1.1 }}>{s.v}</p>
                  <p className="label mt-1" style={{ color: '#B98289', fontSize: '0.58rem', letterSpacing: '0.18em' }}>{s.l}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.55 }}>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline-dark">
                Begin Your Story
                <ArrowRight />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WheelOrnament() {
  return (
    <svg viewBox="0 0 500 700" fill="none" className="w-full h-full">
      <circle cx="250" cy="350" r="240" stroke="#4A1F2A" strokeWidth="0.5" />
      <circle cx="250" cy="350" r="160" stroke="#4A1F2A" strokeWidth="0.3" />
      <circle cx="250" cy="350" r="80"  stroke="#4A1F2A" strokeWidth="0.4" />
      {[0,20,40,60,80,100,120,140,160].map(a => (
        <line key={a} x1="250" y1="110" x2="250" y2="590"
          stroke="#4A1F2A" strokeWidth="0.2" transform={`rotate(${a} 250 350)`} />
      ))}
    </svg>
  )
}

function SmallFloral() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      {[0,60,120,180,240,300].map(a => (
        <ellipse key={a} cx="26" cy="26" rx="4" ry="13" fill="#E8CFC8" opacity="0.6"
          transform={`rotate(${a} 26 26)`} />
      ))}
      <circle cx="26" cy="26" r="4" fill="#C6A15B" opacity="0.7" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
