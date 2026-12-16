/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FCC115",
          neon: "#29FF59",
          lemon: "#FFEB5E",
          forest: "#00630B",
          crimson: "#9C1000",
        },
        neutral: {
          cream: "#F5F1E3",
          ink: "#0C0F0C",
          muted: "#1B261B",
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        display: ['"Anton"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px #0C0F0C',
        'brutal-yellow': '4px 4px 0px 0px #FCC115',
        'brutal-neon': '4px 4px 0px 0px #29FF59',
      },
      backgroundImage: {
        'grid-pattern': 'radial-gradient(#00630B 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}