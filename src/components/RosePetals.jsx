import React, { useMemo } from 'react'

const PETALS = ['🌸', '🌺', '🌹', '🌷']

export default function RosePetals({ count = 18 }) {
  const petals = useMemo(() => (
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 20 + 14,
      duration: Math.random() * 6 + 7,
      delay: Math.random() * 10,
      emoji: PETALS[Math.floor(Math.random() * PETALS.length)],
      rotation: Math.random() * 360,
    }))
  ), [count])

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
      {petals.map(p => (
        <div
          key={p.id}
          className="absolute select-none"
          style={{
            left: `${p.left}%`,
            top: '-5%',
            fontSize: `${p.size}px`,
            animation: `petalFall ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
            filter: 'drop-shadow(0 2px 8px rgba(183,110,121,0.4))',
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  )
}
