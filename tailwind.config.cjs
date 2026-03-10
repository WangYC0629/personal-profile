/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#0b1220',
        'brand-deep': '#1e293b',
      },
      boxShadow: {
        'soft-card': '0 18px 45px rgba(15,23,42,0.35)',
      },
    },
  },
  plugins: [],
}

