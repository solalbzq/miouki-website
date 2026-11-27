/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Jetons sémantiques : les valeurs changent en mode sombre (src/index.css).
      colors: {
        surface: token('surface'),
        raised: token('raised'),
        content: token('content'),
        secondary: token('secondary'),
        accent: token('accent'),
        display: token('display'),
        'on-accent': token('on-accent'),
        line: token('line'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['system-ui', '-apple-system', '"SF Pro Text"', '"Segoe UI"', 'Roboto', 'Inter', 'sans-serif'],
      },
      fontSize: {
        body: ['1.0625rem', { lineHeight: '1.6' }], // 17 px, défaut HIG mobile
      },
    },
  },
  plugins: [],
};
