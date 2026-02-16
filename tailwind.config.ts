import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff9fb',
          100: '#fff0f5',
          200: '#ffdfe9',
          300: '#ffc0d6',
          400: '#ff9bbc',
        },
        love: {
          50: '#fff5f7',
          100: '#ffe9ef',
          200: '#ffc9d8',
          300: '#ffa0bf',
          400: '#ff6b9c',
          500: '#ff3f82',
          600: '#e61f6d',
          700: '#bf1456',
        },
        crimson: '#c1121f',
        ink: '#2b2b2b',
        soft: '#fef7f9',
      },
      boxShadow: {
        card: '0 8px 30px rgba(255, 80, 130, 0.12)',
        glow: '0 10px 40px rgba(193, 18, 31, 0.18)',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.75rem',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
        display: ['Nunito', 'ui-sans-serif', 'system-ui'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        pop: 'pop 0.25s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config
