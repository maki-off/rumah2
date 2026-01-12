/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0C2461',
        secondary: '#1B1B1B',
        light: '#F0F0F0',
        accent: '#E84118',
        'accent-hover': '#C44117',
      },
      fontFamily: {
        'raleway': ['Raleway', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'numbers': ['Crimson Pro', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'logo-dot1': 'logoDot1 6s ease-in-out infinite',
        'logo-dot2': 'logoDot2 6s ease-in-out infinite',
        'logo-dot3': 'logoDot3 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        logoDot1: {
          '0%, 20%': { transform: 'translate(12px, 0px)' },
          '25%, 45%': { transform: 'translate(6px, 12px)' },
          '50%, 70%': { transform: 'translate(18px, 12px)' },
          '75%, 95%': { transform: 'translate(12px, 6px)' },
          '100%': { transform: 'translate(12px, 0px)' },
          '100%': { transform: 'translate(12px, 0px)' },
        },
        logoDot2: {
          '0%, 20%': { transform: 'translate(4px, 20px)' },
          '0%, 20%': { transform: 'translate(4px, 20px)' },
          '25%, 45%': { transform: 'translate(12px, 8px)' },
          '50%, 70%': { transform: 'translate(12px, 20px)' },
          '75%, 95%': { transform: 'translate(8px, 14px)' },
          '100%': { transform: 'translate(4px, 20px)' },
        },
        logoDot3: {
          '0%, 20%': { transform: 'translate(20px, 20px)' },
          '0%, 20%': { transform: 'translate(20px, 20px)' },
          '25%, 45%': { transform: 'translate(18px, 8px)' },
          '50%, 70%': { transform: 'translate(6px, 20px)' },
          '75%, 95%': { transform: 'translate(16px, 14px)' },
          '100%': { transform: 'translate(20px, 20px)' },
        },
      },
    },
  },
  plugins: [],
};