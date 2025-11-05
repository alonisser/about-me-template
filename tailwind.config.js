/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'r2d2-blue': '#3A7CA5',
        'r2d2-silver': '#C0C0C0',
        'r2d2-white': '#FFFFFF',
        'r2d2-red': '#D64933',
        'r2d2-dark-bg': '#0A192F',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
