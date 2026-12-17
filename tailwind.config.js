/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ["./index.html", "./design-preview.html", "./src/**/*.{js,jsx,ts,tsx}", "./dev-mock/**/*.{js,jsx,html}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Scale: 12 / 14 / 16 / 20 / 28  → text-xs / text-sm / text-base / text-xl / text-display
      fontSize: {
        display: ['28px', { lineHeight: '36px', letterSpacing: '-0.01em' }],
      },
      colors: {
        // Design tokens (CSS variables, light/dark swap automatically)
        bg: token('bg'),
        surface: token('surface'),
        border: token('border'),
        ink: token('text'),
        muted: token('muted'),
        primary: {
          DEFAULT: token('primary'),
          hover: token('primary-hover'),
          ink: token('primary-ink'),
        },
        danger: { DEFAULT: token('danger'), solid: token('danger-solid') },
        note: {
          blue: token('note-blue'), teal: token('note-teal'), green: token('note-green'),
          yellow: token('note-yellow'), orange: token('note-orange'), red: token('note-red'),
          pink: token('note-pink'), purple: token('note-purple'),
        },
        // Legacy aliases still used by screens that have not been migrated yet
        brand: {
          50: '#EFF6FF', 100: '#DBEAFE', 200: '#BFDBFE', 300: '#93C5FD',
          400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB', 700: '#1D4ED8',
          800: '#1E40AF', 900: '#1E3A8A',
        },
        canvas: { DEFAULT: token('bg'), dark: token('bg') },
      },
      borderRadius: {
        control: 'var(--radius-control)',
        card: 'var(--radius-card)',
        modal: 'var(--radius-modal)',
      },
      boxShadow: {
        rest: 'var(--shadow-rest)',
        hover: 'var(--shadow-hover)',
        pop: 'var(--shadow-pop)',
        card: 'var(--shadow-rest)',
        'card-hover': 'var(--shadow-hover)',
      },
      transitionDuration: { DEFAULT: '150ms' },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
}
