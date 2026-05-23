import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMusic, FiVolumeX, FiVolume2, FiPlay, FiPause } from 'react-icons/fi'

// We'll generate a simple piano-like audio using Web Audio API
// as a placeholder for actual music files
function createRomanticTone(ctx, freq, duration, gain = 0.15) {
  const osc = ctx.createOscillator()
  const gainNode = ctx.createGain()
  const convolver = ctx.createConvolver()

  osc.connect(gainNode)
  gainNode.connect(ctx.destination)

  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, ctx.currentTime)
  gainNode.gain.setValueAtTime(0, ctx.currentTime)
  gainNode.gain.linearRampToValueAtTime(gain, ctx.currentTime + 0.02)
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + duration)
}

// Simple melody notes (C major pentatonic - romantic feel)
const MELODY = [
  { freq: 261.63, delay: 0,   dur: 1.2 },
  { freq: 293.66, delay: 0.6, dur: 1.0 },
  { freq: 329.63, delay: 1.1, dur: 1.4 },
  { freq: 392.00, delay: 1.8, dur: 1.6 },
  { freq: 349.23, delay: 2.5, dur: 1.2 },
  { freq: 329.63, delay: 3.1, dur: 1.8 },
  { freq: 293.66, delay: 4.0, dur: 1.2 },
  { freq: 261.63, delay: 4.8, dur: 2.0 },
  { freq: 293.66, delay: 5.6, dur: 1.0 },
  { freq: 329.63, delay: 6.2, dur: 1.0 },
  { freq: 392.00, delay: 6.8, dur: 1.0 },
  { freq: 440.00, delay: 7.4, dur: 1.4 },
  { freq: 392.00, delay: 8.2, dur: 2.0 },
]

export default function MusicPlayer() {
  const [playing, setPlaying]   = useState(false)
  const [muted, setMuted]       = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [volume, setVolume]     = useState(0.4)
  const audioCtxRef = useRef(null)
  const gainRef     = useRef(null)
  const intervalRef = useRef(null)
  const rotRef      = useRef(0)
  const vinylRef    = useRef(null)

  const getCtx = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
      const masterGain = audioCtxRef.current.createGain()
      masterGain.gain.value = volume
      masterGain.connect(audioCtxRef.current.destination)
      gainRef.current = masterGain
    }
    return audioCtxRef.current
  }

  const playMelody = () => {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    const now = ctx.currentTime
    MELODY.forEach(({ freq, delay, dur }) => {
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(gainRef.current)
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0, now + delay)
      gain.gain.linearRampToValueAtTime(0.15, now + delay + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur)
      osc.start(now + delay)
      osc.stop(now + delay + dur + 0.1)

      // Harmonic overtone
      const osc2 = ctx.createOscillator()
      const g2   = ctx.createGain()
      osc2.connect(g2)
      g2.connect(gainRef.current)
      osc2.type = 'sine'
      osc2.frequency.value = freq * 2
      g2.gain.setValueAtTime(0, now + delay)
      g2.gain.linearRampToValueAtTime(0.04, now + delay + 0.05)
      g2.gain.exponentialRampToValueAtTime(0.001, now + delay + dur * 0.7)
      osc2.start(now + delay)
      osc2.stop(now + delay + dur)
    })
  }

  const togglePlay = () => {
    if (!playing) {
      playMelody()
      intervalRef.current = setInterval(playMelody, 9800)
      setPlaying(true)
    } else {
      clearInterval(intervalRef.current)
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    if (gainRef.current) {
      gainRef.current.gain.value = muted ? volume : 0
    }
    setMuted(!muted)
  }

  // Spin vinyl
  useEffect(() => {
    let raf
    const spin = () => {
      if (playing && !muted && vinylRef.current) {
        rotRef.current += 0.4
        vinylRef.current.style.transform = `rotate(${rotRef.current}deg)`
      }
      raf = requestAnimationFrame(spin)
    }
    spin()
    return () => cancelAnimationFrame(raf)
  }, [playing, muted])

  return (
    <motion.div
      className="music-player"
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, type: 'spring' }}
    >
      {/* Vinyl disc */}
      <div
        ref={vinylRef}
        className="vinyl-disc relative flex-shrink-0"
        style={{ transition: playing ? 'none' : 'transform 0.5s ease' }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-rose-gold" />
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <span className="font-display text-champagne text-sm tracking-wide">
          Romantic Piano
        </span>
        <span className="font-inter text-xs text-rose-gold-light opacity-70">
          {playing ? '♪ Playing...' : 'Paused'}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          id="music-play-btn"
          onClick={togglePlay}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: playing ? 'rgba(183,110,121,0.3)' : 'rgba(212,175,55,0.2)', border: '1px solid rgba(183,110,121,0.4)' }}
        >
          {playing ? <FiPause size={14} color="#F7E7CE" /> : <FiPlay size={14} color="#D4AF37" />}
        </button>

        <button
          id="music-mute-btn"
          onClick={toggleMute}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(183,110,121,0.2)' }}
        >
          {muted ? <FiVolumeX size={14} color="#B76E79" /> : <FiVolume2 size={14} color="#F7E7CE" />}
        </button>
      </div>
    </motion.div>
  )
}
