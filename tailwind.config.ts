import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'txrh-red': '#C8172A',
        'txrh-gold': '#C8960A',
        'txrh-bright': '#F4B820',
        'txrh-dark': '#150600',
        'txrh-wood': '#2A1008',
        'txrh-mid': '#3D1A08',
        'txrh-cream': '#F5E8C8',
        'txrh-warm': '#FAF3E8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
