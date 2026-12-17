/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#EFF6FF', 100: '#DBEAFE', 200: '#BFDBFE', 300: '#93C5FD',
          400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB', 700: '#1D4ED8',
          800: '#1E40AF', 900: '#1E3A8A',
        },
        ink: { DEFAULT: '#0F172A', soft: '#475569', mute: '#64748B' },
        canvas: { DEFAULT: '#F6F7FB', dark: '#0B1020' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.04), 0 1px 3px rgba(15,23,42,.06)',
        'card-hover': '0 10px 30px -8px rgba(37,99,235,.18), 0 4px 10px rgba(15,23,42,.06)',
        pop: '0 20px 50px -12px rgba(15,23,42,.25)',
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
}