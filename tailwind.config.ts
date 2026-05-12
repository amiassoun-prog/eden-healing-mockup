import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: {
        '2': '0.02', '3': '0.03', '4': '0.04', '6': '0.06', '8': '0.08',
        '12': '0.12', '15': '0.15', '18': '0.18',
        '22': '0.22', '28': '0.28', '35': '0.35', '38': '0.38',
        '45': '0.45', '55': '0.55', '65': '0.65', '85': '0.85',
      },
      borderOpacity: {
        '2': '0.02', '3': '0.03', '4': '0.04', '6': '0.06', '8': '0.08',
        '12': '0.12', '15': '0.15', '18': '0.18',
        '22': '0.22', '28': '0.28', '35': '0.35', '38': '0.38',
        '45': '0.45', '55': '0.55', '65': '0.65', '85': '0.85',
      },
      textOpacity: {
        '2': '0.02', '3': '0.03', '4': '0.04', '6': '0.06', '8': '0.08',
        '12': '0.12', '15': '0.15', '18': '0.18',
        '22': '0.22', '28': '0.28', '35': '0.35', '38': '0.38',
        '45': '0.45', '55': '0.55', '65': '0.65', '85': '0.85',
      },
      colors: {
        bg: {
          DEFAULT: '#0A0908',
          card: '#13110F',
          line: '#1F1B17',
        },
        sand: {
          DEFAULT: '#F5EFE6',
          dim: '#D6CFC2',
        },
        ink: {
          DEFAULT: '#F5EFE6',
          dim: '#A8A19A',
          mute: '#6E665E',
        },
        amber: {
          DEFAULT: '#D9844F',
          deep: '#A66238',
          light: '#F0A66E',
          glow: 'rgba(217, 132, 79, 0.5)',
        },
      },
      fontFamily: {
        sans: ['var(--font-heebo)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'mega': ['clamp(4rem, 10vw, 9.5rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        'huge': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'big': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
      },
      animation: {
        'pulse-slow': 'pulse 6s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'breathe': 'breathe 5s ease-in-out infinite',
        'orbit-slow': 'orbit 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.04)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
