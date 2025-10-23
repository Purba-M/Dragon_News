/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#403F3F",
          secondary: "#D72050",
          accent: "#706f6f",
          "base-100": "#ffffff",
          "base-200": "#f3f3f3",
          "base-300": "#e7e7e7",
        },
      },
    ],
  },
};


