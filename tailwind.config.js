/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070c',      // deep black
        night: '#0a0d15',
        coal: '#12161f',     // charcoal
        slate2: '#1b212d',
        line: 'rgba(255,255,255,0.08)',
        volt: '#2f8bff',     // electric blue
        volt2: '#5cc8ff',
        iris: '#8b5cf6',     // subtle purple
      },
      fontFamily: {
        display: ['"Sora Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(47,139,255,0.45)',
        glass: '0 20px 60px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
    },
  },
  plugins: [],
}
