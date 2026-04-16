import type {Config} from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        'surface-raised': 'var(--color-surface-raised)',
        border: 'var(--color-border)',
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)'
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          dark: 'var(--color-accent-dark)',
          light: 'rgba(76, 120, 255, 0.10)'
        },
        violet: 'var(--color-violet)',
        black: 'rgb(var(--color-black-rgb) / <alpha-value>)',
        white: 'rgb(var(--color-white-rgb) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'ui-sans-serif', 'system-ui'],
        heading: ['var(--font-syne)', 'ui-sans-serif', 'system-ui']
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem'
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, var(--color-accent), var(--color-violet))'
      }
    }
  },
  plugins: []
};

export default config;
