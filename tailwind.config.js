/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'expense': '#9b87f5',
        'expense-dark': '#7c3aed',
        'expense-light': '#e9d5ff',
      },
    },
  },
  plugins: [],
}