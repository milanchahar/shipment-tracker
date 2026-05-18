/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a', // Slate 900
        surface: '#1e293b',    // Slate 800
        border: '#334155',     // Slate 700
        primary: '#3b82f6',    // Blue 500
        primaryHover: '#2563eb', // Blue 600
        textPrimary: '#f8fafc',  // Slate 50
        textSecondary: '#94a3b8', // Slate 400
      }
    },
  },
  plugins: [],
}
