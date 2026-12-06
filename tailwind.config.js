/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF6EE',
          100: '#F5EDDF',
          200: '#EDE0CB',
        },
        terracotta: {
          50: '#FBF0EB',
          100: '#F6DFD5',
          200: '#EBC3B2',
          300: '#DDA188',
          400: '#CC7E5F',
          500: '#B96245',
          600: '#A54F36',
          700: '#88402F',
        },
        peach: {
          100: '#FBE7DA',
          200: '#F6D2BB',
        },
        charcoal: {
          500: '#4A4340',
          700: '#302B29',
          800: '#272322',
          900: '#1E1B1A',
          950: '#151312',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '6.5xl': '84rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
