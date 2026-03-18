/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#fafafa',
        'bg-secondary': '#ffffff',
        'bg-tertiary': '#f5f5f5',
        'text-primary': '#171717',
        'text-secondary': '#525252',
        'text-muted': '#737373',
        'text-subtle': '#a3a3a3',
        'accent': '#0a0a0a',
        'border': '#e5e5e5',
        'border-light': '#f0f0f0',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}