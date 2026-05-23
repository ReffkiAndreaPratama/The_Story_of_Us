/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rose-gold': '#B76E79',
        'rose-gold-light': '#D4919E',
        'rose-gold-dark': '#8B4A55',
        'champagne': '#F7E7CE',
        'champagne-dark': '#E8C99A',
        'cream': '#FFF8F0',
        'warm-black': '#1A0A0A',
        'warm-dark': '#120808',
        'blush': '#FFB6C1',
        'petal': '#FADADD',
        'gold': '#D4AF37',
        'gold-light': '#F0D060',
        'gold-dark': '#A08020',
        'wine': '#722F37',
      },
      fontFamily: {
        'cormorant': ['"Cormorant Garamond"', 'serif'],
        'playfair': ['"Playfair Display"', 'serif'],
        'lato': ['Lato', 'sans-serif'],
        'dancing': ['"Dancing Script"', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'petal-fall': 'petalFall 8s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'particle-float': 'particleFloat 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10%) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(183, 110, 121, 0.4), 0 0 40px rgba(183, 110, 121, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(183, 110, 121, 0.8), 0 0 80px rgba(183, 110, 121, 0.4)' },
        },
        particleFloat: {
          '0%': { transform: 'translateY(100vh) translateX(0px)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-100px) translateX(50px)', opacity: '0' },
        },
      },
      backgroundImage: {
        'romantic-gradient': 'linear-gradient(135deg, #1A0A0A 0%, #2D1520 30%, #1A0A0A 60%, #0D0508 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.3) 50%, transparent 100%)',
        'rose-glow': 'radial-gradient(ellipse at center, rgba(183,110,121,0.3) 0%, transparent 70%)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(212, 175, 55, 0.4)',
        'rose-glow': '0 0 30px rgba(183, 110, 121, 0.5)',
        'inner-glow': 'inset 0 0 30px rgba(183, 110, 121, 0.1)',
      }
    },
  },
  plugins: [],
}
