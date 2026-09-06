import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { ABOUT_HERO, ABOUT_TOP, ABOUT_BOT, ABOUT_STRIP } from '../../data/images'

/* ── Fast image with colour shimmer ─────────────────────────────────────── */
function FastImg({ src, alt, eager = false, pos = 'center top', className = '', style = {} }) {
  const [ok, setOk] = useState(false)
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%',
      overflow: 'hidden', ...style }}>
      {!ok && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(135deg,#d4c4be,#c8b8b0)' }}
          aria-hidden="true" />
      )}
      <img src={src} alt={alt}
        loading={eager ? 'eager' : 'lazy'} decoding="async"
        onLoad={() => setOk(true)}
        className={className}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: pos,
          display: 'block',
          opacity: ok ? 1 : 0,
          transition: 'opacity 0.55s ease',
        }}
      />
    </div>
  )
}

export default function About() {
  const { ref: headRef,    hasEntered: headIn }    = useInView({ threshold: 0.15 })
  const { ref: contentRef, hasEntered: contentIn } = useInView({ threshold: 0.08 })
  const { ref: rowRef,     hasEntered: rowIn }     = useInView({ threshold: 0.1  })

  return (
    <section id="about"
      className="relative overflow-hidden"
      style={{ background: '#F7F3EE', position: 'relative' }}
      aria-label="About Sriram Lightings"
    >
      {/* ── Background wheel ───────────────────────────────────────── */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-[0.03]"
        aria-hidden="true">
        <svg viewBox="0 0 600 800" fill="none" className="w-full h-full">
          {[240,170,100].map((r,i)=>(<circle key={r} cx="300" cy="400" r={r}
            stroke="#4A1F2A" strokeWidth={i===0?0.5:0.35}/>))}
          {[0,18,36,54,72,90,108,126,144,162].map(a=>(
            <line key={a} x1="300" y1="160" x2="300" y2="640"
              stroke="#4A1F2A" strokeWidth="0.18"
              transform={`rotate(${a} 300 400)`}/>))}
        </svg>
      </div>

      <div className="section-px section-py relative z-10">

        {/* ── BRAND HIGHLIGHT — Sriram Lightings ─────────────────────── */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          {/* Label */}
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.3em', fontSize: '0.58rem' }}>
              Our Story
            </span>
          </div>

          {/* ── SRIRAM LIGHTINGS — HIGHLIGHTED BRAND NAME ── */}
          <div className="mb-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={headIn ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 mb-5"
              style={{
                background: 'linear-gradient(135deg, #4A1F2A, #6B3040)',
                display: 'inline-flex',
              }}
              aria-label="Sriram Lightings brand"
            >
              {/* Logo mark */}
              <svg width="22" height="22" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="16" stroke="#C6A15B" strokeWidth="1" opacity="0.8"/>
                <path d="M18 6L21 13L28 14L23 19L24.5 27L18 23.5L11.5 27L13 19L8 14L15 13Z"
                  fill="none" stroke="#C6A15B" strokeWidth="1" strokeLinejoin="round"/>
                <circle cx="18" cy="18" r="3" fill="#C6A15B"/>
              </svg>
              <div>
                <p style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.15rem', fontWeight: 600,
                  color: '#F7F3EE', letterSpacing: '0.08em', lineHeight: 1,
                }}>
                  Sriram Lightings
                </p>
                <p style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.52rem', fontWeight: 400,
                  color: '#C6A15B', letterSpacing: '0.28em',
                  textTransform: 'uppercase', lineHeight: 1, marginTop: 3,
                }}>
                  Garividi · Vizianagaram · Est. 2016
                </p>
              </div>
            </motion.div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="h-section"
            style={{ color: '#4A1F2A', maxWidth: 560 }}
          >
            Every Celebration
            <br />Has a{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Story.</em>
          </motion.h2>
        </motion.div>

        {/* ── TWO-COLUMN: collage + text ─────────────────────────────── */}
        <div ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* ── LEFT: layered photo collage ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={contentIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ minHeight: 500 }}
          >
            {/* Main large image */}
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              animate={contentIn ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.05 }}
              className="relative overflow-hidden"
              style={{
                width: '80%', aspectRatio: '3/4',
                marginLeft: 'auto',
                boxShadow: '0 24px 60px rgba(74,31,42,0.2)',
              }}
            >
              <FastImg src={ABOUT_HERO.src} alt={ABOUT_HERO.alt} eager pos="center center" />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.6) 0%, transparent 45%)' }} />
              {/* Gold corner */}
              <div className="absolute top-4 right-4" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M28 0 L28 28 L0 28" stroke="#C6A15B" strokeWidth="1.2" strokeOpacity="0.7"/>
                </svg>
              </div>
              {/* Brand badge on main image */}
              <div className="absolute bottom-4 left-4 px-3 py-2"
                style={{ background: 'rgba(74,31,42,0.82)', backdropFilter: 'blur(6px)' }}>
                <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.56rem', color: '#C6A15B', letterSpacing: '0.18em',
                  textTransform: 'uppercase' }}>
                  Sriram Lightings
                </p>
              </div>
            </motion.div>

            {/* Small overlapping image — top left */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={contentIn ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="absolute overflow-hidden"
              style={{
                left: 0, top: '8%',
                width: '46%', aspectRatio: '4/3',
                boxShadow: '0 16px 40px rgba(74,31,42,0.22)',
                border: '3px solid #F7F3EE', zIndex: 10,
              }}
            >
              <FastImg src={ABOUT_TOP.src} alt={ABOUT_TOP.alt} pos="center top" />
            </motion.div>

            {/* Small overlapping image — bottom left */}
            <motion.div
              initial={{ opacity: 0, x: -16, y: -16 }}
              animate={contentIn ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.38 }}
              className="absolute overflow-hidden"
              style={{
                left: '4%', bottom: '4%',
                width: '42%', aspectRatio: '1/1',
                boxShadow: '0 16px 40px rgba(74,31,42,0.2)',
                border: '3px solid #F7F3EE', zIndex: 10,
              }}
            >
              <FastImg src={ABOUT_BOT.src} alt={ABOUT_BOT.alt} pos="center center" />
            </motion.div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={contentIn ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute z-20"
              style={{
                right: '2%', bottom: '12%',
                background: '#4A1F2A',
                padding: '18px 22px',
                boxShadow: '0 12px 36px rgba(74,31,42,0.3)',
              }}
            >
              <p style={{ fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2.2rem', fontWeight: 300, color: '#C6A15B', lineHeight: 1 }}>
                500+
              </p>
              <p className="label mt-1" style={{
                color: 'rgba(247,243,238,0.65)',
                fontSize: '0.54rem', letterSpacing: '0.2em' }}>
                Events Created
              </p>
            </motion.div>

            {/* Gold vertical accent */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={contentIn ? { scaleY: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="absolute"
              style={{
                left: -12, top: '20%', bottom: '20%',
                width: 1,
                background: 'linear-gradient(to bottom, transparent, #C6A15B 40%, #C6A15B 60%, transparent)',
                transformOrigin: 'top',
              }}
              aria-hidden="true"
            />

            {/* Floral corner SVG */}
            <div className="absolute -top-5 -left-5 opacity-55" aria-hidden="true">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                {[0,60,120,180,240,300].map(a => (
                  <ellipse key={a} cx="28" cy="28" rx="4.5" ry="14"
                    fill="#E8CFC8" opacity="0.65" transform={`rotate(${a} 28 28)`}/>
                ))}
                <circle cx="28" cy="28" r="5" fill="#C6A15B" opacity="0.7"/>
              </svg>
            </div>
          </motion.div>

          {/* ── RIGHT: text ──────────────────────────────────────────── */}
          <div className="flex flex-col gap-6 lg:pt-6">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="h-sub" style={{ color: '#4A1F2A' }}
            >
              "We don't just organise events — we craft living memories that last a lifetime."
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.24 }}
              className="body-lg" style={{ color: '#5a4a44' }}
            >
              <strong style={{ color: '#4A1F2A' }}>Sriram Lightings</strong> was born from a
              simple belief: every celebration deserves to be extraordinary. Based in{' '}
              <strong style={{ color: '#4A1F2A' }}>Garividi, Vizianagaram</strong>,
              we serve events across Andhra Pradesh and Odisha — bringing premium lighting,
              breathtaking stage design, floral artistry and meticulous planning to every occasion.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.32 }}
              className="body-lg" style={{ color: '#5a4a44' }}
            >
              From intimate celebrations to grand weddings with 1000+ guests, our team of
              passionate designers transforms your ideas into immersive experiences that
              move hearts and capture souls.
            </motion.p>

            {/* Services tags */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {['Stage Design','Floral Décor','Fiber Works','Lighting','Mandap','Photography','Cloth Draping','Outdoor'].map(tag => (
                <span key={tag} className="label"
                  style={{
                    fontSize: '0.56rem', letterSpacing: '0.12em',
                    padding: '5px 11px', color: '#4A1F2A',
                    border: '1px solid rgba(74,31,42,0.2)',
                    background: 'rgba(74,31,42,0.04)',
                  }}>
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="grid grid-cols-2 gap-5 pt-5"
              style={{ borderTop: '1px solid rgba(198,161,91,0.22)' }}
            >
              {[
                { v:'500+', l:'Events Organised' },
                { v:'8+',   l:'Years of Excellence' },
                { v:'50+',  l:'Creative Partners' },
                { v:'10K+', l:'Happy Guests' },
              ].map(s => (
                <div key={s.l}>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '2rem', fontWeight: 300, color: '#4A1F2A', lineHeight: 1.1 }}>
                    {s.v}
                  </p>
                  <p className="label mt-0.5" style={{
                    color: '#B98289', fontSize: '0.56rem', letterSpacing: '0.16em' }}>
                    {s.l}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={contentIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.56 }}
            >
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline-dark"
              >
                Begin Your Story
                <ArrowRight />
              </button>
            </motion.div>
          </div>
        </div>

        {/* ── BOTTOM PHOTO STRIP — 4 images ──────────────────────────── */}
        <motion.div ref={rowRef}
          initial={{ opacity: 0, y: 28 }}
          animate={rowIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.26em', fontSize: '0.58rem' }}>
              Recent Work — Garividi, Vizianagaram
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {ABOUT_STRIP.map((p, i) => (
              <motion.div key={p.id || i}
                initial={{ opacity: 0, y: 20 }}
                animate={rowIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="relative overflow-hidden group cursor-pointer"
                style={{ aspectRatio: '3/4' }}
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <FastImg src={p.src} alt={p.alt}
                  className="transition-transform duration-600 group-hover:scale-108" />

                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                                transition-opacity duration-300 flex items-end p-4"
                  style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.8), transparent 55%)' }}>
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-250">
                    <p className="label" style={{ color: '#C6A15B', fontSize: '0.52rem', letterSpacing: '0.14em' }}>
                      {p.cat}
                    </p>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '0.88rem', color: '#F7F3EE', fontWeight: 400 }}>
                      {p.label}
                    </p>
                  </div>
                </div>

                {/* Gold border on hover */}
                <div className="absolute inset-0 border border-transparent
                                group-hover:border-[rgba(198,161,91,0.4)]
                                transition-all duration-350 pointer-events-none" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={rowIn ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 flex justify-end"
          >
            <button
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 group transition-colors duration-250"
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.62rem', fontWeight: 500,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                color: '#4A1F2A', background: 'none', border: 'none', cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#B98289'}
              onMouseLeave={e => e.currentTarget.style.color = '#4A1F2A'}
            >
              View Full Gallery — {/* total count will show */}53 Photos
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
                className="transition-transform duration-250 group-hover:translate-x-1">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}
