/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: { 950: '#21092d', 900: '#321044', 800: '#4b1167', 700: '#5d1c79' },
        champagne: '#d8b85c',
        ivory: '#fbf9f5'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      },
      boxShadow: {
        luxe: '0 24px 80px rgba(38, 13, 48, .16)'
      }
    }
  },
  plugins: []
};
