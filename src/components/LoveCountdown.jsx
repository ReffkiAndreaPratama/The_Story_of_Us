import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Set your "first day together" here
const ANNIVERSARY_DATE = new Date('2023-02-14T00:00:00')

function getElapsed(from) {
  const now  = new Date()
  const diff = Math.max(0, now - from)
  const totalSeconds = Math.floor(diff / 1000)
  const seconds = totalSeconds % 60
  const totalMinutes = Math.floor(totalSeconds / 60)
  const minutes = totalMinutes % 60
  const totalHours = Math.floor(totalMinutes / 60)
  const hours = totalHours % 24
  const days  = Math.floor(totalHours / 24)
  return { days, hours, minutes, seconds }
}

function DigitCard({ value, label }) {
  return (
    <motion.div
      className="countdown-digit"
      whileInView={{ scale: [0.9, 1.05, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div
        className="font-display text-5xl md:text-6xl font-light mb-2 text-gradient-gold leading-none"
        style={{
          fontVariantNumeric: 'tabular-nums',
          minWidth: '2ch',
          display: 'inline-block',
          textAlign: 'center',
        }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div className="font-inter text-xs uppercase tracking-widest text-rose-gold opacity-70">
        {label}
      </div>
    </motion.div>
  )
}

export default function LoveCountdown() {
  const [elapsed, setElapsed] = useState(getElapsed(ANNIVERSARY_DATE))

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed(ANNIVERSARY_DATE)), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="countdown"
      className="section-base py-28"
      style={{
        background: 'linear-gradient(180deg, #1A0A0A 0%, #0D0508 50%, #1A0A0A 100%)',
      }}
    >
      {/* Background glow orb */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.07) 0%, transparent 60%)',
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto w-full px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1 }}
        >
          <p className="font-inter text-xs uppercase tracking-[0.4em] text-gold opacity-70 mb-4">
            ✦ Time Together ✦
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-cream font-light mb-4">
            Every Moment With You
          </h2>
          <p
            className="font-script text-2xl text-champagne mb-12 opacity-80"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            "You have been my favorite adventure"
          </p>
        </motion.div>

        {/* Countdown box */}
        <motion.div
          className="glass-gold rounded-3xl p-10 md:p-14 relative overflow-hidden"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            boxShadow: '0 0 60px rgba(212,175,55,0.15), 0 0 120px rgba(212,175,55,0.05), inset 0 0 40px rgba(212,175,55,0.04)',
          }}
        >
          {/* Gold corner accents */}
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-gold opacity-30 text-xl`}>✦</div>
          ))}

          {/* Since label */}
          <p className="font-inter text-xs uppercase tracking-[0.3em] text-gold opacity-60 mb-8">
            Since February 14, 2023 — We Have Been Together For
          </p>

          {/* Digits */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8">
            <DigitCard value={elapsed.days}    label="Days"    />
            <div className="flex items-center pb-6">
              <span className="text-gold text-3xl opacity-40 font-light">:</span>
            </div>
            <DigitCard value={elapsed.hours}   label="Hours"   />
            <div className="flex items-center pb-6">
              <span className="text-gold text-3xl opacity-40 font-light">:</span>
            </div>
            <DigitCard value={elapsed.minutes} label="Minutes" />
            <div className="flex items-center pb-6">
              <span className="text-gold text-3xl opacity-40 font-light">:</span>
            </div>
            <DigitCard value={elapsed.seconds} label="Seconds" />
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gold border-opacity-15">
            {[
              { value: elapsed.days, label: 'Days of smiles' },
              { value: Math.floor(elapsed.days * 24), label: 'Hours of warmth' },
              { value: elapsed.days * 1440, label: 'Minutes of love' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-display text-xl md:text-2xl text-gradient-gold font-light">
                  {stat.value.toLocaleString()}
                </p>
                <p className="font-inter text-xs text-champagne opacity-50 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom quote */}
        <motion.p
          className="font-cormorant italic text-xl text-champagne opacity-60 mt-10"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          "And I would choose you again — a thousand times over."
        </motion.p>
      </div>
    </section>
  )
}
