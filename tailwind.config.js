/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0a0a0c',
          card: '#121215',
          border: '#1f1f23',
          text: '#e2e2e4',
          muted: '#8b8b93'
        },
        neon: {
          cyan: '#00f2fe',
          purple: '#4facfe',
          pink: '#f093fb',
          violet: '#f5576c'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h2v2h-2v-2zm-10 0h2v2h-2v-2zm20 0h2v2h-2v-2zm-10-10h2v2h-2v-2zm0 20h2v2h-2v-2z' fill='%231f1f23' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
