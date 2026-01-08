/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35', // Orange (matching reference)
        secondary: '#4CAF50', // Green (matching reference)
        accent: '#FF6B35', // Orange accent
        text: '#1B1B1B',
        grey: '#A2A2A2',
        background: '#FFFFFF',
      },
      fontFamily: {
        heading: ['Georgia', 'Times New Roman', 'serif'],
        body: ['Inter', 'Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

