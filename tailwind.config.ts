import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './app/**/*.{vue,js,ts}',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // dark navy backgrounds (from the design)
        navy: {
          950: '#040a14',
          900: '#07111f',
          800: '#0c1a2e',
          700: '#12263f',
          600: '#1b3452',
        },
        // brand greens / teals
        brand: {
          DEFAULT: '#4ade80',
          light: '#86efac',
          teal: '#2dd4bf',
          dark: '#16a34a',
        },
        // risk levels used on the map and cards
        risk: {
          veryhigh: '#ef4444',
          high: '#f97316',
          moderate: '#eab308',
          low: '#22c55e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(74, 222, 128, 0.35)',
      },
    },
  },
  plugins: [],
}