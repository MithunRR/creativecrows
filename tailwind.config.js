/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Near-black futuristic canvas
        night: {
          950: '#070709',
          900: '#0c0c11',
          850: '#101018',
          800: '#15151f',
          700: '#1d1d2a',
          600: '#2a2a3a',
        },
        // Warm neutral charcoal (panels, footer)
        charcoal: {
          950: '#0d0d0f',
          900: '#141417',
          800: '#1d1d21',
          700: '#2a2a30',
          600: '#3a3a42',
        },
        // Brand orange — from the Creative Crows phoenix logo
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f57c00',
          600: '#ea6a00',
          700: '#c2540a',
          800: '#9a4310',
          900: '#7c3811',
        },
        // Warm gold accent (lighter wing tones)
        accent: {
          400: '#fcd34d',
          500: '#fbbf24',
          600: '#f59e0b',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', '"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #fbbf24 0%, #f97316 45%, #ea580c 100%)',
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(249,115,22,0.18), transparent 55%)',
        'mesh':
          'radial-gradient(at 20% 20%, rgba(249,115,22,0.18) 0px, transparent 50%), radial-gradient(at 80% 10%, rgba(251,191,36,0.12) 0px, transparent 50%), radial-gradient(at 70% 80%, rgba(234,88,12,0.14) 0px, transparent 50%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(249,115,22,0.5)',
        'glow-lg': '0 0 80px -16px rgba(249,115,22,0.55)',
        card: '0 12px 40px -16px rgba(0,0,0,0.7)',
        'card-hover': '0 24px 60px -20px rgba(249,115,22,0.35)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'marquee-reverse': 'marquee-reverse var(--marquee-duration, 40s) linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.5s infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
