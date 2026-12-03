/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Syne', 'sans-serif'],
      },
      colors: {
        // Deep near-black matched to GoGame app chrome
        primary: '#050805',
        secondary: '#0c140c',
        accent: '#A8E63A',
        'accent-bright': '#E8FF6B',
      },
    },
  },
  plugins: [],
}
