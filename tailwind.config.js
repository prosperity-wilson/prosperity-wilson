/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,html}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#10283f', deep: '#0d2439', soft: '#183b5a' },
        ink: '#172536',
        paper: '#f7f8f6',
        teal: '#1d7f78',
        blue: '#2d6cdf',
        muted: '#617080',
        line: '#d9e1e4'
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
