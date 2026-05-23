/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A5F',
        secondary: '#0F4C5C',
        accent: '#F4A261',
        'bg-base': '#F2F4F7',
        'text-primary': '#1A2332',
        'text-secondary': '#5C6B7A',
        border: '#D8DEE8',
        success: '#2A7D4F',
        warning: '#D97706',
        danger: '#C0392B',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['52px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'hero-mobile': ['32px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'section': ['36px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'section-mobile': ['28px', { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '600' }],
        'card-title': ['22px', { lineHeight: '1.3', fontWeight: '600' }],
        'card-title-mobile': ['18px', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['15px', { lineHeight: '1.6', fontWeight: '400' }],
        'technical': ['14px', { lineHeight: '1.5', fontWeight: '500', fontFamily: 'var(--font-ibm-plex-mono)' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '400' }],
        'eyebrow': ['11px', { lineHeight: '1.4', fontWeight: '600', letterSpacing: '0.08em' }],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #1E3A5F 0%, #0F4C5C 100%)',
        'gradient-hero-overlay': 'linear-gradient(to bottom, rgba(15,30,50,0.75) 0%, rgba(15,30,50,0.55) 100%)',
        'gradient-hero-side': 'linear-gradient(135deg, rgba(15,30,50,0.82) 0%, rgba(15,76,92,0.65) 100%)',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(30,58,95,0.08)',
        'card-elevated': '0 8px 32px rgba(30,58,95,0.14)',
        'card-hover': '0 8px 24px rgba(30,58,95,0.18)',
        'mockup': '0 24px 64px rgba(0,0,0,0.4)',
        'header': '0 1px 8px rgba(30,58,95,0.08)',
      },
      borderRadius: {
        'card': '8px',
        'pill': '20px',
        'badge': '6px',
      },
      maxWidth: {
        'container': '1280px',
      },
      animation: {
        'pulse-dot': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'shimmer': 'shimmer 1.5s infinite',
        'count-up': 'countUp 1.2s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        countUp: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
      },
    },
  },
  plugins: [],
}
