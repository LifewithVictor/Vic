/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{ts,tsx,js,jsx}",
    ],
    theme: {
      extend: {
        colors: {
          black: '#000000',
          'gray-950': '#0a0a0a',
          'gray-900': '#111827',
          'gray-800': '#1f2937',
          'gray-700': '#374151',
          'gray-600': '#4b5563',
          'gray-500': '#6b7280',
          'gray-400': '#9ca3af',
          'gray-300': '#d1d5db',
          'gray-200': '#e5e5e5',
          'gray-100': '#f3f4f6',
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
          mono: ['"JetBrains Mono"', '"SF Mono"', 'monospace'],
        },
        keyframes: {
          underlineGrow: {
            '0%': { width: '0%' },
            '100%': { width: '100%' },
          },
        },
        animation: {
          underlineGrow: 'underlineGrow 0.3s ease-out forwards',
        },
      },
    },
    plugins: [],
  }