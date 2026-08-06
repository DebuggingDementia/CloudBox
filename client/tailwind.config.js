/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dark-first surface system
        bg: {
          DEFAULT: '#09090B',
          secondary: '#111113',
          sidebar: '#0D0D0F',
          elevated: '#18181B',
          hover: '#202024',
        },
        border: {
          DEFAULT: '#27272A',
          subtle: '#1F1F23',
        },
        text: {
          DEFAULT: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        brand: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5',
          accent: '#8B5CF6',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'modal': '0 24px 64px -16px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(39, 39, 42, 0.5)',
        'menu': '0 12px 32px -8px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(39, 39, 42, 0.5)',
        'overlay': '0 8px 24px -4px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97) translateY(4px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 150ms ease-out',
        'scale-in': 'scale-in 150ms ease-out',
        'slide-up': 'slide-up 200ms ease-out',
        'slide-in-right': 'slide-in-right 200ms ease-out',
      },
    },
  },
  plugins: [],
}
