/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hive: {
          brand: '#002d6d',
          darkest: '#001638',
          navy: '#002d6d',
          deep: '#002252',
          midnight: '#0a3a80',
          royal: '#002d6d',
          sapphire: '#00419c',
          electric: '#0052c2',
          sky: '#4b8fe2',
          charcoal: '#181818',
          ice: '#f4f7fb',
          iceSubtle: '#f9fbfd',
          lightBlue: '#e2e9f3',
          borderBlue: '#d5dfed',
          silver: '#b0bccb',
          platinum: '#5c6672',
        }
      },
      fontFamily: {
        classic: ['"Montserrat"', 'sans-serif'],
        heading: ['"Montserrat"', 'sans-serif'],
        serif: ['"Montserrat"', 'sans-serif'],
        sans: ['"Roboto Condensed"', 'Arial', 'sans-serif'],
        display: ['"Montserrat"', 'sans-serif'],
      },
      letterSpacing: {
        'widest-xl': '0.18em',
        'widest-2xl': '0.28em',
        'widest-3xl': '0.38em',
      },
      boxShadow: {
        'subtle': '0 10px 30px -10px rgba(0, 45, 109, 0.1)',
        'luxury': '0 25px 60px -15px rgba(0, 22, 56, 0.2)',
        'glow-subtle': '0 0 35px rgba(0, 45, 109, 0.2)',
      }
    },
  },
  plugins: [],
}
