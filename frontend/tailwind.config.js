/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // 🌗 التبديل عن طريق كلاس "dark" على الـ html tag
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // 🎨 ألوان هادئة، من غير بهرجة
        primary: {
          50: '#f4f7fb',
          100: '#e5ecf5',
          200: '#c9d9ea',
          300: '#a3bfda',
          400: '#7ba1c4',
          500: '#5c85ac', // اللون الأساسي
          600: '#496b8c',
          700: '#3c5771',
          800: '#33495e',
          900: '#2c3e50',
        },
        surface: {
          light: '#fbfaf8',
          dark: '#1c2128',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
