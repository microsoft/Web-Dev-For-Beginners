// Offline stand-in for the Google Fonts stylesheet API, used by `next build`
// only when fonts.googleapis.com is unreachable (for example when running the
// workflows locally with `act` behind a firewall). Enable it with:
//   NEXT_FONT_GOOGLE_MOCKED_RESPONSES=$PWD/tests/helpers/next-font-google-mock.cjs
// CI on GitHub-hosted runners fetches the real fonts and does not use this.
//
// Turbopack reads this module as plain data and downloads each font file over
// HTTP, so the stylesheets point at the official Geist release on GitHub
// (vercel/geist-font v1.9.2). Add an entry when a lesson loads another font
// with next/font/google.
const geist = 'https://raw.githubusercontent.com/vercel/geist-font/ef2597cfc42f4797676df105517ccc0a1cfa6569/fonts';

const fonts = {
  Geist: `${geist}/Geist/webfonts/Geist%5Bwght%5D.woff2`,
  'Geist Mono': `${geist}/GeistMono/webfonts/GeistMono%5Bwght%5D.woff2`,
};

const stylesheetUrl = (family) =>
  `https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@100..900&display=swap`;

const stylesheet = (family, file) => `@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url(${file}) format('woff2');
}`;

module.exports = Object.fromEntries(
  Object.entries(fonts).map(([family, file]) => [stylesheetUrl(family), stylesheet(family, file)]),
);
