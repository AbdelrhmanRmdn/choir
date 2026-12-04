/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          DEFAULT: '#5a0f1e',
          deep: '#42090f',
          dark: '#2e050b',
          light: '#7a1b2e',
        },
        gold: {
          50: '#faf3e0',
          100: '#f3e8d0',
          200: '#e8d5a4',
          300: '#dcc078',
          DEFAULT: '#c9a24a',
          500: '#b08a35',
          600: '#8f6e26',
          700: '#6d531c',
        },
        cream: '#f3e8d0',
        paper: '#efe3c8',
        ink: '#2a1a12',
        stage: {
          DEFAULT: '#120a08',
          light: '#1d110c',
        },
        sepia: '#8a6a4f',
        success: '#4a7a4e',
        warning: '#c98a3a',
        error: '#a83232',
      },
      fontFamily: {
        ruqaa: ['"Aref Ruqaa"', 'serif'],
        kufi: ['"Reem Kufi"', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
        lora: ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
};
