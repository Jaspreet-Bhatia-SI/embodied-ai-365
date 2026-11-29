/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0B0F19',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
        },
        cyan: {
          500: '#06B6D4',
          400: '#22D3EE',
        },
        purple: {
          600: '#7C3AED',
          500: '#8B5CF6',
        },
        emerald: {
          500: '#10B981',
          400: '#34D399',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
