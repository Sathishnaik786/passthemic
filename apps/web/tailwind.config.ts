import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#281039',
          magenta: '#F00F68',
          ivory: '#F8F6F3',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        telugu: ['var(--font-noto-telugu)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
