/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102B57',
          dark: '#0B234A',
        },
        royal: {
          DEFAULT: '#073D91',
          hover: '#063278',
        },
        crimson: {
          DEFAULT: '#E0113F',
          dark: '#BD0D32',
        },
        surface: {
          main: '#F5F7FB',
          hero: '#F0F4FB',
          card: '#FFFFFF',
          blue: '#EAF1FC',
          green: '#E8F7EF',
        },
        ink: {
          heading: '#102B57',
          primary: '#1E293B',
          secondary: '#64748B',
          muted: '#94A3B8',
          success: '#166047',
        },
        line: {
          DEFAULT: '#DCE3ED',
          input: '#D9DEE7',
          success: '#B5DFCA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        nepali: ['"Noto Sans Devanagari"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      maxWidth: {
        container: '1140px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(16, 43, 87, 0.05)',
        'card-hover': '0 10px 28px rgba(16, 43, 87, 0.10)',
        search: '0 8px 30px rgba(16, 43, 87, 0.08)',
        header: '0 2px 12px rgba(16, 43, 87, 0.06)',
      },
      borderRadius: {
        card: '16px',
        control: '10px',
      },
    },
  },
  plugins: [],
};
