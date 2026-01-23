/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '375px', // Extra small devices (small phones)
      },
      colors: {
        // Custom colors for QSO transmissions
        'qso-cq': {
          bg: '#dbeafe',
          border: '#3b82f6',
          text: '#1e40af'
        },
        'qso-user': {
          bg: '#dcfce7',
          border: '#22c55e',
          text: '#166534'
        },
        'qso-other': {
          bg: '#ffedd5',
          border: '#f97316',
          text: '#9a3412'
        },
        'qso-hint': {
          bg: '#f3f4f6',
          border: '#9ca3af',
          text: '#4b5563'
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
