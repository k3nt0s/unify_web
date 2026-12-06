/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ТВОИ КОМАНДНЫЕ ЦВЕТА
        brand: {
          black: '#0a0a0a',
          dark: '#121212',
          darker: '#080808',
          red: '#e63946',      // Основной акцент
          'red-dark': '#b82735',
          'red-light': '#ff4757',
          orange: '#ff6b35',   // Дополнительный акцент
          'orange-light': '#ff8c42',
          gray: {
            700: '#2a2a2a',
            800: '#1a1a1a',
            900: '#0f0f0f',
          }
        }
      },
      fontFamily: {
        display: ['Rajdhani', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(230, 57, 70, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(230, 57, 70, 0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        'red-glow': '0 0 30px rgba(230, 57, 70, 0.4)',
        'red-glow-sm': '0 0 15px rgba(230, 57, 70, 0.3)',
        'orange-glow': '0 0 30px rgba(255, 107, 53, 0.4)',
      },
      animation: {
        'pulse-red': 'pulse-red 2s ease-in-out infinite',
        'glitch': 'glitch 0.3s linear infinite',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(230, 57, 70, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(230, 57, 70, 0.8)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        }
      }
    }
  },
  plugins: []
};