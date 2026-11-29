/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#050507',
          surface: '#0C0C12',
          elevated: '#13131D',
        },
        pearl: {
          DEFAULT: '#F8F8FC',
          surface: '#FFFFFF',
          elevated: '#F1EFFA',
        },
        violet: {
          glow: '#8B5CF6',
          bright: '#A855F7',
        },
      },
      boxShadow: {
        'violet-glow': '0 0 40px -10px rgba(139, 92, 246, 0.45)',
        'violet-sm': '0 0 20px -6px rgba(139, 92, 246, 0.35)',
        'card-light': '0 10px 30px -12px rgba(15, 15, 30, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        orbitSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'orbit-slow': 'orbitSlow 24s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};