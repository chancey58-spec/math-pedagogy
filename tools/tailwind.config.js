// 首頁（index.html）用的 Tailwind 設定。改了 index.html 的 class 後，在 repo 根目錄執行：
//   npx tailwindcss@3 -c tools/tailwind.config.js -i tools/tailwind.input.css -o assets/site.css --minify
const path = require('path');
module.exports = {
  content: [path.join(__dirname, '../index.html')],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#1E3A5F', light: '#2B5082', dark: '#132640' },
        ivory: '#F8FAFC',
        amberwarm: { DEFAULT: '#D97706', light: '#FEF3C7' },
        emeraldaccent: { DEFAULT: '#059669', light: '#D1FAE5' }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif']
      }
    }
  }
};
