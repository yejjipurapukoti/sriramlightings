import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useIsMobile } from '../../hooks/useMediaQuery'

export default function CustomCursor() {
  const reduced  = useReducedMotion()
  const isMobile = useIsMobile()
  const dotRef   = useRef(null)
  const ringRef  = useRef(null)
  const pos      = useRef({ x: -100, y: -100 })
  const ring     = useRef({ x: -100, y: -100 })
  const raf      = useRef(null)
  const [hovered,  setHovered]  = useState(false)
  const [visible,  setVisible]  = useState(false)

  useEffect(() => {
    if (isMobile || reduced) return

    const onMove  = (e) => { pos.current = { x: e.clientX, y: e.clientY }; if (!visible) setVisible(true) }
    const onOver  = (e) => { if (e.target.closest('button,a,[role="button"]')) setHovered(true) }
    const onOut   = () => setHovered(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    const animate = () => {
      const ease = 0.11
      ring.current.x += (pos.current.x - ring.current.x) * ease
      ring.current.y += (pos.current.y - ring.current.y) * ease
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px,${pos.current.y - 4}px)`
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${ring.current.x - 19}px,${ring.current.y - 19}px)`
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(raf.current)
    }
  }, [isMobile, reduced])

  if (isMobile || reduced) return null

  return (
    <>
      <div ref={dotRef} aria-hidden="true" style={{
        position: 'fixed', top: 0, left: 0, width: 8, height: 8,
        borderRadius: '50%', background: '#4A1F2A',
        pointerEvents: 'none', zIndex: 9999,
        opacity: visible ? 1 : 0, transition: 'opacity 0.3s',
        willChange: 'transform',
      }} />
      <div ref={ringRef} aria-hidden="true" style={{
        position: 'fixed', top: 0, left: 0,
        width: hovered ? 46 : 38, height: hovered ? 46 : 38,
        marginLeft: hovered ? -4 : 0, marginTop: hovered ? -4 : 0,
        borderRadius: '50%',
        border: `1px solid rgba(74,31,42,${hovered ? 0.6 : 0.35})`,
        pointerEvents: 'none', zIndex: 9998,
        opacity: visible ? 1 : 0,
        transition: 'width 0.3s cubic-bezier(0.22,1,0.36,1), height 0.3s cubic-bezier(0.22,1,0.36,1), opacity 0.3s, border-color 0.3s',
        willChange: 'transform',
      }} />
    </>
  )
}
