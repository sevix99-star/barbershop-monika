/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#E8D5B0',
        'paper-dk': '#D4BE98',
        'paper-lt': '#F2E6CC',
        ink: '#1A1208',
        'ink-lt': '#3A2E22',
        'ink-fade': '#5A4A36',
        red: '#8B2015',
        gold: '#8B6914',
        'gold-lt': '#B8900A',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive'],
        caps: ['Cinzel', 'serif'],
        numeral: ['"Abril Fatface"', 'cursive'],
        body: ['"IM Fell English"', 'serif'],
      },
      boxShadow: {
        press: 'inset 0 2px 4px rgba(26,18,8,0.3)',
        stamp: '2px 2px 0 rgba(26,18,8,0.4)',
      },
    },
  },
  plugins: [],
}
