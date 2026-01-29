/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kopem: {
          dark: '#006341',
          DEFAULT: '#008F5D',
          light: '#F1FAF6',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}