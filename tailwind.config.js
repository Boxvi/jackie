/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50:  '#fff0f4',
          100: '#ffdde6',
          200: '#ffc0d0',
          300: '#ff94b0',
          400: '#f95882',
          500: '#f02d60',
          600: '#de0d47',
          700: '#bb0439',
          800: '#9b0836',
          900: '#840c34',
          950: '#4a0018',
        },
        blush: {
          50:  '#fdf5f7',
          100: '#fce8ee',
          200: '#f9d4df',
          300: '#f5b3c6',
          400: '#ed80a3',
          500: '#e05080',
          600: '#cc2f61',
          700: '#ab2050',
          800: '#8f1d46',
          900: '#791d40',
        },
        cream: '#fdf8f2',
        parchment: '#f7f0e6',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Crimson Pro"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'petal-fall':  'petalFall 8s linear infinite',
        'fade-up':     'fadeUp 0.6s ease both',
        'fade-in':     'fadeIn 0.5s ease both',
        'slide-right': 'slideRight 0.35s cubic-bezier(.4,0,.2,1) both',
        'heartbeat':   'heartbeat 1.6s ease-in-out infinite',
      },
      keyframes: {
        petalFall: {
          '0%':   { transform: 'translateY(-20px) rotate(0deg)', opacity: '0' },
          '5%':   { opacity: '0.4' },
          '95%':  { opacity: '0.25' },
          '100%': { transform: 'translateY(105vh) rotate(720deg)', opacity: '0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-100%)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        heartbeat: {
          '0%,100%': { transform: 'scale(1)' },
          '15%':     { transform: 'scale(1.22)' },
          '30%':     { transform: 'scale(1)' },
          '45%':     { transform: 'scale(1.12)' },
          '60%':     { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
