/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        trello: {
          blue: '#0079bf',
          green: '#61bd4f',
          yellow: '#f2d600',
          orange: '#ff9f1a',
          red: '#eb5a46',
          purple: '#c377e0',
          sky: '#00c2e0',
          pink: '#ff78cb',
          board: '#0052cc',
          list: '#ebecf0',
          modal: '#f4f5f7',
          'card-btn': '#5e6c84',
        }
      }
    },
  },
  plugins: [],
}
