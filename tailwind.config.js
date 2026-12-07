/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--navy-rgb) / <alpha-value>)',
        secondary: 'rgb(var(--navy-mid-rgb) / <alpha-value>)',
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        background: 'rgb(var(--navy-rgb) / <alpha-value>)',
        surface: 'rgb(var(--white-rgb) / <alpha-value>)',
        'pale-blue': 'rgb(var(--tint-rgb) / <alpha-value>)',
        'text-primary': 'rgb(var(--white-rgb) / <alpha-value>)',
        'text-secondary': 'rgb(var(--white-rgb) / <alpha-value>)',
        black: 'rgb(var(--navy-rgb) / <alpha-value>)',
        charcoal: { 900: 'var(--navy)', 800: 'var(--navy)', 700: 'var(--navy)', 600: 'var(--navy)' },
        gallery: { 50: 'var(--white)', 100: 'var(--tint)', 200: 'var(--tint)' },
      },
      fontFamily: {
        serif: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
