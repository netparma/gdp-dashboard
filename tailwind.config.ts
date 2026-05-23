import type { Config } from 'tailwindcss'

const config: Config = {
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
        surface: '#F2F4F7',
        dark: '#1A2332',
        'text-base': '#1A2332',
        'text-muted': '#5C6B7A',
        border: '#D8DEE8',
        success: '#2A7D4F',
        warning: '#D97706',
        error: '#C0392B',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'IBM Plex Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(32px, 5vw, 52px)', { lineHeight: '1.1', fontWeight: '700' }],
        'section': ['36px', { lineHeight: '1.2', fontWeight: '700' }],
        'card-title': ['22px', { lineHeight: '1.3', fontWeight: '600' }],
        'body': ['17px', { lineHeight: '1.65' }],
        'caption': ['12px', { lineHeight: '1.5' }],
      },
      maxWidth: {
        'container': '1280px',
      },
      borderRadius: {
        'card': '8px',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(30,58,95,0.08)',
        'card-hover': '0 8px 32px rgba(30,58,95,0.14)',
      },
      spacing: {
        'section-y': '96px',
        'section-y-mobile': '64px',
        'card': '28px',
      },
    },
  },
  plugins: [],
}

export default config
