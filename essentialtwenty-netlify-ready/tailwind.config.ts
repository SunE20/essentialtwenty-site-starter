import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1DBF73", // green accent
          dark: "#0E8F55"
        }
      },
      borderRadius: {
        '2xl': '1rem',
      }
    }
  },
  plugins: []
}
export default config
