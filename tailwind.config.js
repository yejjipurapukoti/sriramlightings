/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory:    '#F7F3EE',
        blush:    '#E8CFC8',
        'dusty-rose': '#B98289',
        burgundy: '#4A1F2A',
        'burgundy-light': '#6B3040',
        gold:     '#C6A15B',
        'gold-light': '#DFC48A',
        charcoal: '#24201E',
        sage:     '#A8B5A2',
        'cream-dark': '#EDE5DC',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'marquee':       'marquee 30s linear infinite',
        'marquee-rev':   'marquee-rev 30s linear infinite',
        'float-slow':    'floatY 8s ease-in-out infinite',
        'float-mid':     'floatY 6s ease-in-out infinite',
        'pulse-soft':    'pulse 5s ease-in-out infinite',
        'spin-slow':     'spin 25s linear infinite',
        'draw-line':     'drawLine 2s ease-in-out forwards',
        'fade-up':       'fadeUp 0.8s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        floatY: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-16px)' },
        },
        drawLine: {
          '0%':   { strokeDashoffset: '800' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
