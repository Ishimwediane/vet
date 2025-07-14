/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        // Animation for the left column to slide in
        slideInFromLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        // Animation for the form fields to fade in
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-in-left': 'slideInFromLeft 0.7s ease-out forwards',
        'fade-in-1': 'fadeIn 0.5s ease-out 0.2s forwards',
        'fade-in-2': 'fadeIn 0.5s ease-out 0.4s forwards',
        'fade-in-3': 'fadeIn 0.5s ease-out 0.6s forwards',
        'fade-in-4': 'fadeIn 0.5s ease-out 0.8s forwards',
        'fade-in-5': 'fadeIn 0.5s ease-out 1s forwards',
      },
    },
  },
  plugins: [],
}