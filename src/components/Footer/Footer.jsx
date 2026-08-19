import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const QUICK = [
  { label: 'Home',            href: '#home' },
  { label: 'About',           href: '#about' },
  { label: 'Events',          href: '#events' },
  { label: 'Fiber Works',     href: '#fiber-works' },
  { label: 'Flower Decor',    href: '#flower-decoration' },
  { label: 'Services',        href: '#services' },
  { label: 'Gallery',         href: '#gallery' },
  { label: 'Our Team',        href: '#team' },
  { label: 'Testimonials',    href: '#testimonials' },
  { label: 'Contact',         href: '#contact' },
]

const SERVICES = [
  'Wedding Planning', 'Event Concept & Design', 'Venue Decoration',
  'Floral Design', 'Stage & Set Design', 'Photography & Videography',
  'Lighting & Sound', 'Entertainment',
]

const scroll = (href) =>
  document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  const { ref, hasEntered } = useInView({ threshold: 0.08 })
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: '#4A1F2A' }} aria-label="Site footer">
      <div className="gold-rule-full" aria-hidden="true" />

      {/* Background ornament */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.025]" aria-hidden="true">
          <WheelBg />
        </div>

        <div className="section-px py-16 md:py-20" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14"
          >
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-5">
                <FooterLogo />
                <div>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem',
                    fontWeight: 500, color: '#F7F3EE', letterSpacing: '0.04em' }}>Sriram</p>
                  <p className="label" style={{ color: 'rgba(247,243,238,0.4)', fontSize: '0.56rem', letterSpacing: '0.3em' }}>Lightings</p>
                </div>
              </div>

              <p className="body-sm mb-5" style={{ color: 'rgba(247,243,238,0.45)', lineHeight: 1.75, maxWidth: 210, fontSize: '0.78rem' }}>
                Creating unforgettable celebrations, one moment at a time. Based in Garividi, Vizianagaram.
              </p>

              {/* Socials */}
              <div className="flex gap-2.5" aria-label="Social media links">
                {[
                  { label: 'Instagram', icon: <IGIcon /> },
                  { label: 'Facebook',  icon: <FBIcon /> },
                  { label: 'YouTube',   icon: <YTIcon /> },
                  { label: 'WhatsApp',  icon: <WAIconSm />, href: 'https://wa.me/919347587455' },
                ].map(({ label, icon, href = '#' }) => (
                  <a key={label} href={href} target={href !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer" aria-label={label}
                    className="w-8 h-8 flex items-center justify-center transition-all duration-300"
                    style={{ background: 'rgba(247,243,238,0.07)', border: '1px solid rgba(198,161,91,0.15)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(198,161,91,0.12)'; e.currentTarget.style.borderColor = 'rgba(198,161,91,0.4)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(247,243,238,0.07)'; e.currentTarget.style.borderColor = 'rgba(198,161,91,0.15)' }}>
                    <span style={{ color: 'rgba(247,243,238,0.5)' }}>{icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="label mb-5" style={{ color: '#C6A15B', fontSize: '0.6rem', letterSpacing: '0.22em' }}>
                Quick Links
              </h4>
              <ul className="flex flex-col gap-2.5" role="list">
                {QUICK.map(({ label, href }) => (
                  <li key={label}>
                    <button onClick={() => scroll(href)}
                      className="flex items-center gap-2 group transition-colors duration-300"
                      style={{ color: 'rgba(247,243,238,0.45)' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#C6A15B'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(247,243,238,0.45)'}>
                      <span className="w-4 h-px transition-all duration-300 group-hover:w-5"
                        style={{ background: 'rgba(198,161,91,0.4)' }} aria-hidden="true" />
                      <span className="body-sm" style={{ fontSize: '0.78rem' }}>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="label mb-5" style={{ color: '#C6A15B', fontSize: '0.6rem', letterSpacing: '0.22em' }}>
                Our Services
              </h4>
              <ul className="flex flex-col gap-2.5" role="list">
                {SERVICES.map(s => (
                  <li key={s}>
                    <button onClick={() => scroll('#services')}
                      className="flex items-center gap-2 group transition-colors duration-300"
                      style={{ color: 'rgba(247,243,238,0.45)' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#C6A15B'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(247,243,238,0.45)'}>
                      <span className="w-4 h-px transition-all duration-300 group-hover:w-5"
                        style={{ background: 'rgba(198,161,91,0.4)' }} aria-hidden="true" />
                      <span className="body-sm" style={{ fontSize: '0.78rem' }}>{s}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="label mb-5" style={{ color: '#C6A15B', fontSize: '0.6rem', letterSpacing: '0.22em' }}>
                Contact
              </h4>
              <address className="not-italic flex flex-col gap-4">
                <FooterContact icon={<PhoneIconSm />} href="tel:+919347587455">
                  +91 93475 87455
                </FooterContact>
                <FooterContact icon={<EmailIconSm />} href="mailto:hello@sriramlightings.com">
                  hello@sriramlightings.com
                </FooterContact>
                <FooterContact icon={<LocIconSm />} href="#">
                  Garividi, Vizianagaram<br />Andhra Pradesh, India
                </FooterContact>
              </address>

              <div className="mt-7 pt-5"
                style={{ borderTop: '1px solid rgba(198,161,91,0.12)' }}>
                <p className="label mb-1.5" style={{ color: 'rgba(247,243,238,0.3)', fontSize: '0.56rem', letterSpacing: '0.18em' }}>
                  Business Hours
                </p>
                <p className="body-sm" style={{ color: 'rgba(247,243,238,0.45)', fontSize: '0.75rem' }}>
                  Mon – Sat: 9:00 AM – 7:00 PM
                </p>
                <p className="body-sm" style={{ color: 'rgba(247,243,238,0.45)', fontSize: '0.75rem' }}>
                  Sunday: By Appointment
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
            style={{ borderTop: '1px solid rgba(198,161,91,0.1)' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem',
              fontStyle: 'italic', fontWeight: 300, color: 'rgba(247,243,238,0.25)' }}>
              "We don't just organise events — we craft living memories."
            </p>
            <p className="label" style={{ color: 'rgba(247,243,238,0.22)', fontSize: '0.56rem', letterSpacing: '0.14em' }}>
              © {year} Sriram Lightings · Garividi, Vizianagaram. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={hasEntered ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-24 right-6 z-40 w-9 h-9 flex items-center justify-center transition-all duration-300"
        style={{ background: 'rgba(74,31,42,0.7)', border: '1px solid rgba(198,161,91,0.25)' }}
        onMouseEnter={e => e.currentTarget.style.background = '#4A1F2A'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(74,31,42,0.7)'}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F7F3EE" strokeWidth="1.5">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </motion.button>
    </footer>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function FooterContact({ icon, href, children }) {
  return (
    <a href={href} className="flex items-start gap-3 transition-colors duration-300 group"
      style={{ color: 'rgba(247,243,238,0.45)', textDecoration: 'none' }}
      onMouseEnter={e => e.currentTarget.style.color = '#C6A15B'}
      onMouseLeave={e => e.currentTarget.style.color = 'rgba(247,243,238,0.45)'}>
      <span className="mt-0.5 flex-shrink-0" style={{ color: 'rgba(198,161,91,0.5)' }}>{icon}</span>
      <span className="body-sm" style={{ fontSize: '0.78rem', lineHeight: 1.65 }}>{children}</span>
    </a>
  )
}

function FooterLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16" stroke="#C6A15B" strokeWidth="0.8" opacity="0.5" />
      <path d="M18 6L21 13L28 14L23 19L24.5 27L18 23.5L11.5 27L13 19L8 14L15 13Z"
        fill="none" stroke="#C6A15B" strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="18" cy="18" r="2.5" fill="#C6A15B" opacity="0.7" />
    </svg>
  )
}

function WheelBg() {
  return (
    <svg viewBox="0 0 800 500" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <circle cx="700" cy="250" r="300" stroke="#F7F3EE" strokeWidth="0.5" />
      <circle cx="700" cy="250" r="200" stroke="#F7F3EE" strokeWidth="0.3" />
      <circle cx="700" cy="250" r="100" stroke="#F7F3EE" strokeWidth="0.4" />
      {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
        <line key={a} x1="700" y1="-50" x2="700" y2="550"
          stroke="#F7F3EE" strokeWidth="0.2" transform={`rotate(${a} 700 250)`} />
      ))}
    </svg>
  )
}

// Tiny icon helpers
const si = { width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }
function PhoneIconSm() { return <svg {...si}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> }
function EmailIconSm() { return <svg {...si}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> }
function LocIconSm()   { return <svg {...si}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> }
function IGIcon()  { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> }
function FBIcon()  { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> }
function YTIcon()  { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg> }
function WAIconSm(){ return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg> }
