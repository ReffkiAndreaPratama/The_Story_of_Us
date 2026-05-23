import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const LETTER_TEXT = `My dearest love,

There are moments in life that define you — that carve themselves so deeply into your soul, you can barely remember who you were before them. You are that moment for me.

From the very first time I saw you, something inside me shifted. You were like the answer to a question I didn't even know I was asking. In your presence, the world feels softer, warmer, and endlessly more beautiful.

Every morning I wake up grateful that fate was kind enough to bring you into my story. You have filled my days with laughter I didn't know I was capable of, and shown me a tenderness I thought only existed in the movies I used to watch alone.

You are my calm in every storm. My joy in ordinary moments. My home in the chaos of life.

I don't know what I did to deserve someone like you — someone who sees all of me and still chooses to stay. But I promise you this: for as long as I live, I will spend every single day making sure you know how cherished, adored, and deeply loved you truly are.

You are my greatest story. My most beautiful chapter. And I want nothing more than to keep writing this story with you — forever.

With all the love my heart can hold,`

export default function EmotionalMessage() {
  const [displayed, setDisplayed]   = useState('')
  const [started,   setStarted]     = useState(false)
  const [finished,  setFinished]    = useState(false)
  const sectionRef = useRef(null)
  const idxRef     = useRef(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started || finished) return

    intervalRef.current = setInterval(() => {
      if (idxRef.current < LETTER_TEXT.length) {
        setDisplayed(LETTER_TEXT.slice(0, idxRef.current + 1))
        idxRef.current++
      } else {
        clearInterval(intervalRef.current)
        setFinished(true)
      }
    }, 22)

    return () => clearInterval(intervalRef.current)
  }, [started, finished])

  const lines = displayed.split('\n')

  return (
    <section
      ref={sectionRef}
      id="message"
      className="section-base py-28"
      style={{
        background: 'linear-gradient(180deg, #1A0A0A 0%, #0D0508 30%, #120810 70%, #1A0A0A 100%)',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 60% 40%, rgba(183,110,121,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto w-full px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1 }}
        >
          <p className="font-inter text-xs uppercase tracking-[0.4em] text-rose-gold mb-4 opacity-70">
            ✦ From My Heart ✦
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-cream font-light">
            My Heart To
            <span className="text-gradient-rose ml-3">You</span>
            <span className="ml-2">💌</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Letter card */}
        <motion.div
          className="love-letter p-8 md:p-12 relative"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            boxShadow: '0 0 60px rgba(183,110,121,0.1), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Wax seal decoration */}
          <div
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg"
            style={{ background: 'linear-gradient(135deg, #B76E79, #8B4A55)', border: '2px solid rgba(212,175,55,0.3)' }}
          >
            💌
          </div>

          {/* Letter content */}
          <div
            className="font-lato text-cream text-base md:text-lg leading-relaxed tracking-wide"
            style={{ minHeight: '400px' }}
          >
            {lines.map((line, i) => (
              <React.Fragment key={i}>
                {line === '' ? <br /> : (
                  <p
                    className={`mb-0 ${i === 0 ? 'font-display text-2xl text-champagne mb-6 italic' : ''} ${i === lines.length - 1 && line.startsWith('With') ? 'mt-6 italic text-rose-gold' : ''}`}
                    style={i === lines.length - 2 && finished ? { fontFamily: "'Dancing Script', cursive", fontSize: '1.4rem', color: '#D4AF37' } : {}}
                  >
                    {line}
                  </p>
                )}
              </React.Fragment>
            ))}

            {/* Blinking cursor */}
            {!finished && (
              <span
                className="inline-block w-0.5 h-5 bg-rose-gold ml-0.5 align-middle"
                style={{ animation: 'heartbeat 1s ease-in-out infinite' }}
              />
            )}
          </div>

          {/* Signature */}
          {finished && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-8 text-right"
            >
              <p
                className="text-3xl text-gradient-champagne"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                — Yours, Forever 💍
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom flowers */}
        <div className="text-center mt-12 text-4xl opacity-60 tracking-widest">
          🌹 ✦ 🌹 ✦ 🌹
        </div>
      </div>
    </section>
  )
}
