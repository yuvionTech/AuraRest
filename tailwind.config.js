/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxBlack: "#0a0a0a",
        luxDark: "#1a1a1a",
        luxGold: "#D4AF37",
        luxGoldDim: "#B8860B",
        luxWhite: "#f8f8f8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Cormorant Garamond", "serif"],
      },
    },
  },
  plugins: [],
}
