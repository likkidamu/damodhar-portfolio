'use client'

import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 20}px, ${ring.current.y - 20}px)`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    const onEnterLink = () => {
      if (ringRef.current) ringRef.current.style.transform += ' scale(1.8)'
      if (ringRef.current) ringRef.current.style.borderColor = '#8b5cf6'
    }
    const onLeaveLink = () => {
      if (ringRef.current) ringRef.current.style.borderColor = '#00d4ff'
    }

    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(animate)

    const links = document.querySelectorAll('a, button')
    links.forEach(l => { l.addEventListener('mouseenter', onEnterLink); l.addEventListener('mouseleave', onLeaveLink) })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent z-[9999] pointer-events-none"
        style={{ willChange: 'transform' }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-accent z-[9998] pointer-events-none transition-[border-color] duration-200"
        style={{ willChange: 'transform', opacity: 0.6 }}
      />
    </>
  )
}
