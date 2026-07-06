/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        // Samudra (ocean teal) — primary brand
        laut: {
          50: '#eefdfb',
          100: '#d3faf4',
          200: '#abf3ea',
          300: '#70e7db',
          400: '#2fd2c6',
          500: '#12b6ac',
          600: '#0a928c',
          700: '#0d7571',
          800: '#105d5b',
          900: '#124d4c',
          950: '#042f30',
        },
        // Senja (sunset amber) — accent
        senja: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffdba8',
          300: '#ffc071',
          400: '#ff9d38',
          500: '#ff7e11',
          600: '#f06207',
          700: '#c74908',
          800: '#9e3a0f',
          900: '#7f3110',
          950: '#451606',
        },
        // Malam (deep night) — dark surfaces
        malam: {
          50: '#f5f6fa',
          100: '#e9ebf3',
          200: '#ced4e4',
          300: '#a3aecc',
          400: '#7382ae',
          500: '#526294',
          600: '#404d7a',
          700: '#354063',
          800: '#2f3854',
          900: '#0f1424',
          950: '#080b16',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(9, 30, 66, 0.18)',
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -18px rgba(18, 182, 172, 0.45)',
        card: '0 24px 60px -24px rgba(15, 20, 36, 0.35)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(1200px 600px at 80% -10%, rgba(255,158,56,0.22), transparent 55%), radial-gradient(900px 500px at 0% 20%, rgba(18,182,172,0.25), transparent 50%)',
        'grid-lines':
          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
      },
    },
  },
  plugins: [],
}
