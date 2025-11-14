/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/sections/**/*.{js,ts,jsx,tsx}',
    './src/hooks/**/*.{js,ts,jsx,tsx}',
    './src/data/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    // 🔥 CRITICAL FIX — add screens breakpoints
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    extend: {
      colors: {
        base: '#0C0C0E',
        card: '#1C1A33',
        cardBorder: '#2B2B49',
        text: {
          primary: '#E4E4EB',
          secondary: '#9A9AB2',
        },
        accent: '#A97CFF',
      },
      boxShadow: {
        glow: '0 0 25px rgba(169,124,255,0.35)',
        glowSoft: '0 0 45px rgba(169,124,255,0.15)',
      },
    },
  },
  plugins: [],
}
