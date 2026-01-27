/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kopem-green': '#006341',
        'kopem-light': '#008F5D',
      },
    },
  },
  plugins: [],
}