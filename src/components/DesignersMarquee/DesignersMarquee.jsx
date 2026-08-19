import { useReducedMotion } from '../../hooks/useReducedMotion'

// Cloth designers, wedding planners and bridal wear brands
const DESIGNERS = [
  { name: 'Sabyasachi', role: 'Bridal Couture' },
  { name: 'Manish Malhotra', role: 'Wedding Fashion' },
  { name: 'Tarun Tahiliani', role: 'Luxury Couture' },
  { name: 'Anita Dongre', role: 'Bridal Design' },
  { name: 'Ritu Kumar', role: 'Heritage Wear' },
  { name: 'Abu Jani & Sandeep', role: 'Couture Duet' },
  { name: 'Gaurav Gupta', role: 'Sculptural Design' },
  { name: 'Shantanu & Nikhil', role: 'Couture Fashion' },
  { name: 'Rimple & Harpreet', role: 'Bridal Embroidery' },
  { name: 'Anamika Khanna', role: 'Fusion Bridal' },
  { name: 'Rahul Mishra', role: 'Artisan Couture' },
  { name: 'Varun Bahl', role: 'Wedding Planning' },
]

const PLANNERS = [
  { name: 'Dream Weaver Events', role: 'Luxury Planner' },
  { name: 'The Wedding Co.', role: 'Destination Weddings' },
  { name: 'Shaadi Squad', role: 'Full-Service Planning' },
  { name: 'Wedniksha', role: 'Premium Decor' },
  { name: 'Ferns N Petals', role: 'Floral Design' },
  { name: 'I Do Weddings', role: 'Curated Events' },
  { name: 'Vivaah Luxury', role: 'Royal Celebrations' },
  { name: 'My Wedding Sutra', role: 'Expert Coordination' },
  { name: 'Storiyaan', role: 'Cinematic Weddings' },
  { name: 'WeddingWire India', role: 'Venue & Vendors' },
  { name: 'BigDay Celebrations', role: 'Grand Events' },
  { name: 'EliteWeds', role: 'Bespoke Planning' },
]

// Duplicate for seamless infinite loop
const TRACK1 = [...DESIGNERS, ...DESIGNERS]
const TRACK2 = [...PLANNERS, ...PLANNERS]

function Dot() {
  return (
    <span aria-hidden="true" style={{
      display: 'inline-block',
      width: 4, height: 4,
      borderRadius: '50%',
      background: '#C6A15B',
      margin: '0 28px',
      flexShrink: 0,
      verticalAlign: 'middle',
      opacity: 0.5,
    }} />
  )
}

function MarqueeItem({ name, role }) {
  return (
    <span className="flex items-center gap-3 flex-shrink-0" style={{ padding: '0 4px' }}>
      <span style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '0.92rem',
        fontWeight: 500,
        color: '#4A1F2A',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
      }}>
        {name}
      </span>
      <span style={{
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontSize: '0.6rem',
        fontWeight: 400,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: '#B98289',
        whiteSpace: 'nowrap',
      }}>
        {role}
      </span>
      <Dot />
    </span>
  )
}

export default function DesignersMarquee() {
  const reduced = useReducedMotion()

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: '#F7F3EE',
        borderTop: '1px solid rgba(198,161,91,0.18)',
        borderBottom: '1px solid rgba(198,161,91,0.18)',
        padding: '0',
      }}
      aria-label="Featured designers and wedding planners"
    >
      {/* Row 1 — designers scroll left */}
      <div style={{
        borderBottom: '1px solid rgba(198,161,91,0.1)',
        padding: '14px 0',
        overflow: 'hidden',
      }}>
        {/* Fade masks */}
        <div aria-hidden="true" style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
          background: 'linear-gradient(to right, #F7F3EE, transparent)',
          pointerEvents: 'none',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
          background: 'linear-gradient(to left, #F7F3EE, transparent)',
          pointerEvents: 'none',
        }} />

        <div
          className={reduced ? 'flex' : 'marquee-track'}
          style={reduced ? { overflow: 'hidden', flexWrap: 'wrap', gap: 12, padding: '0 16px' } : {}}
        >
          {TRACK1.map((d, i) => (
            <MarqueeItem key={`d1-${i}`} name={d.name} role={d.role} />
          ))}
        </div>
      </div>

      {/* Row 2 — planners scroll right */}
      <div style={{ padding: '14px 0', overflow: 'hidden', position: 'relative' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
          background: 'linear-gradient(to right, #F7F3EE, transparent)',
          pointerEvents: 'none',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
          background: 'linear-gradient(to left, #F7F3EE, transparent)',
          pointerEvents: 'none',
        }} />

        <div
          className={reduced ? 'flex' : 'marquee-track-rev'}
          style={reduced ? { overflow: 'hidden', flexWrap: 'wrap', gap: 12, padding: '0 16px' } : {}}
        >
          {TRACK2.map((p, i) => (
            <MarqueeItem key={`p2-${i}`} name={p.name} role={p.role} />
          ))}
        </div>
      </div>
    </section>
  )
}
