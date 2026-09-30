/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-brown': '#8b4513',
        'neon-brown-dim': '#a0522d',
        'cyber-bg': '#ffffff',
        'cyber-card': '#f9f9f9',
        'cyber-dark': '#f5f5f5',
        'cyber-border': '#e0e0e0',
        'cyber-text': '#333333',
        'cyber-muted': '#777777',
      },
      fontFamily: {
        mono: ['Roboto Mono', 'Courier New', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        blink: 'blink 0.9s step-end infinite',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        scandown: 'scanDown 2.4s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scanDown: {
          '0%': { transform: 'translateY(0)', opacity: '0.8' },
          '95%': { opacity: '0.8' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
      },
      boxShadow: {
        neon: '0 0 10px rgba(139,69,19,0.2)',
        'neon-strong': '0 0 20px rgba(139,69,19,0.3)',
        card: '0 2px 12px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};
