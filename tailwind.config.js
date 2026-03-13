/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0a',
        'orange-primary': '#FF6B00',
        'orange-light': '#FF8533',
        'orange-dark': '#CC5500',
      },
      fontFamily: {
        'sans': ['Inter', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'radial-orange': 'radial-gradient(circle at center, rgba(255, 107, 0, 0.1) 0%, rgba(10, 10, 10, 1) 70%)',
      },
      animation: {
        'count-up': 'count-up 2s ease-out',
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'tilt': 'tilt 0.3s ease-out',
      },
      keyframes: {
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'tilt': {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(1deg)' },
          '75%': { transform: 'rotate(-1deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
}