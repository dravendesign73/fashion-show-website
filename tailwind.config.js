/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#11100F',
        surface: '#161412',
        ivory: '#F3F1ED',
        champagne: '#D5BEA4',
        bronze: '#A38B70',
        muted: '#929292',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Bodoni Moda"', 'Georgia', 'serif'],
        display: ['"Bodoni Moda"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest2: '0.32em',
      },
    },
  },
  plugins: [],
};
