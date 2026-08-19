import { useState, useEffect } from 'react'

export function useScroll() {
  const [scrollY, setScrollY] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [direction, setDirection] = useState('down')
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    let lastY = 0

    const handleScroll = () => {
      const y = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollY(y)
      setScrollProgress(total > 0 ? y / total : 0)
      setDirection(y > lastY ? 'down' : 'up')
      setIsAtTop(y < 10)
      lastY = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { scrollY, scrollProgress, direction, isAtTop }
}
