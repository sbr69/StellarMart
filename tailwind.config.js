/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: '#F9F6F0',
        oatmeal: '#F2EDE4',
        parchment: '#EBE6DC',
        charcoal: '#1C1B18',
        'warm-grey': '#57544E',
        stone: '#DDD8CD',
        sage: '#5F7366',
        terracotta: '#BD6D55',
        copper: '#527A84',
        'sage-bg': '#EAECE9',
        'terracotta-bg': '#F7EBE8',
        'copper-bg': '#EAEEF0',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
