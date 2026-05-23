import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PHOTOS = [
  { id: 1, src: '/photos/photo1.png', caption: 'The First Moment', rotate: '-3deg', label: '💫 When Our Eyes Met' },
  { id: 2, src: '/photos/photo2.png', caption: 'Our First Date Night', rotate: '2.5deg', label: '🍷 Our First Date' },
  { id: 3, src: '/photos/photo3.png', caption: 'Golden Hour Together', rotate: '-2deg', label: '🌅 Walking Into Forever' },
  { id: 4, src: '/photos/photo4.png', caption: 'A Perfect Day', rotate: '3.5deg', label: '🌸 Our Perfect Afternoon' },
  { id: 5, src: '/photos/photo5.png', caption: 'Dancing Under Stars', rotate: '-1.5deg', label: '💃 Our Special Dance' },
  { id: 6, src: '/photos/photo6.png', caption: 'Forever in Your Hands', rotate: '2deg', label: '💍 The Promise' },
]

export default function MemoryGallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section
      id="gallery"
      className="section-base py-28"
      style={{
        background: 'linear-gradient(180deg, #0D0508 0%, #120810 40%, #1A0A0A 100%)',
      }}
    >
      {/* Heading */}
      <motion.div
        className="text-center mb-16 z-10 relative"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <p className="font-inter text-xs uppercase tracking-[0.4em] text-rose-gold mb-4 opacity-70">
          ✦ Captured Moments ✦
        </p>
        <h2 className="font-display text-5xl md:text-6xl text-cream font-light">
          Our Memory
          <span className="text-gradient-rose ml-3">Gallery</span>
        </h2>
        <p className="font-lato text-champagne opacity-50 mt-4 text-base max-w-md mx-auto">
          Every photograph holds a universe of feelings too precious to forget
        </p>
        <div className="section-divider mt-6" />
      </motion.div>

      {/* Grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 max-w-5xl mx-auto w-full px-4">
        {PHOTOS.map((photo, i) => (
          <motion.div
            key={photo.id}
            className="polaroid group"
            style={{ '--rotate': photo.rotate }}
            initial={{ opacity: 0, y: 60, rotate: photo.rotate }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelected(photo)}
          >
            <div className="overflow-hidden aspect-square">
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="mt-2 text-center">
              <p
                className="text-sm text-warm-dark font-medium"
                style={{ fontFamily: "'Dancing Script', cursive", color: '#3a1a1a', fontSize: '0.9rem' }}
              >
                {photo.caption}
              </p>
            </div>

            {/* Hover glow overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded"
              style={{
                background: 'linear-gradient(135deg, rgba(183,110,121,0.15) 0%, rgba(212,175,55,0.1) 100%)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-2xl w-full mx-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Polaroid large */}
              <div className="polaroid !transform-none">
                <img
                  src={selected.src}
                  alt={selected.caption}
                  className="w-full rounded"
                  style={{ maxHeight: '65vh', objectFit: 'cover' }}
                />
                <div className="mt-4 mb-2 text-center">
                  <p
                    className="text-xl font-medium"
                    style={{ fontFamily: "'Dancing Script', cursive", color: '#3a1a1a' }}
                  >
                    {selected.label}
                  </p>
                </div>
              </div>

              {/* Close button */}
              <button
                id="lightbox-close-btn"
                onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center text-champagne hover:scale-110 transition-transform"
                style={{ background: 'rgba(183,110,121,0.9)', border: '1px solid rgba(212,175,55,0.3)' }}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
