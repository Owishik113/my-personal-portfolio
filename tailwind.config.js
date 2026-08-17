/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        'serif-display': ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        void: '#05070B',
        primary: '#070A0F',
        surface: '#0B111A',
        card: '#111827',
        ink: '#F8FAFC',
        secondary: '#CBD5E1',
        mute: '#94A3B8',
        line: 'rgba(255,255,255,0.10)',
        accent: {
          blue: '#3B82F6',
          violet: '#8B5CF6',
          cyan: '#06b6d4'
        }
      }
    },
  },
  plugins: [],
}
