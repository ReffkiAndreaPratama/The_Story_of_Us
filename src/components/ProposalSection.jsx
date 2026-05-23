import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import ParticleBackground from './ParticleBackground'

function fireConfetti() {
  const colors = ['#B76E79', '#D4AF37', '#FFB6C1', '#FADADD', '#F7E7CE', '#ffffff']

  // Multiple bursts
  const burst = (origin, angle) =>
    confetti({
      particleCount: 80,
      spread: 90,
      origin,
      colors,
      shapes: ['circle', 'square'],
      gravity: 0.8,
      scalar: 1.2,
      angle,
    })

  burst({ x: 0.1, y: 0.6 }, 60)
  burst({ x: 0.9, y: 0.6 }, 120)
  burst({ x: 0.5, y: 0.8 }, 90)

  setTimeout(() => {
    burst({ x: 0.2, y: 0.7 }, 70)
    burst({ x: 0.8, y: 0.7 }, 110)
  }, 400)

  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 180,
      origin: { x: 0.5, y: 0.4 },
      colors,
      startVelocity: 30,
      decay: 0.9,
      scalar: 1.5,
    })
  }, 800)
}

export default function ProposalSection() {
  const [answered,  setAnswered]  = useState(false)
  const [response,  setResponse]  = useState('')
  const [celebrating, setCelebrating] = useState(false)
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })

  const handleYes = useCallback((msg) => {
    setResponse(msg)
    setAnswered(true)
    setCelebrating(true)
    fireConfetti()
    // Continuous heart explosion
    let count = 0
    const id = setInterval(() => {
      confetti({
        particleCount: 20,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() * 0.6 + 0.1 },
        colors: ['#B76E79', '#FFB6C1', '#D4AF37', '#ff69b4'],
        shapes: ['circle'],
        gravity: 0.5,
        scalar: 0.8,
      })
      count++
      if (count > 15) clearInterval(id)
    }, 300)
  }, [])

  // "No" button runs away
  const handleNoHover = () => {
    setNoPos({
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 200,
    })
  }

  return (
    <section
      id="proposal"
      className="section-base py-28 min-h-screen"
      style={{
        background: 'radial-gradient(ellipse at center, #2D1520 0%, #1A0A0A 40%, #0D0508 70%, #1A0A0A 100%)',
      }}
    >
      {/* Particles */}
      <ParticleBackground count={80} />

      {/* Glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(183,110,121,0.15) 0%, transparent 60%)',
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6 w-full">

        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
            >
              {/* Ring icon */}
              <motion.div
                className="text-8xl md:text-9xl mb-10 block"
                animate={{
                  y: [0, -20, 0],
                  rotateZ: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.8)) drop-shadow(0 0 80px rgba(212,175,55,0.4))' }}
              >
                💍
              </motion.div>

              {/* Pre-heading */}
              <motion.p
                className="font-inter text-xs uppercase tracking-[0.5em] text-rose-gold opacity-70 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.5 }}
              >
                ✦ The Most Important Question ✦
              </motion.p>

              {/* Main question */}
              <motion.h2
                className="font-display text-5xl md:text-6xl lg:text-7xl text-cream font-light mb-6 leading-tight"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ lineHeight: 1.15 }}
              >
                Will You Be
                <span className="text-gradient-champagne block">Mine Forever?</span>
                <motion.span
                  className="inline-block"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💍
                </motion.span>
              </motion.h2>

              {/* Romantic sub text */}
              <motion.p
                className="font-cormorant italic text-xl md:text-2xl text-champagne opacity-70 mb-16 max-w-lg mx-auto"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.8 }}
              >
                "You are the poem I never knew how to write. The dream I didn't dare to dream. My forever — if you'll have me."
              </motion.p>

              {/* Divider */}
              <div className="section-divider mb-14" />

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <motion.button
                  id="proposal-yes-btn"
                  className="btn-yes relative overflow-hidden"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleYes('Yes!')}
                >
                  <span className="relative z-10">Yes ❤️</span>
                </motion.button>

                <motion.button
                  id="proposal-absolutely-yes-btn"
                  className="btn-yes-alt"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleYes('Absolutely Yes!')}
                >
                  Absolutely Yes 💖
                </motion.button>

                {/* The "No" button runs away */}
                <motion.button
                  id="proposal-no-btn"
                  className="font-inter text-xs text-warm-black opacity-20 hover:opacity-30 cursor-none"
                  style={{
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '30px',
                    fontSize: '0.7rem',
                  }}
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  onHoverStart={handleNoHover}
                  onClick={handleNoHover}
                >
                  Maybe...
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
              className="flex flex-col items-center"
            >
              {/* Hearts explosion */}
              <motion.div
                className="text-8xl md:text-9xl mb-8"
                animate={{
                  scale: [0, 1.4, 1.1, 1.2, 1],
                  rotateZ: [0, -10, 10, -5, 0],
                }}
                transition={{ duration: 1.5, times: [0, 0.3, 0.6, 0.8, 1] }}
              >
                💍❤️
              </motion.div>

              <motion.h2
                className="font-display text-5xl md:text-6xl text-gradient-champagne font-light mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {response === 'Absolutely Yes!'
                  ? 'You Said Absolutely Yes! 💖'
                  : 'You Said Yes! 💍'}
              </motion.h2>

              <motion.p
                className="font-cormorant italic text-2xl text-champagne opacity-80 mb-8 max-w-xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.9 }}
              >
                "This is the beginning of our forever story. You have made me the happiest person in the world."
              </motion.p>

              {/* Floating emoji burst */}
              <div className="flex gap-4 text-4xl">
                {['❤️','💖','✨','🌹','💍','🥂','💫','🌸'].map((e, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }}
                    transition={{
                      delay: 1.2 + i * 0.1,
                      y: { duration: 2, repeat: Infinity, delay: i * 0.3 }
                    }}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>

              <motion.div
                className="mt-14 glass rounded-2xl p-8 max-w-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <p
                  className="text-2xl text-gold"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Together. Forever. Always. 💍
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
