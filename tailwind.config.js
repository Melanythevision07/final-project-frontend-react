/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          50: 'rgb(var(--color-surface-low) / <alpha-value>)',
          100: 'rgb(var(--color-surface-container) / <alpha-value>)',
          400: 'rgb(var(--color-secondary-container) / <alpha-value>)',
          500: 'rgb(var(--color-primary-container) / <alpha-value>)',
          600: 'rgb(var(--color-primary) / <alpha-value>)',
          700: 'rgb(var(--color-primary-hover) / <alpha-value>)',
        },
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        slate: {
          50: 'rgb(var(--color-background) / <alpha-value>)',
          100: 'rgb(var(--color-surface-low) / <alpha-value>)',
          200: 'rgb(var(--color-outline-variant) / <alpha-value>)',
          300: 'rgb(var(--color-outline-variant) / <alpha-value>)',
          400: 'rgb(var(--color-outline) / <alpha-value>)',
          500: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          600: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          700: 'rgb(var(--color-text-primary) / <alpha-value>)',
          800: 'rgb(var(--color-text-primary) / <alpha-value>)',
          900: 'rgb(var(--color-text-primary) / <alpha-value>)',
        },
        emerald: {
          50: 'rgb(var(--color-success-background) / <alpha-value>)',
          100: 'rgb(var(--color-success-background) / <alpha-value>)',
          200: 'rgb(var(--color-success-border) / <alpha-value>)',
          600: 'rgb(var(--color-success-text) / <alpha-value>)',
          700: 'rgb(var(--color-success-text) / <alpha-value>)',
          800: 'rgb(var(--color-success-text) / <alpha-value>)',
        },
        amber: {
          50: 'rgb(var(--color-warning-background) / <alpha-value>)',
          200: 'rgb(var(--color-warning-border) / <alpha-value>)',
          500: 'rgb(var(--color-warning-indicator) / <alpha-value>)',
          700: 'rgb(var(--color-warning-text) / <alpha-value>)',
        },
        rose: {
          50: 'rgb(var(--color-error-background) / <alpha-value>)',
          200: 'rgb(var(--color-error-border) / <alpha-value>)',
          500: 'rgb(var(--color-error-indicator) / <alpha-value>)',
          700: 'rgb(var(--color-error-text) / <alpha-value>)',
        },
        sky: {
          100: 'rgb(var(--color-progress-background) / <alpha-value>)',
          200: 'rgb(var(--color-progress-border) / <alpha-value>)',
          800: 'rgb(var(--color-progress-text) / <alpha-value>)',
        },
        indigo: {
          50: 'rgb(var(--color-surface-container) / <alpha-value>)',
          600: 'rgb(var(--color-tertiary) / <alpha-value>)',
          700: 'rgb(var(--color-tertiary) / <alpha-value>)',
        },
      }
    },
  },
  plugins: [],
}
