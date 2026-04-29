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
        primary: '#0a0a0a',
        secondary: '#1a1a1a',
        accent: '#ffffff',
        background: '#0a0a0a',
        surface: '#fafafa',
        'text-primary': '#ffffff',
        'text-secondary': '#d1d5db',
        // ============================================================

        charcoal: {
          900: '#0a0a0a',
          800: '#1a1a1a',
          700: '#2a2a2a',
          600: '#3a3a3a',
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
