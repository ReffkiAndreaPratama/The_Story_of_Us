import React, { useState, useEffect, useCallback } from 'react'

const HEARTS = ['❤️', '💖', '💕', '💗', '💓', '🌹', '✨', '💫']

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  const addHeart = useCallback((e) => {
    const id = Date.now() + Math.random()
    const emoji = HEARTS[Math.floor(Math.random() * HEARTS.length)]
    const drift = (Math.random() - 0.5) * 80
    setHearts(prev => [
      ...prev,
      { id, x: e.clientX, y: e.clientY, emoji, drift }
    ])
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== id))
    }, 2100)
  }, [])

  useEffect(() => {
    window.addEventListener('click', addHeart)
    return () => window.removeEventListener('click', addHeart)
  }, [addHeart])

  return (
    <>
      {hearts.map(h => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: h.x,
            top: h.y,
            '--drift': `${h.drift}px`,
            fontSize: `${Math.random() * 16 + 18}px`,
          }}
        >
          {h.emoji}
        </div>
      ))}
    </>
  )
}
