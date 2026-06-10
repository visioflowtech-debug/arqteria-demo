import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7C6AF7',
          blue: '#4A90D9',
          green: '#34C88A',
          amber: '#F5A623',
          red: '#E05C5C',
        },
        surface: {
          base: '#0F1117',
          DEFAULT: '#161B27',
          2: '#1E2536',
          border: '#2A3349',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
