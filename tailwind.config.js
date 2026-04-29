/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        gold: '#C9A84C',
        'gold-light': '#E8C96A',
        'gold-dim': '#7A5E28',
      },
    },
  },
  plugins: [],
}
