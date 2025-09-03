
import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef8fb',
          100: '#d6eef6',
          200: '#b0dfee',
          300: '#7fcbe3',
          400: '#4db3d5',
          500: '#1f99c4',   // primary
          600: '#167aa0',
          700: '#135f80',
          800: '#124f6a',
          900: '#103f55'
        },
        ink: {
          900: '#0b1220',
          700: '#1f2a3b',
          500: '#475569',
          300: '#94a3b8'
        }
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16,63,85,0.10)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    }
  },
  plugins: [],
} satisfies Config
