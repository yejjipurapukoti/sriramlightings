import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScroll } from '../../hooks/useScroll'

const links = [
  { label: 'Home',        href: '#home' },
  { label: 'About',       href: '#about' },
  { label: 'Events',      href: '#events' },
  { label: 'Fiber Works', href: '#fiber-works' },
  { label: 'Decoration',  href: '#flower-decoration' },
  { label: 'Services',    href: '#services' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Team',        href: '#team' },
  { label: 'Contact',     href: '#contact' },
]

const scrollTo = (href) => {
  document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const { scrollY, isAtTop } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const ids = links.map(l => l.href.replace('#', ''))
    const obs = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(id) },
        { threshold: 0.25 }
      )
      o.observe(el)
      return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  const scrolled = scrollY > 40

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(247,243,238,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(198,161,91,0.22)'
            : '1px solid transparent',
          padding: scrolled ? '10px 0' : '18px 0',
          transition: 'all 0.45s ease',
        }}
        aria-label="Main navigation"
      >
        <div className="section-px flex items-center justify-between gap-4">

          {/* ── LOGO ─────────────────────────────────────────────────── */}
          <button
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-3 flex-shrink-0 group"
            aria-label="Sriram Lightings — go to home"
          >
            {/* Icon */}
            <div className="flex-shrink-0">
              <LogoMark scrolled={scrolled} />
            </div>

            {/* Text block */}
            <div className="flex flex-col leading-none gap-0.5">
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.25rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                color: scrolled ? '#4A1F2A' : '#F7F3EE',
                lineHeight: 1,
                transition: 'color 0.4s',
              }}>
                Sriram
              </span>
              <span style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.56rem',
                fontWeight: 500,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: scrolled ? '#B98289' : 'rgba(198,161,91,0.8)',
                lineHeight: 1,
                transition: 'color 0.4s',
              }}>
                Lightings
              </span>
            </div>
          </button>

          {/* ── NAV LINKS (desktop) ───────────────────────────────────── */}
          <ul
            className="hidden xl:flex items-center"
            role="list"
            style={{ gap: '1.6rem' }}
          >
            {links.map(({ label, href }) => {
              const id = href.replace('#', '')
              const isAct = active === id
              return (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="relative group pb-0.5"
                    style={{
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                      fontSize: '0.62rem',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: isAct
                        ? (scrolled ? '#4A1F2A' : '#C6A15B')
                        : (scrolled ? 'rgba(36,32,30,0.7)' : 'rgba(247,243,238,0.65)'),
                      transition: 'color 0.3s',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => {
                      if (!isAct) e.currentTarget.style.color = scrolled ? '#4A1F2A' : '#F7F3EE'
                    }}
                    onMouseLeave={e => {
                      if (!isAct) e.currentTarget.style.color = scrolled
                        ? 'rgba(36,32,30,0.7)'
                        : 'rgba(247,243,238,0.65)'
                    }}
                  >
                    {label}
                    {/* Active / hover underline */}
                    <span style={{
                      position: 'absolute',
                      bottom: 0, left: 0,
                      height: '1px',
                      width: isAct ? '100%' : '0%',
                      background: scrolled ? '#C6A15B' : '#F7F3EE',
                      transition: 'width 0.28s ease',
                    }}
                      className="group-hover:!w-full"
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* ── RIGHT: PHONE + CTA ───────────────────────────────────── */}
          <div className="hidden xl:flex items-center gap-4 flex-shrink-0">
            {/* Phone */}
            <a
              href="tel:+919347587455"
              className="flex items-center gap-2 group transition-colors duration-300"
              style={{
                color: scrolled ? '#B98289' : 'rgba(247,243,238,0.65)',
                textDecoration: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.color = scrolled ? '#4A1F2A' : '#F7F3EE'}
              onMouseLeave={e => e.currentTarget.style.color = scrolled ? '#B98289' : 'rgba(247,243,238,0.65)'}
              aria-label="Call Sriram Lightings"
            >
              <PhoneIconSm color="currentColor" />
              <span style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap',
              }}>
                93475 87455
              </span>
            </a>

            {/* Thin vertical divider */}
            <span style={{
              width: 1, height: 22,
              background: scrolled ? 'rgba(74,31,42,0.15)' : 'rgba(247,243,238,0.2)',
              flexShrink: 0,
            }} aria-hidden="true" />

            {/* CTA Button */}
            <button
              onClick={() => scrollTo('#contact')}
              style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '0.6rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '9px 20px',
                background: scrolled ? '#4A1F2A' : 'rgba(247,243,238,0.13)',
                color: scrolled ? '#F7F3EE' : '#F7F3EE',
                border: scrolled
                  ? '1px solid #4A1F2A'
                  : '1px solid rgba(247,243,238,0.45)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap',
                lineHeight: 1,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#6B3040'
                e.currentTarget.style.borderColor = '#6B3040'
                e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = scrolled ? '#4A1F2A' : 'rgba(247,243,238,0.13)'
                e.currentTarget.style.borderColor = scrolled ? '#4A1F2A' : 'rgba(247,243,238,0.45)'
                e.currentTarget.style.transform = 'none'
              }}
            >
              Plan Your Event
            </button>
          </div>

          {/* ── HAMBURGER (mobile / tablet) ───────────────────────────── */}
          <button
            className="xl:hidden flex flex-col justify-center gap-1.5 p-2 ml-auto"
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span style={{
              display: 'block', width: 22, height: 1.5,
              background: scrolled ? '#4A1F2A' : '#F7F3EE',
              borderRadius: 2,
              transform: menuOpen ? 'rotate(45deg) translate(0, 5px)' : 'none',
              transition: 'transform 0.3s, background 0.4s',
            }} />
            <span style={{
              display: 'block', width: 16, height: 1.5,
              background: scrolled ? '#4A1F2A' : '#F7F3EE',
              borderRadius: 2,
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.3s, background 0.4s',
            }} />
            <span style={{
              display: 'block', width: 22, height: 1.5,
              background: scrolled ? '#4A1F2A' : '#F7F3EE',
              borderRadius: 2,
              transform: menuOpen ? 'rotate(-45deg) translate(0, -5px)' : 'none',
              transition: 'transform 0.3s, background 0.4s',
            }} />
          </button>
        </div>
      </motion.nav>

      {/* ── MOBILE FULL-SCREEN MENU ───────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center"
            style={{ background: '#4A1F2A' }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Logo in mobile menu */}
            <div className="flex items-center gap-3 mb-10">
              <LogoMark scrolled={false} />
              <div className="flex flex-col gap-0.5">
                <span style={{ fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.4rem', fontWeight: 600, color: '#F7F3EE',
                  letterSpacing: '0.06em', lineHeight: 1 }}>
                  Sriram
                </span>
                <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.55rem', fontWeight: 500, color: 'rgba(198,161,91,0.8)',
                  letterSpacing: '0.3em', textTransform: 'uppercase', lineHeight: 1 }}>
                  Lightings
                </span>
              </div>
            </div>

            {/* Nav links */}
            <div className="flex flex-col items-center gap-5">
              {links.map(({ label, href }, i) => (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.4 }}
                  onClick={() => { scrollTo(href); setMenuOpen(false) }}
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.9rem',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    color: active === href.replace('#', '') ? '#C6A15B' : '#F7F3EE',
                    letterSpacing: '0.02em',
                    transition: 'color 0.3s',
                    lineHeight: 1.2,
                  }}
                >
                  {label}
                </motion.button>
              ))}
            </div>

            {/* Phone in mobile menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-10 flex flex-col items-center gap-3"
            >
              <a
                href="tel:+919347587455"
                className="flex items-center gap-2"
                style={{
                  color: '#C6A15B', textDecoration: 'none',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.1em',
                }}
              >
                <PhoneIconSm color="#C6A15B" />
                +91 93475 87455
              </a>
              <button
                onClick={() => { scrollTo('#contact'); setMenuOpen(false) }}
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '0.62rem', fontWeight: 600,
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  padding: '12px 28px',
                  background: '#F7F3EE', color: '#4A1F2A',
                  border: 'none', cursor: 'pointer', marginTop: 6,
                }}
              >
                Plan Your Event
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ── Logo SVG ────────────────────────────────────────────────────────────── */
function LogoMark({ scrolled }) {
  const gold = scrolled ? '#C6A15B' : 'rgba(198,161,91,0.85)'
  const glow = scrolled ? '#C6A15B' : 'rgba(198,161,91,0.95)'

  return (
    <svg width="38" height="38" viewBox="0 0 44 44" fill="none" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      {/* Outer circle */}
      <circle cx="22" cy="22" r="20"
        stroke={gold} strokeWidth="1"
        style={{ transition: 'stroke 0.4s' }} />
      {/* Inner decorative ring */}
      <circle cx="22" cy="22" r="15"
        stroke={gold} strokeWidth="0.4" strokeOpacity="0.4"
        style={{ transition: 'stroke 0.4s' }} />
      {/* Star / spark shape */}
      <path
        d="M22 7 L24.5 16 L33 17 L26.5 23 L28.5 32 L22 28 L15.5 32 L17.5 23 L11 17 L19.5 16 Z"
        fill="none"
        stroke={gold}
        strokeWidth="1"
        strokeLinejoin="round"
        style={{ transition: 'stroke 0.4s' }}
      />
      {/* Center glow dot */}
      <circle cx="22" cy="22" r="3"
        fill={glow}
        style={{ transition: 'fill 0.4s' }} />
    </svg>
  )
}

/* ── Phone icon ──────────────────────────────────────────────────────────── */
function PhoneIconSm({ color = 'currentColor' }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}
