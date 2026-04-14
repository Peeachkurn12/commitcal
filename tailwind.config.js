/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6', // Blue
        secondary: '#F59E0B', // Orange
      },
      fontFamily: {
        sarabun: ['Sarabun', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
      }
    },
  },
  plugins: [],
}
