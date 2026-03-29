/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: "#0a0a0a",
        secondary: "#121212",
        tertiary: "#1a1a1a",
        accent: {
          blue: "#3b82f6",
          purple: "#8b5cf6",
        }
      }
    },
  },
  plugins: [],
}
