import React, { useEffect, useState, useRef } from 'react'

export default function CursorTrail() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const posRef  = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top  = e.clientY + 'px'
      }
    }

    let raf
    const lerp = (a, b, t) => a + (b - a) * t
    const animate = () => {
      ringPos.current.x = lerp(ringPos.current.x, posRef.current.x, 0.12)
      ringPos.current.y = lerp(ringPos.current.y, posRef.current.y, 0.12)
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + 'px'
        ringRef.current.style.top  = ringPos.current.y + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    const onEnter = () => setHovering(true)
    const onLeave = () => setHovering(false)

    document.querySelectorAll('button, a, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{
          width:  hovering ? '12px' : '8px',
          height: hovering ? '12px' : '8px',
          background: hovering ? '#B76E79' : '#D4AF37',
          transition: 'width 0.2s, height 0.2s, background 0.3s',
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          width:  hovering ? '56px' : '36px',
          height: hovering ? '56px' : '36px',
          borderColor: hovering ? 'rgba(183,110,121,0.9)' : 'rgba(212,175,55,0.5)',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s',
        }}
      />
    </>
  )
}
