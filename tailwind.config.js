/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#050507',
          deep: '#020204',
          navy: '#080c17',
          surface: '#0b0e18',
          elevated: '#111524',
        },
        graphite: {
          DEFAULT: '#141724',
          light: '#1d2235',
          border: '#272c42',
        },
        stone: {
          DEFAULT: '#2f3247',
          light: '#494e6b',
          muted: '#6b728e',
        },
        silver: {
          DEFAULT: '#cbd5e1',
          muted: '#94a3b8',
          dim: '#64748b',
        },
        lavender: {
          DEFAULT: '#9d93b8',
          light: '#c4bce0',
          deep: '#5a5170',
        },
        portal: {
          DEFAULT: '#a855f7',
          glow: '#9333ea',
          electric: '#c084fc',
          deep: '#581c87',
          core: '#e9d5ff',
        },
        ether: {
          DEFAULT: '#3b82f6',
          muted: '#60a5fa',
          deep: '#1e3a8a',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#e5c76b',
          dim: '#8f7422',
        },
        ivory: {
          DEFAULT: '#fbf8f3',
          warm: '#ede8df',
          muted: '#b2aca6',
          dim: '#7c7670',
        },
      },
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        display: ['Syne', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.35em',
        monumental: '0.5em',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'portal-breathe': 'portalGlow 4s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        portalGlow: {
          '0%': { opacity: '0.45', filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.3))' },
          '100%': { opacity: '0.95', filter: 'drop-shadow(0 0 35px rgba(212, 175, 55, 0.45))' },
        },
      },
      boxShadow: {
        'portal-sm': '0 0 22px -6px rgba(168, 85, 247, 0.45)',
        'portal-lg': '0 0 55px -12px rgba(147, 51, 234, 0.5)',
        'portal-flare': '0 0 85px 8px rgba(168, 85, 247, 0.25)',
        'gold-sm': '0 0 20px -6px rgba(212, 175, 55, 0.35)',
        'stone-inset':
          'inset 0 1px 1px 0 rgba(255, 255, 255, 0.06), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
};
