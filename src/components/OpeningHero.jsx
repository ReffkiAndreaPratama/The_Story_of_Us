import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import ParticleBackground from './ParticleBackground'

export default function OpeningHero({ onStart, started }) {
  const sectionRef = useRef(null)

  const scrollToNext = () => {
    onStart()
    setTimeout(() => {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
    }, 100)
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 40%, #3D1A28 0%, #1A0A0A 40%, #0D0508 70%, #1A0A0A 100%)',
      }}
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(183,110,121,0.18) 0%, transparent 70%)',
            top: '10%', left: '-10%',
          }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)',
            top: '40%', right: '-8%',
          }}
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(183,110,121,0.12) 0%, transparent 70%)',
            bottom: '10%', left: '30%',
          }}
          animate={{ x: [0, 30, 0], y: [0, -50, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Particles */}
      <ParticleBackground count={50} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
          className="text-7xl md:text-8xl mb-8 inline-block"
          style={{ filter: 'drop-shadow(0 0 30px rgba(212,175,55,0.6))' }}
        >
          <motion.span
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block"
          >
            💍
          </motion.span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.25em' }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="font-inter text-rose-gold-light text-xs md:text-sm uppercase tracking-[0.3em] mb-6"
        >
          ✦ A Story Written by Fate ✦
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-6"
          style={{ lineHeight: 1.1 }}
        >
          <span className="text-cream block">I Have Something</span>
          <span className="text-gradient-champagne block mt-1">Special For You</span>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 2 }}
            className="inline-block ml-3"
          >
            💖
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="font-cormorant italic text-champagne text-xl md:text-2xl font-light mb-16 opacity-80"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          "A story written by fate, time, and love."
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2, duration: 1.2 }}
          className="section-divider mb-12"
        />

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <motion.button
            id="start-story-btn"
            onClick={scrollToNext}
            className="btn-primary animate-glow-pulse"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Start Our Story ✨</span>
          </motion.button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-inter text-xs text-rose-gold opacity-60 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-rose-gold to-transparent"
          />
        </motion.div>
      </div>

      {/* Corner decorations */}
      {['top-8 left-8', 'top-8 right-8', 'bottom-8 left-8', 'bottom-8 right-8'].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos} text-2xl opacity-30`}
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }}
        >
          ✦
        </motion.div>
      ))}
    </section>
  )
}
