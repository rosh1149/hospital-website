/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EAF6FF',
          100: '#D4EBFF',
          200: '#A8D7FF',
          300: '#7CC3FF',
          400: '#50AFFF',
          500: '#0F4C81',
          600: '#0C3D6A',
          700: '#092E50',
          800: '#061F37',
          900: '#03101D',
        },
        mint: {
          50: '#E8F5F3',
          100: '#C1E6E1',
          200: '#9AD7CE',
          300: '#73C8BC',
          400: '#4DB6AC',
          500: '#3BA89A',
          600: '#2E8A7F',
          700: '#216C64',
          800: '#154E49',
          900: '#08302F',
        },
        gold: {
          50: '#FBF5E7',
          100: '#F5EACF',
          200: '#EBD5A0',
          300: '#E1C071',
          400: '#D4AF37',
          500: '#C9A42F',
          600: '#A88A27',
          700: '#7F691D',
          800: '#564A14',
          900: '#2D250A',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
