/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'pixel-bg': '#1a1a2e',
        'pixel-dark': '#16213e',
        'pixel-pink': '#ff006e',
        'pixel-blue': '#3a86ff',
        'pixel-green': '#06ffa5',
        'pixel-yellow': '#ffbe0b',
        'pixel-purple': '#8338ec',
        'pixel-cream': '#fff8e7',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        retro: ['"VT323"', 'monospace'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(0,0,0,1)',
        'pixel-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
        'pixel-pink': '4px 4px 0px 0px #ff006e',
        'pixel-blue': '4px 4px 0px 0px #3a86ff',
        'pixel-green': '4px 4px 0px 0px #06ffa5',
      },
    },
  },
  plugins: [],
}