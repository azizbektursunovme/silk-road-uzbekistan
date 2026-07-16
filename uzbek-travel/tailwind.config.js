/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A1622',
        'ink-2': '#102636',
        'ink-3': '#183347',
        sand: '#EFE3C8',
        'sand-dim': '#C9BC9E',
        gold: '#D6A73C',
        'gold-soft': '#E7C976',
        turquoise: '#2C9B96',
        clay: '#B4552E',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
