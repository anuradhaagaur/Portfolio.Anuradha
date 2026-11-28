/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cinema: {
          black: '#101010',
          deep: '#0a0a0a',
          charcoal: '#242321',
          surface: '#171615',
          elevated: '#1d1c1a',
        },
        ivory: {
          DEFAULT: '#F4F0E8',
          warm: '#EAE3D5',
          muted: '#A5A19A',
          dim: '#75716B',
        },
        champagne: {
          DEFAULT: '#C8B89A',
          light: '#DFD2BA',
          dim: '#8F826A',
        },
        // Compatibility aliases mapped cleanly into the Cinema palette
        void: {
          DEFAULT: '#101010',
          deep: '#0a0a0a',
          navy: '#181715',
          surface: '#171615',
          elevated: '#242321',
        },
        graphite: {
          DEFAULT: '#242321',
          light: '#2e2c29',
          border: '#383531',
        },
        silver: {
          DEFAULT: '#F4F0E8',
          muted: '#A5A19A',
          dim: '#75716B',
        },
        lavender: {
          DEFAULT: '#A5A19A',
          light: '#C8B89A',
          deep: '#4d4a45',
        },
        portal: {
          DEFAULT: '#C8B89A',
          glow: '#b5a382',
          electric: '#C8B89A',
          deep: '#242321',
          core: '#F4F0E8',
        },
        ether: {
          DEFAULT: '#C8B89A',
          muted: '#C8B89A',
          deep: '#242321',
        },
        gold: {
          DEFAULT: '#C8B89A',
          light: '#DFD2BA',
          dim: '#8F826A',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Cinzel', 'Georgia', 'serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.32em',
        monumental: '0.45em',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 28s linear infinite',
      },
      boxShadow: {
        'cinema-frame': '0 32px 90px -24px rgba(0, 0, 0, 0.85)',
        'champagne-sm': '0 0 28px -10px rgba(200, 184, 154, 0.25)',
      },
    },
  },
  plugins: [],
};
