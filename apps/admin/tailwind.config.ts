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
    },
  },
  plugins: [],
};

export default config;
