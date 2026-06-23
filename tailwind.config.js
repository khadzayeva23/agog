/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#0A1628',
        'primary-light': '#1A2A4A',
        accent: '#C8A951',
        'accent-secondary': '#8B2332',
        background: '#FAFAFA',
        surface: '#FFFFFF',
        ink: '#1A1A2E',
        muted: '#6B7280',
        deep: '#F3F4F6',
        divider: 'rgba(10,22,40,0.1)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'particle-drift': {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '0.2' },
          '25%': { transform: 'translate(60px, -100px) scale(1.1)', opacity: '0.5' },
          '50%': { transform: 'translate(-30px, -180px) scale(0.9)', opacity: '0.3' },
          '75%': { transform: 'translate(40px, -260px) scale(1.05)', opacity: '0.4' },
          '100%': { transform: 'translate(0, -340px) scale(1)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'particle-drift': 'particle-drift 14s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
