/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gov-pink': '#E91E63',
        'gov-purple': '#9C27B0',
        'gov-light-pink': '#F8BBD9',
        'gov-magenta': '#FF006E',
      }
    },
  },
  plugins: [],
}
