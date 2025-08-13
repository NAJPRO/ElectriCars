/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00A8E8',
          50: '#E5F8FF',
          100: '#CCF1FF',
          200: '#99E3FF',
          300: '#66D5FF',
          400: '#33C7FF',
          500: '#00A8E8',
          600: '#0086BA',
          700: '#00658B',
          800: '#00435C',
          900: '#00222E',
        },
        secondary: {
          DEFAULT: '#0A2540',
          50: '#E8ECF0',
          100: '#D1D9E1',
          200: '#A3B3C3',
          300: '#748DA5',
          400: '#466787',
          500: '#0A2540',
          600: '#081E33',
          700: '#061726',
          800: '#04101A',
          900: '#02080D',
        },
        accent: {
          DEFAULT: '#00D1A9',
          50: '#E5FDF7',
          100: '#CCFBEF',
          200: '#99F7DF',
          300: '#66F3CF',
          400: '#33EFBF',
          500: '#00D1A9',
          600: '#00A787',
          700: '#007D65',
          800: '#005443',
          900: '#002A22',
        },
        neutral: {
          50: '#F8F9FA',
          100: '#F1F3F4',
          200: '#E3E7EA',
          300: '#D5DBE0',
          400: '#C7CFD6',
          500: '#9AA5B1',
          600: '#6C7B7F',
          700: '#505967',
          800: '#343A46',
          900: '#1A1D23',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};