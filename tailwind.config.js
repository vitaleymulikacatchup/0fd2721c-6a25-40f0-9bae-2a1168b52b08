/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'twitter-blue': '#1DA1F2',
        'twitter-dark-blue': '#1991DB',
        'twitter-light-gray': '#F7F9FA',
        'twitter-gray': '#657786',
        'twitter-dark-gray': '#14171A',
        'twitter-extra-light-gray': '#E1E8ED',
        'twitter-hover-gray': '#F0F8FF'
      },
      fontFamily: {
        'twitter': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      },
      maxWidth: {
        '600': '600px'
      }
    },
  },
  plugins: [],
}