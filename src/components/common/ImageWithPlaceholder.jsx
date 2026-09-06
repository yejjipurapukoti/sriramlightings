import { useState } from 'react'

/**
 * ImageWithPlaceholder
 * 
 * - Tries `src` (real local photo) first
 * - Falls back to `fallback` (Unsplash) if src fails
 * - Shows CSS shimmer while loading
 * - Shows elegant SVG placeholder if both fail
 * - Supports objectPosition to frame photos nicely
 */
export default function ImageWithPlaceholder({
  src,
  fallback,
  alt = '',
  className = '',
  style = {},
  objectFit = 'cover',
  objectPosition = 'center',
  aspectRatio,
  eager = false,
}) {
  const [current,    setCurrent]    = useState(src)
  const [loaded,     setLoaded]     = useState(false)
  const [allFailed,  setAllFailed]  = useState(false)

  const handleError = () => {
    if (current === src && fallback && fallback !== src) {
      // first attempt failed — silently switch to fallback
      setCurrent(fallback)
      setLoaded(false)
    } else {
      setAllFailed(true)
    }
  }

  const wrapStyle = {
    position: 'relative',
    overflow: 'hidden',
    width:    '100%',
    height:   '100%',
    ...(aspectRatio ? { aspectRatio } : {}),
    ...style,
  }

  return (
    <div style={wrapStyle}>

      {/* ── Shimmer while loading ─────────────────────────────── */}
      {!loaded && !allFailed && (
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 10,
          background: '#EDE5DC', overflow: 'hidden',
        }}>
          <ShimmerCSS />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg,transparent 0%,rgba(247,243,238,0.85) 50%,transparent 100%)',
            animation: 'sl_sweep 1.6s ease-in-out infinite',
          }} />
          {/* Centred brand mark */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 8,
          }}>
            <FloralMark size={38} />
            <span style={{
              fontFamily: 'Plus Jakarta Sans,sans-serif',
              fontSize: '0.5rem', letterSpacing: '0.22em',
              textTransform: 'uppercase', color: 'rgba(74,31,42,0.38)',
              whiteSpace: 'nowrap',
            }}>
              Sriram Lightings
            </span>
          </div>
        </div>
      )}

      {/* ── Both-failed placeholder ───────────────────────────── */}
      {allFailed && (
        <div aria-label="Image unavailable" style={{
          position: 'absolute', inset: 0, zIndex: 10,
          background: 'linear-gradient(135deg,#EDE5DC,#F7F3EE)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 12,
        }}>
          <FloralMark size={52} opacity={0.45} />
          <p style={{ fontFamily: 'Cormorant Garamond,serif',
            fontSize: '1rem', fontWeight: 400, letterSpacing: '0.05em',
            color: 'rgba(74,31,42,0.5)' }}>
            Sriram Lightings
          </p>
          <p style={{ fontFamily: 'Plus Jakarta Sans,sans-serif',
            fontSize: '0.5rem', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: 'rgba(74,31,42,0.3)' }}>
            Garividi · Vizianagaram
          </p>
        </div>
      )}

      {/* ── Actual image ─────────────────────────────────────── */}
      {!allFailed && (
        <img
          key={current}
          src={current}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={eager ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={className}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit,
            objectPosition,
            display: 'block',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
        />
      )}
    </div>
  )
}

/* ── CSS keyframe injected once ──────────────────────────────────────────── */
let _injected = false
function ShimmerCSS() {
  if (_injected) return null
  _injected = true
  return (
    <style>{`
      @keyframes sl_sweep {
        0%   { transform: translateX(-100%); }
        100% { transform: translateX(200%);  }
      }
    `}</style>
  )
}

/* ── Floral mark — all SVG attrs use computed numbers, never calc/% ─────── */
function FloralMark({ size = 44, opacity = 0.65 }) {
  const c  = +(size / 2).toFixed(1)
  const ry = +(size * 0.28).toFixed(1)
  const rx = +(size * 0.09).toFixed(1)
  const r  = +(size * 0.14).toFixed(1)
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      fill="none" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
        <ellipse key={a} cx={c} cy={c} rx={rx} ry={ry}
          fill="#B98289"
          opacity={+(opacity * 0.55).toFixed(2)}
          transform={`rotate(${a} ${c} ${c})`} />
      ))}
      <circle cx={c} cy={c} r={r}
        fill="#C6A15B" opacity={+opacity.toFixed(2)} />
    </svg>
  )
}
