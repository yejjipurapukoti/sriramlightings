import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { GALLERY_IMAGES, GALLERY_CATS } from '../../data/images'

export default function Gallery() {
  const [cat,      setCat]      = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const [page,     setPage]     = useState(1)
  const PER_PAGE = 24
  const { ref, hasEntered } = useInView({ threshold: 0.05 })

  const filtered = cat === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(i => i.cat === cat)

  const shown = filtered.slice(0, page * PER_PAGE)
  const hasMore = shown.length < filtered.length

  const handleCat = (c) => { setCat(c); setPage(1) }

  return (
    <section id="gallery"
      className="relative section-py overflow-hidden"
      style={{ background: '#EDE5DC', position: 'relative' }}
      aria-label="Gallery — Sriram Lightings"
    >
      <div className="section-px" ref={ref}>

        {/* ── Header ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>
              Our Real Work · Garividi, Vizianagaram
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="h-section" style={{ color: '#4A1F2A' }}>
                Captured{' '}
                <em style={{ color: '#B98289', fontStyle: 'italic' }}>Moments.</em>
              </h2>
              {/* Brand highlight under heading */}
              <div className="flex items-center gap-2 mt-3">
                <svg width="16" height="16" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="16" stroke="#C6A15B" strokeWidth="1.2"/>
                  <path d="M18 6L21 13L28 14L23 19L24.5 27L18 23.5L11.5 27L13 19L8 14L15 13Z"
                    fill="none" stroke="#C6A15B" strokeWidth="1" strokeLinejoin="round"/>
                  <circle cx="18" cy="18" r="3" fill="#C6A15B"/>
                </svg>
                <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.62rem', fontWeight: 500, color: '#4A1F2A',
                  letterSpacing: '0.14em' }}>
                  Sriram Lightings
                </span>
                <span className="label" style={{ color: '#B98289', fontSize: '0.56rem', letterSpacing: '0.14em' }}>
                  · {GALLERY_IMAGES.length} Photos · Garividi, Vizianagaram
                </span>
              </div>
            </div>

            <p className="body-lg" style={{ color: '#5a4a44', maxWidth: 320 }}>
              Every photo is from a real event by Sriram Lightings.
            </p>
          </div>
        </motion.div>

        {/* ── Category filters ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
          role="tablist" aria-label="Gallery filters"
        >
          {GALLERY_CATS.map(c => (
            <button key={c} role="tab" aria-selected={cat === c}
              onClick={() => handleCat(c)}
              className="label transition-all duration-250"
              style={{
                fontSize: '0.58rem', letterSpacing: '0.14em',
                padding: '6px 14px', cursor: 'pointer',
                background: cat === c ? '#4A1F2A' : 'transparent',
                color:      cat === c ? '#F7F3EE' : '#4A1F2A',
                border:     `1px solid ${cat === c ? '#4A1F2A' : 'rgba(74,31,42,0.18)'}`,
                transition: 'all 0.25s',
              }}>
              {c}
            </button>
          ))}
        </motion.div>

        {/* ── Masonry grid ─────────────────────────────────────────── */}
        <motion.div layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5"
          style={{ gridAutoRows: '200px' }}
        >
          <AnimatePresence mode="popLayout">
            {shown.map((item, i) => (
              <motion.div
                key={item.id || item.src}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.32, delay: Math.min(i * 0.025, 0.4) }}
                className={`relative overflow-hidden cursor-pointer group ${item.span || ''}`}
                onClick={() => setLightbox({ item, all: shown })}
                role="button" tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setLightbox({ item, all: shown })}
                aria-label={`View ${item.label}`}
              >
                <GalleryTile item={item} priority={i < 12} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── Load more + count ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="label" style={{ color: 'rgba(74,31,42,0.4)', fontSize: '0.58rem', letterSpacing: '0.16em' }}>
            Showing {shown.length} of {filtered.length} photos
            {cat !== 'All' ? ` in ${cat}` : ` · ${GALLERY_IMAGES.length} total`}
          </p>

          <div className="flex items-center gap-3">
            {hasMore && (
              <button
                onClick={() => setPage(p => p + 1)}
                className="label transition-all duration-250"
                style={{
                  fontSize: '0.6rem', letterSpacing: '0.16em',
                  padding: '8px 20px', cursor: 'pointer',
                  background: 'transparent', color: '#4A1F2A',
                  border: '1px solid rgba(74,31,42,0.3)',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#4A1F2A'; e.currentTarget.style.color = '#F7F3EE' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#4A1F2A' }}
              >
                Load More Photos
              </button>
            )}
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Plan Your Event
              <ArrowRight />
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            item={lightbox.item}
            all={lightbox.all}
            onClose={() => setLightbox(null)}
            onNav={(d) => {
              const idx = lightbox.all.findIndex(x => x === lightbox.item)
              const next = lightbox.all[(idx + d + lightbox.all.length) % lightbox.all.length]
              setLightbox({ item: next, all: lightbox.all })
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

/* ── Gallery tile ────────────────────────────────────────────────────────── */
function GalleryTile({ item, priority }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="w-full h-full relative">
      {!loaded && (
        <div className="absolute inset-0 z-10"
          style={{ background: 'linear-gradient(135deg,#d8ccca,#c8b8b0)' }}
          aria-hidden="true" />
      )}
      <img
        src={item.src} alt={item.alt}
        loading={priority ? 'eager' : 'lazy'} decoding="async"
        onLoad={() => setLoaded(true)}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center top',
          display: 'block',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.45s ease, transform 0.6s ease',
        }}
        className="group-hover:scale-108"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-3
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.85), transparent 55%)' }}>
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-280">
          <span className="label block mb-0.5"
            style={{ color: '#C6A15B', fontSize: '0.52rem', letterSpacing: '0.16em' }}>
            {item.cat}
          </span>
          <p style={{ fontFamily: 'Cormorant Garamond, serif',
            fontSize: '0.88rem', color: '#F7F3EE', fontWeight: 400, lineHeight: 1.3 }}>
            {item.label}
          </p>
          {/* Sriram Lightings watermark on hover */}
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '0.5rem', color: 'rgba(198,161,91,0.7)',
            letterSpacing: '0.16em', textTransform: 'uppercase', marginTop: 2, display: 'block' }}>
            Sriram Lightings
          </span>
        </div>
      </div>

      {/* Zoom icon */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100
                      transition-opacity duration-280">
        <div className="w-7 h-7 flex items-center justify-center"
          style={{ background: 'rgba(74,31,42,0.65)', backdropFilter: 'blur(3px)' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#F7F3EE" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
      </div>

      {/* Featured badge */}
      {item.featured && (
        <div className="absolute top-2 left-2 px-2 py-1"
          style={{ background: '#4A1F2A', backdropFilter: 'blur(4px)' }}>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '0.48rem', color: '#C6A15B', letterSpacing: '0.16em',
            textTransform: 'uppercase' }}>
            Featured
          </span>
        </div>
      )}
    </div>
  )
}

/* ── Lightbox ────────────────────────────────────────────────────────────── */
function Lightbox({ item, onClose, onNav }) {
  const [loaded, setLoaded] = useState(false)

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape')      onClose()
    if (e.key === 'ArrowRight')  onNav(1)
    if (e.key === 'ArrowLeft')   onNav(-1)
  }, [onClose, onNav])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(74,31,42,0.96)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
      onKeyDown={handleKey}
      role="dialog" aria-modal="true" aria-label="Photo lightbox"
      tabIndex={-1}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl flex flex-col"
        style={{ maxHeight: '92vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative flex-1 flex items-center justify-center overflow-hidden"
          style={{ maxHeight: 'calc(92vh - 80px)', minHeight: 200 }}>
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: '#1a0d10' }}>
              <FloralLoader />
            </div>
          )}
          <img
            key={item.src}
            src={item.src} alt={item.alt}
            loading="eager" decoding="async"
            onLoad={() => setLoaded(true)}
            style={{
              maxWidth: '100%', maxHeight: 'calc(92vh - 80px)',
              objectFit: 'contain', display: 'block',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.4s ease',
            }}
          />
        </div>

        {/* Caption */}
        <div className="flex items-center justify-between px-2 py-3 gap-4 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(198,161,91,0.22)' }}>
          <div>
            {/* Brand in lightbox */}
            <div className="flex items-center gap-2 mb-1">
              <svg width="12" height="12" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="16" stroke="#C6A15B" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="4" fill="#C6A15B" opacity="0.7"/>
              </svg>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.52rem', color: 'rgba(198,161,91,0.8)',
                letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Sriram Lightings
              </span>
            </div>
            <span className="label block mb-0.5"
              style={{ color: '#C6A15B', fontSize: '0.55rem', letterSpacing: '0.18em' }}>
              {item.cat}
            </span>
            <p style={{ fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.05rem', color: '#F7F3EE', fontWeight: 400 }}>
              {item.label}
            </p>
          </div>

          {/* Arrow nav */}
          <div className="flex items-center gap-2">
            <NavBtn onClick={() => onNav(-1)} label="Previous">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </NavBtn>
            <NavBtn onClick={() => onNav(1)} label="Next">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </NavBtn>
          </div>
        </div>

        {/* Close */}
        <button onClick={onClose} aria-label="Close"
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center"
          style={{ background: 'rgba(74,31,42,0.8)' }}
          onMouseEnter={e => e.currentTarget.style.background = '#4A1F2A'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(74,31,42,0.8)'}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="#F7F3EE" strokeWidth="1.6" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}

function NavBtn({ onClick, label, children }) {
  return (
    <button onClick={onClick} aria-label={label}
      className="w-8 h-8 flex items-center justify-center transition-colors duration-200"
      style={{ border: '1px solid rgba(198,161,91,0.3)', color: '#F7F3EE' }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(198,161,91,0.15)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      {children}
    </button>
  )
}

function FloralLoader() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {[0,45,90,135,180,225,270,315].map((a,i)=>(
        <motion.ellipse key={a} cx="20" cy="20" rx="3" ry="10"
          fill="#C6A15B" opacity="0.5" transform={`rotate(${a} 20 20)`}
          animate={{ opacity:[0.2,0.7,0.2] }}
          transition={{ duration:1.4, delay:i*0.12, repeat:Infinity}}/>
      ))}
      <circle cx="20" cy="20" r="4" fill="#C6A15B" opacity="0.7"/>
    </svg>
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
