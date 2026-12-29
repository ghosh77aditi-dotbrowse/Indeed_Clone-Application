/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indeed: {
          blue: '#2557a7',
          darkBlue: '#003a9b',
          lightBlue: '#eef2fc',
          hoverBlue: '#164081',
          accent: '#2164f3',
          border: '#d4d2d0',
          textDark: '#2d2d2d',
          textMuted: '#595959',
          bgGray: '#f3f2f1',
          green: '#0f8a3c',
          greenLight: '#e6f7ec',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'indeed-card': '0 2px 4px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'indeed-hover': '0 4px 12px rgba(0, 0, 0, 0.12)',
        'pane': '0 4px 20px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
