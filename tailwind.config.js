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
        // InnoWare brand palette.
        // ============================================================
        primary: '#101D35',
        secondary: '#2457A7',
        accent: '#0c5ed3',
        background: '#101D35',
        surface: '#FFFFFF',
        'pale-blue': '#EAF2FA',
        'text-primary': '#ffffff',
        'text-secondary': '#EAF2FA',
        black: '#101D35',
        // ============================================================

        charcoal: {
          900: '#101D35',
          800: '#101D35',
          700: '#101D35',
          600: '#101D35',
        },
        gallery: {
          50: '#FFFFFF',
          100: '#EAF2FA',
          200: '#EAF2FA',
        },
      },
      fontFamily: {
        serif: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
