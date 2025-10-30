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
        navy: {
          DEFAULT: '#0A1628',
          dark: '#1A1D29',
        },
        electric: {
          blue: '#3B82F6',
        },
        sage: {
          green: '#10B981',
        },
        amber: {
          warm: '#F59E0B',
        },
        pearl: '#F8FAFC',
        gray: {
          soft: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Instrument Sans', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        glass: '24px',
      },
      animation: {
        'float-slow': 'float 60s ease-in-out infinite',
        'float-slower': 'float 90s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 15s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        'gradient-shift': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
