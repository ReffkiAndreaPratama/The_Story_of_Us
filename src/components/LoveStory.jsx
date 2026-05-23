import React from 'react'
import { motion } from 'framer-motion'

const STORY_ITEMS = [
  {
    id: 1,
    emoji: '🌟',
    date: 'The Day Everything Changed',
    title: 'First Time I Saw You',
    desc: 'The moment I first laid eyes on you, time seemed to pause. The world grew quieter, and all I could see was you — radiant, captivating, and completely unaware of the storm you started in my heart.',
    quote: '"Some people arrive and make such a beautiful impact on your life, you can barely remember what life was like without them."',
    color: '#B76E79',
  },
  {
    id: 2,
    emoji: '💬',
    date: 'Our First Words',
    title: 'The First Conversation',
    desc: 'I remember being terrified to say the wrong thing. But somehow, talking to you felt like coming home. Every laugh, every pause, every shared silence — I wanted it to never end.',
    quote: '"The best conversations are the ones that leave you wanting to say so much more."',
    color: '#D4AF37',
  },
  {
    id: 3,
    emoji: '😂',
    date: 'When Everything Felt Light',
    title: 'The First Laugh Together',
    desc: 'Your laugh — God, your laugh. The way your eyes crinkle at the corners, the way you throw your head back without a care in the world. That is when I knew I wanted to spend forever making you smile.',
    quote: '"Laughter is the shortest distance between two souls."',
    color: '#B76E79',
  },
  {
    id: 4,
    emoji: '🌹',
    date: 'A Memory I Treasure',
    title: 'Our First Date',
    desc: 'I was nervous all day. But the moment you arrived — looking like a dream I was afraid to wake from — every worry dissolved. We talked until the world forgot about us. I forgot about everything except you.',
    quote: '"That night, I fell in love with you all over again."',
    color: '#D4AF37',
  },
  {
    id: 5,
    emoji: '🌙',
    date: 'Every Moment Since',
    title: 'Unforgettable Moments',
    desc: 'Late-night talks under the stars. Random adventures that became our best memories. The way you reach for my hand. The way you look at me like I am enough — like I am more than enough. Every single moment with you has been my favorite.',
    quote: '"In your arms, I have found my forever home."',
    color: '#B76E79',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

export default function LoveStory() {
  return (
    <section
      id="love-story"
      className="section-base py-24"
      style={{
        background: 'linear-gradient(180deg, #0D0508 0%, #1A0A0A 30%, #150A10 70%, #0D0508 100%)',
      }}
    >
      {/* Section heading */}
      <motion.div
        className="text-center mb-20 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <p className="font-inter text-xs uppercase tracking-[0.4em] text-rose-gold mb-4 opacity-70">
          ✦ Our Journey ✦
        </p>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-cream font-light">
          The Story of
          <span className="text-gradient-champagne ml-3">Us</span>
        </h2>
        <div className="section-divider mt-6" />
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto w-full z-10">
        {/* Center line (desktop) */}
        <div className="hidden md:block timeline-line" />

        <div className="flex flex-col gap-16 md:gap-20">
          {STORY_ITEMS.map((item, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={item.id}
                className={`flex flex-col md:flex-row items-center gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Card */}
                <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="romantic-card p-8 md:p-10 relative overflow-hidden">
                    {/* Glow accent */}
                    <div
                      className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
                      style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }}
                    />

                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                      <span className="text-3xl">{item.emoji}</span>
                      <span className="font-inter text-xs text-rose-gold tracking-widest uppercase opacity-70">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl text-champagne font-semibold mb-4">
                      {item.title}
                    </h3>

                    <p className="font-lato text-cream text-base leading-relaxed opacity-80 mb-6">
                      {item.desc}
                    </p>

                    <blockquote
                      className="font-script text-lg italic"
                      style={{ color: item.color, fontFamily: "'Dancing Script', cursive" }}
                    >
                      {item.quote}
                    </blockquote>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="flex-shrink-0 relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                    style={{
                      background: `radial-gradient(circle, ${item.color} 0%, rgba(26,10,10,0.9) 70%)`,
                      border: `2px solid ${item.color}`,
                      boxShadow: `0 0 20px ${item.color}60, 0 0 40px ${item.color}20`,
                    }}
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {item.emoji}
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
