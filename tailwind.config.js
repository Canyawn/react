/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f2ff',
          100: '#b0d4ff',
          200: '#8abfff',
          300: '#5aa0ff',
          400: '#3b89ff',
          500: '#1a6dff',  // Your blue color
          600: '#0a54cc',
          700: '#063d99',
          800: '#032966',
          900: '#011433',
        },
        teal: {
          500: '#20B2AA', // Light sea green/teal from your design
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}