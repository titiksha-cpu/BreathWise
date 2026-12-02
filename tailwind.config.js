/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#16324F',
          secondary: '#24445F',
        },
        teal: {
          primary: '#159A91',
          deep: '#107C73',
        },
        mint: '#EAF7F3',
        canvas: '#F5F8FA',
        ink: {
          primary: '#172B3A',
          secondary: '#64748B',
        },
        border: '#E2E8F0',
        aqi: {
          good: '#16A34A',
          satisfactory: '#84CC16',
          moderate: '#EAB308',
          poor: '#F97316',
          verypoor: '#DC2626',
          severe: '#7F1D1D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(22, 50, 79, 0.05), 0 8px 24px rgba(22, 50, 79, 0.04)',
        'card-hover': '0 4px 12px rgba(22, 50, 79, 0.08), 0 16px 32px rgba(22, 50, 79, 0.06)',
      },
    },
  },
  plugins: [],
};
