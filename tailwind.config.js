/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",      // <-- include all files in pages
    "./components/**/*.{js,ts,jsx,tsx}", // <-- include components folder if you have one
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
