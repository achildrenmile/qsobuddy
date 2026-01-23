/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '375px', // Extra small devices (small phones)
      },
      colors: {
        // Dark theme colors (matching firstcontact)
        'dark': {
          'primary': '#0f172a',   // slate-900
          'secondary': '#1e293b', // slate-800
          'tertiary': '#334155',  // slate-700
          'border': '#475569',    // slate-600
        },
        // Custom colors for QSO transmissions (dark theme adjusted)
        'qso-cq': {
          bg: 'rgba(59, 130, 246, 0.15)',
          border: '#3b82f6',
          text: '#93c5fd'
        },
        'qso-user': {
          bg: 'rgba(34, 197, 94, 0.15)',
          border: '#22c55e',
          text: '#86efac'
        },
        'qso-other': {
          bg: 'rgba(249, 115, 22, 0.15)',
          border: '#f97316',
          text: '#fdba74'
        },
        'qso-hint': {
          bg: 'rgba(100, 116, 139, 0.2)',
          border: '#64748b',
          text: '#94a3b8'
        }
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-soft': 'pulse 3s infinite',
      }
    },
  },
  plugins: [],
}
