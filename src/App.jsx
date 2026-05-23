import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import './index.css'

import OpeningHero    from './components/OpeningHero'
import LoveStory      from './components/LoveStory'
import MemoryGallery  from './components/MemoryGallery'
import LoveCountdown  from './components/LoveCountdown'
import EmotionalMessage from './components/EmotionalMessage'
import ProposalSection  from './components/ProposalSection'
import MusicPlayer      from './components/MusicPlayer'
import CursorTrail      from './components/CursorTrail'
import FloatingHearts   from './components/FloatingHearts'
import RosePetals       from './components/RosePetals'
import StarField        from './components/StarField'

export default function App() {
  const [started, setStarted] = useState(false)
  const [loading, setLoading] = useState(true)

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Vignette overlay */}
      <div className="vignette" />

      {/* Global effects */}
      <StarField />
      <CursorTrail />
      <FloatingHearts />
      {started && <RosePetals />}

      {/* Music player (always visible after start) */}
      {started && <MusicPlayer />}

      {/* Loading screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
            style={{ background: 'radial-gradient(ellipse at center, #2D1520 0%, #1A0A0A 60%, #0D0508 100%)' }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="text-7xl mb-6 animate-heartbeat"
            >
              💍
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-display text-2xl text-champagne tracking-widest"
            >
              Preparing something special...
            </motion.div>
            {/* Loading bar */}
            <motion.div
              className="mt-8 w-48 h-0.5 bg-warm-dark rounded-full overflow-hidden"
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #B76E79, #D4AF37)' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="relative">
        <OpeningHero onStart={() => setStarted(true)} started={started} />
        {started && (
          <>
            <LoveStory />
            <MemoryGallery />
            <LoveCountdown />
            <EmotionalMessage />
            <ProposalSection />
          </>
        )}
      </main>
    </>
  )
}
