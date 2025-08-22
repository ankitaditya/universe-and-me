/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        primary: "#9E7FFF",
        secondary: "#38bdf8",
        accent: "#f472b6",
        background: "#171717",
        surface: "#262626",
        text: "#FFFFFF",
        textSecondary: "#A3A3A3",
        border: "#2F2F2F",
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444"
      },
      borderRadius: {
        'xl': '1rem'
      },
      boxShadow: {
        'cosmic': '0 0 32px 8px #9E7FFF44, 0 0 0 2px #262626'
      },
      keyframes: {
        'star-twinkle': {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' }
        }
      },
      animation: {
        'star-twinkle': 'star-twinkle 2s infinite ease-in-out'
      }
    }
  },
  plugins: []
}
