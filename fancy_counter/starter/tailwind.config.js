/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'lime-light': '#bef227',
        'lime-dark': '#a3d11b',
        'bg-dark': '#1d2507',
        'btn-border': 'rgba(189, 254, 0, 0.07)',
        'btn-border-strong': 'rgba(189, 254, 0, 0.15)',
        'btn-icon': '#bdfe00',
        'btn-hover': '#212b06',
        'count-text': '#1d2507',
      },
      backgroundImage: {
        'radial-green': 'radial-gradient(ellipse, #385300, #212900)',
      },
      boxShadow: {
        card: '0 25px 121px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
