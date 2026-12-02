/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'baloo': ['"Baloo 2"', 'cursive'],
        'hand': ['"Patrick Hand"', 'cursive'],
      },
      colors: {
        'desk': '#8fd3f4',
        'desk-dark': '#2a2f6e',
        'paper': '#fffdf5',
        'paper-dark': '#33387f',
        'paper2': '#fff3d1',
        'paper2-dark': '#2c3170',
        'outline': '#1b1b2f',
        'outline-dark': '#0a0a18',
        'text': '#1b1b2f',
        'text-dark': '#f6f2ff',
        'muted': '#5d5d7a',
        'muted-dark': '#b4b2dc',
        'line': '#cfe3ff',
        'line-dark': '#4a50a0',
        'magical': '#ff9aa2',
        'c0': '#ffd93d',
        'c1': '#ff8fab',
        'c2': '#6bd6a4',
        'c3': '#7cc4ff',
        'c4': '#b79cff',
      },
      boxShadow: {
        'cartoon': '4px 4px 0px #1b1b2f',
        'cartoon-lg': '10px 10px 0px #1b1b2f',
        'cartoon-sm': '3px 3px 0px #1b1b2f',
      },
    },
  },
  plugins: [],
}
