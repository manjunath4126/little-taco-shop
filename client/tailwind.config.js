/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0f1012',
        cardBg: '#17181b',
        cardBorder: '#27292e',
        tacoOrange: '#ff7a00',
        tacoAmber: '#f59e0b',
        warmBrown: '#322115',
        tableHeader: '#382216',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
