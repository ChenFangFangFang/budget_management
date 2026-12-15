/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Birch theme (prototype/app.js THEMES.birch)
        brand: {
          DEFAULT: '#8B6B4E',
          dark: '#6F543D',
          light: '#F1EAE1',
        },
        // Birch neutral scale replaces slate
        slate: {
          50: '#F8F5F0',
          100: '#F0EBE3',
          200: '#E3DCD1',
          300: '#CFC5B7',
          400: '#A89D8E',
          500: '#7E7467',
          600: '#645B50',
          700: '#4C453D',
          800: '#34302A',
          900: '#24211D',
        },
        tag: {
          daily: '#8B6B4E',
          travel: '#7C98A6',
          large: '#C8A46A',
          house: '#6E7F67',
        },
        red: {
          50: '#FBEFEC',
          100: '#F5DCD6',
          200: '#EEC2B8',
          300: '#E8A89C',
          400: '#D9897B',
          500: '#C0645A',
          600: '#A55247',
          700: '#8A4239',
          800: '#6E352E',
          900: '#522822',
        },
        amber: {
          50: '#FBF5E9',
          100: '#F6EBD2',
          200: '#F0DDB1',
          300: '#E9CB8E',
          400: '#DDB56A',
          500: '#C99A45',
          600: '#AD8136',
          700: '#8E6A2A',
          800: '#6F5221',
          900: '#523C18',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
