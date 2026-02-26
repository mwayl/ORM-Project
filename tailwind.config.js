// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'forma-djr': ['var(--font-forma-djr)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};