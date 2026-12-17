/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        bg: '#111D2D',
        surface: '#182638',
        border: '#334355',
        accent: '#D66A3C',
        accent2: '#F3F0E8',
        muted: '#AEB9C7',
        text: '#F3F0E8',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px #D66A3C, 0 0 20px #D66A3C' },
          '100%': { textShadow: '0 0 20px #D66A3C, 0 0 40px #D66A3C, 0 0 60px #D66A3C' },
        }
      }
    },
  },
  plugins: [],
}
