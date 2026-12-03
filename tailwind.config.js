export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#F7FAFF',
          surface: '#FFFFFF',
          'surface-hover': '#F2F6FF',
          border: '#D6E0F0',
          primary: '#0B1B3A',
          muted: '#4B5563',
          accent: '#1E3A8A',
          'accent-hover': '#1B3379',
          'accent-text': '#ffffff',
        },
        bg: '#F7FAFF',
        surface: '#FFFFFF',
        'surface-hover': '#F2F6FF',
        accent: '#1E3A8A',
        'accent-hover': '#1B3379',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Lora', 'sans-serif'],
      },
      borderRadius: {
        theme: '14px',
      },
    },
  },
  plugins: [],
};