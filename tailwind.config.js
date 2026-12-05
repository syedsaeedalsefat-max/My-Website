/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A192F',
          deep: '#060F1D',
          panel: '#0F223D',
          rule: '#1E3352',
        },
        brass: {
          DEFAULT: '#D4AF37',
          muted: '#A88928',
          pale: '#E9D695',
        },
        paper: {
          DEFAULT: '#F4F4F0',
          muted: '#B8B8B0',
          subtle: '#7D8590',
        },
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      gridTemplateColumns: {
        editorial: 'repeat(12, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}
