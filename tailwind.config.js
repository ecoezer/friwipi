/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#FDF8E8',
          100: '#F7E0A3',
          200: '#EAC85C',
          DEFAULT: '#D4AF37',
          400: '#C5941A',
          500: '#B8860B',
          600: '#9A7209',
          700: '#7C5C07',
        },
        surface: {
          DEFAULT: '#FAFAFA',
          card: '#FFFFFF',
          muted: '#F5F5F5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
    },
  },
  plugins: [],
}
