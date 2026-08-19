import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const CATS = ['All', 'Weddings', 'Birthdays', 'Corporate', 'Decorations', 'Special Moments']

const ITEMS = [
  { id:1,  cat:'Weddings',         src:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',  alt:'Wedding ceremony setup',        span:'row-span-2' },
  { id:2,  cat:'Decorations',      src:'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&q=80',  alt:'Floral arch decoration' },
  { id:3,  cat:'Corporate',        src:'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',  alt:'Corporate event stage' },
  { id:4,  cat:'Birthdays',        src:'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80',  alt:'Birthday celebration',          span:'row-span-2' },
  { id:5,  cat:'Weddings',         src:'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80',  alt:'Wedding reception hall' },
  { id:6,  cat:'Special Moments',  src:'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80',  alt:'Special celebration moment' },
  { id:7,  cat:'Decorations',      src:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',    alt:'Baby shower decorations',       span:'row-span-2' },
  { id:8,  cat:'Weddings',         src:'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&q=80',  alt:'Wedding couple portrait' },
  { id:9,  cat:'Corporate',        src:'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80',  alt:'Gala dinner setup' },
  { id:10, cat:'Birthdays',        src:'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',  alt:'Birthday party decor' },
  { id:11, cat:'Special Moments',  src:'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',  alt:'Champagne celebration' },
  { id:12, cat:'Weddings',         src:'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',  alt:'Wedding floral arrangement' },
]

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const { ref, hasEntered } = useInView({ threshold: 0.05 })

  const filtered = cat === 'All' ? ITEMS : ITEMS.filter(i => i.cat === cat)

  return (
    <section id="gallery"
      className="relative section-py overflow-hidden"
      style={{ background: '#EDE5DC' }}
      aria-label="Gallery section"
    >
      <div className="section-px" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }} className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>Our Portfolio</span>
          </div>
          <h2 className="h-section" style={{ color: '#4A1F2A' }}>
            Captured{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Moments.</em>
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={hasEntered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Gallery filters">
          {CATS.map(c => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className="label transition-all duration-300"
              style={{
                fontSize: '0.6rem', letterSpacing: '0.16em',
                padding: '7px 16px',
                background: cat === c ? '#4A1F2A' : 'transparent',
                color: cat === c ? '#F7F3EE' : '#4A1F2A',
                border: `1px solid ${cat === c ? '#4A1F2A' : 'rgba(74,31,42,0.2)'}`,
              }}>
              {c}
            </button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <motion.div layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5"
          style={{ gridAutoRows: '180px' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map(item => (
              <motion.div key={item.id} layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.38 }}
                className={`relative overflow-hidden cursor-pointer group ${item.span || ''}`}
                onClick={() => setLightbox(item)}>
                <GalleryTile item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>
    </section>
  )
}

function GalleryTile({ item }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  return (
    <motion.div className="w-full h-full"
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 7, y: -((e.clientY - r.top) / r.height - 0.5) * 7 })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateY: tilt.x * 0.5, rotateX: tilt.y * 0.5 }}
      transition={{ type: 'spring', stiffness: 180, damping: 28 }}
      style={{ transformStyle: 'preserve-3d' }}>
      <img src={item.src} alt={item.alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4"
        style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.8), transparent)' }}>
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
          <span className="label block mb-0.5" style={{ color: '#C6A15B', fontSize: '0.55rem', letterSpacing: '0.18em' }}>{item.cat}</span>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.88rem', color: '#F7F3EE' }}>{item.alt}</p>
        </div>
      </div>
      <div className="absolute inset-0 border border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none"
        style={{ '--tw-border-opacity': 1 }} />
    </motion.div>
  )
}

function Lightbox({ item, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(74,31,42,0.92)', backdropFilter: 'blur(8px)' }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label="Image lightbox">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-4xl max-h-[85vh] w-full"
        onClick={e => e.stopPropagation()}>
        <img src={item.src.replace('w=800', 'w=1400')} alt={item.alt}
          className="w-full h-full object-contain" />
        <div className="absolute bottom-0 left-0 right-0 p-5"
          style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.9), transparent)' }}>
          <span className="label block mb-0.5" style={{ color: '#C6A15B', fontSize: '0.58rem' }}>{item.cat}</span>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#F7F3EE' }}>{item.alt}</p>
        </div>
        <button onClick={onClose} aria-label="Close lightbox"
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center transition-colors"
          style={{ background: 'rgba(74,31,42,0.7)', borderRadius: 4 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F7F3EE" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}
