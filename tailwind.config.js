/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#08090d",
        accent: "#6366f1",
        cyanGlow: "#06b6d4",
      },
    },
  },
  plugins: [],
}