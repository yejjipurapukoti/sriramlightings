import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const TEAM = [
  {
    id: 1,
    name: 'Sriram Babu',
    role: 'Founder & Creative Director',
    dept: 'Leadership',
    bio: 'With over 8 years of experience in luxury event decoration, Sriram leads every project with a vision for perfection. He personally oversees all major weddings and landmark events.',
    skills: ['Event Vision', 'Client Relations', 'Fiber Works Design'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    social: { phone: '+91 93475 87455' },
  },
  {
    id: 2,
    name: 'Lakshmi Devi',
    role: 'Head of Floral Design',
    dept: 'Florals',
    bio: 'Lakshmi brings 6 years of floral artistry to Sriram Lightings. Her eye for colour, texture and seasonal bloom combinations has made her arrangements the signature of every celebration.',
    skills: ['Fresh Florals', 'Bridal Bouquets', 'Mandap Design'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    social: {},
  },
  {
    id: 3,
    name: 'Ravi Kumar',
    role: 'Lead Fiber Works Artist',
    dept: 'Fiber Works',
    bio: 'Ravi is the craftsman behind all of Sriram Lightings\' fiber glass creations. From towering wedding arches to intricate fiber idols, his hands bring each design to glowing life.',
    skills: ['Fiber Glass', 'LED Integration', 'Custom Sculptures'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    social: {},
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'Stage & Set Designer',
    dept: 'Design',
    bio: 'Priya designs breathtaking stages and venue setups that become the centrepiece of every event. Her theatrical background brings a cinematic depth to every stage she creates.',
    skills: ['Stage Design', '3D Concepts', 'Lighting Plans'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    social: {},
  },
  {
    id: 5,
    name: 'Venkat Rao',
    role: 'Lighting & Sound Engineer',
    dept: 'Technical',
    bio: 'Venkat ensures every event is perfectly illuminated and acoustically excellent. With expertise in LED systems, intelligent lighting and audio, he sets the mood for unforgettable moments.',
    skills: ['LED Systems', 'Sound Design', 'Intelligent Lighting'],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    social: {},
  },
  {
    id: 6,
    name: 'Anitha Reddy',
    role: 'Event Coordinator',
    dept: 'Planning',
    bio: 'Anitha is the backbone of every event execution. She manages vendors, timelines and on-ground logistics with calm precision, ensuring each celebration runs without a single hitch.',
    skills: ['Vendor Management', 'Timeline Planning', 'Client Liaison'],
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80',
    social: {},
  },
  {
    id: 7,
    name: 'Suresh Naidu',
    role: 'Cloth Decoration Specialist',
    dept: 'Decoration',
    bio: 'Suresh transforms bare venues into draped masterpieces. His expertise in fabric selection, colour coordination and draping techniques creates immersive textile environments for weddings.',
    skills: ['Fabric Draping', 'Colour Theory', 'Venue Styling'],
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    social: {},
  },
  {
    id: 8,
    name: 'Kavya Prasad',
    role: 'Photography Coordinator',
    dept: 'Media',
    bio: 'Kavya coordinates all photography and videography at Sriram Lightings events. She briefs teams, manages shot lists and ensures every precious moment is captured beautifully.',
    skills: ['Photography', 'Videography', 'Photo Direction'],
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    social: {},
  },
]

const DEPT_COLORS = {
  Leadership:  '#C6A15B',
  Florals:     '#B98289',
  'Fiber Works': '#A8B5A2',
  Design:      '#B98289',
  Technical:   '#C6A15B',
  Planning:    '#A8B5A2',
  Decoration:  '#C6A15B',
  Media:       '#B98289',
}

export default function Staff() {
  const { ref: headRef, hasEntered: headIn } = useInView({ threshold: 0.15 })
  const { ref: gridRef, hasEntered: gridIn } = useInView({ threshold: 0.05 })
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative overflow-hidden section-py"
      style={{ background: '#EDE5DC' }}
      aria-label="Our team section"
    >
      {/* Background ornament */}
      <motion.div style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        aria-hidden="true">
        <TeamBgOrnament />
      </motion.div>

      {/* Top border */}
      <div className="gold-rule-full absolute top-0 left-0 right-0" aria-hidden="true" />

      <div className="section-px relative z-10">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="label" style={{ color: '#B98289', letterSpacing: '0.3em', fontSize: '0.6rem' }}>
              The People Behind The Magic
            </span>
            <span className="gold-rule" />
          </div>
          <h2 className="h-section mb-5" style={{ color: '#4A1F2A' }}>
            Meet Our{' '}
            <em style={{ color: '#B98289', fontStyle: 'italic' }}>Creative Team</em>
          </h2>
          <p className="body-lg mx-auto" style={{ color: '#5a4a44', maxWidth: 480 }}>
            Every celebration we create is the result of a passionate, skilled team
            dedicated to perfection — from Garividi to across Andhra Pradesh.
          </p>
        </motion.div>

        {/* Staff grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 32 }}
              animate={gridIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <StaffCard member={member} accentColor={DEPT_COLORS[member.dept]} />
            </motion.div>
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={gridIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-5"
            style={{ border: '1px solid rgba(198,161,91,0.25)', background: 'rgba(74,31,42,0.04)' }}>
            <TeamIconSVG />
            <div className="text-left">
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem',
                fontWeight: 400, color: '#4A1F2A' }}>
                20+ Skilled Professionals
              </p>
              <p className="label mt-0.5" style={{ color: '#B98289', fontSize: '0.58rem', letterSpacing: '0.18em' }}>
                Ready to make your celebration extraordinary
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline-dark"
            >
              Work With Our Team
              <ArrowRight />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="gold-rule-full absolute bottom-0 left-0 right-0" aria-hidden="true" />
    </section>
  )
}

/* ── Staff Card ──────────────────────────────────────────────────────────── */
function StaffCard({ member, accentColor }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden group"
      style={{
        background: '#F7F3EE',
        border: '1px solid rgba(74,31,42,0.08)',
      }}
    >
      {/* Photo */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
        <img
          src={member.avatar}
          alt={`${member.name} — ${member.role}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(74,31,42,0.85) 0%, transparent 55%)' }} />

        {/* Name on image */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem',
            fontWeight: 500, color: '#F7F3EE', lineHeight: 1.2 }}>
            {member.name}
          </p>
          <p className="label mt-0.5" style={{ color: '#C6A15B', fontSize: '0.58rem', letterSpacing: '0.15em' }}>
            {member.role}
          </p>
        </div>

        {/* Dept badge */}
        <div className="absolute top-3 right-3 px-2 py-1"
          style={{ background: 'rgba(74,31,42,0.75)', backdropFilter: 'blur(4px)' }}>
          <span className="label" style={{ color: accentColor, fontSize: '0.52rem', letterSpacing: '0.14em' }}>
            {member.dept}
          </span>
        </div>

        {/* Accent top bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: accentColor }} aria-hidden="true" />
      </div>

      {/* Info panel */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <p className="body-sm" style={{ color: '#5a4a44', fontSize: '0.74rem', lineHeight: 1.65 }}>
          {member.bio}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {member.skills.map(skill => (
            <span key={skill}
              className="label"
              style={{
                fontSize: '0.52rem', letterSpacing: '0.1em',
                padding: '2px 7px', color: '#4A1F2A',
                border: '1px solid rgba(74,31,42,0.15)',
                background: 'rgba(74,31,42,0.04)',
              }}>
              {skill}
            </span>
          ))}
        </div>

        {/* Phone for founder only */}
        {member.social?.phone && (
          <a href={`tel:${member.social.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 mt-1 transition-colors"
            style={{ color: '#B98289', textDecoration: 'none', fontSize: '0.72rem',
              fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            onMouseEnter={e => e.currentTarget.style.color = '#4A1F2A'}
            onMouseLeave={e => e.currentTarget.style.color = '#B98289'}
            aria-label={`Call ${member.name}`}>
            <PhoneIconSm />
            {member.social.phone}
          </a>
        )}
      </div>
    </motion.div>
  )
}

/* ── SVG Helpers ─────────────────────────────────────────────────────────── */

function TeamBgOrnament() {
  return (
    <svg viewBox="0 0 1440 800" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <circle cx="720" cy="400" r="500" stroke="#4A1F2A" strokeWidth="0.5" />
      <circle cx="720" cy="400" r="350" stroke="#4A1F2A" strokeWidth="0.3" />
      <circle cx="720" cy="400" r="200" stroke="#4A1F2A" strokeWidth="0.4" />
      {[0, 20, 40, 60, 80, 100, 120, 140, 160].map(a => (
        <line key={a} x1="720" y1="-100" x2="720" y2="900"
          stroke="#4A1F2A" strokeWidth="0.15"
          transform={`rotate(${a} 720 400)`} />
      ))}
    </svg>
  )
}

function TeamIconSVG() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="12" cy="10" r="5" stroke="#4A1F2A" strokeWidth="1" opacity="0.6" />
      <circle cx="24" cy="10" r="5" stroke="#4A1F2A" strokeWidth="1" opacity="0.6" />
      <path d="M2 30 Q4 22 12 22 Q16 22 18 24 Q20 22 24 22 Q32 22 34 30"
        stroke="#4A1F2A" strokeWidth="1" fill="none" opacity="0.6" strokeLinecap="round" />
      <circle cx="18" cy="12" r="6" fill="#C6A15B" opacity="0.3" />
      <circle cx="18" cy="12" r="3" fill="#C6A15B" opacity="0.6" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function PhoneIconSm() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}
