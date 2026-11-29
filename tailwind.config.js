/** @type {import('tailwindcss').Config} */

// Escalas lidas de variáveis CSS (ver src/lib/theme.js): trocar de tema
// repinta o site inteiro sem recompilar nada.
const scale = (name) =>
  Object.fromEntries(
    [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((s) => [
      s,
      `rgb(var(--${name}-${s}) / <alpha-value>)`,
    ])
  );

export default {
  content: [
    "./index.html",
    "./3d/index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        primary: scale('primary'),
        accent: scale('accent'),
        dark: scale('dark'),
        // classes antigas (emerald/teal/cyan/green) seguem o tema ativo
        emerald: scale('primary'),
        green: scale('primary'),
        teal: scale('accent'),
        cyan: scale('accent'),
        highlight: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
      },
      keyframes: {
        flow: {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
        blink: { '50%': { opacity: '0' } },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        flow: 'flow 1s linear infinite',
        blink: 'blink 1s steps(1) infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
