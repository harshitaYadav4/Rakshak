/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "gov-navy": "#1e293b",
        "gov-blue": "#1d4ed8",
        "em-red": "#dc2626",
        "em-amber": "#d97706",
        "em-green": "#16a34a",
        "bg-slate": "#F8FAFC",
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
