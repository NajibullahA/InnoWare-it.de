/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ============================================================
        // THEME COLORS (edit these to re-theme the whole website)
        // Dark-hero-first theme: background + default text are dark-mode.
        // ============================================================
        primary: '#000c38',
        secondary: '#000c38',
        accent: '#ffffff',
        background: '#000c38',
        surface: '#fafafa',
        'text-primary': '#ffffff',
        'text-secondary': '#d1d5db',
        black: '#000c38',
        // ============================================================

        charcoal: {
          900: '#000c38',
          800: '#000c38',
          700: '#000c38',
          600: '#000c38',
        },
        gallery: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
