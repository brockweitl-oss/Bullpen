// Builds the public GitHub Pages site from bullpen.html + content.json.
// Usage: node makesite.cjs /home/user/bullpen
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const out = process.argv[2];
const dir = __dirname;
const page = fs.readFileSync(path.join(dir, 'bullpen.html'), 'utf8');

const head = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Bite-size lessons, spaced review and timed exam practice for the SIE, Series 7, Series 66 and Colorado Life & Health licenses.">
<meta name="theme-color" content="#0d8f82">
<meta name="apple-mobile-web-app-title" content="Bullpen">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px/1.5 system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
`;
fs.writeFileSync(path.join(out, 'index.html'), head + page + '\n</body>\n</html>\n');
fs.copyFileSync(path.join(dir, 'content.json'), path.join(out, 'content.json'));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Bullpen', short_name: 'Bullpen', start_url: './', background_color: '#f3f5ef', theme_color: '#0d8f82',
  icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// Icons: the bull mascot on the brand teal, drawn from the page's own SVG symbol.
const sym = page.match(/<symbol id="bull"[\s\S]*?<\/symbol>/)[0].replace('<symbol id="bull" viewBox="0 0 120 110">', '').replace('</symbol>', '');
(async () => {
  fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
  const b = await chromium.launch();
  for (const [name, size] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<body style="margin:0"><svg width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#0d8f82"/><g transform="translate(14 18) scale(0.77)">${sym}</g></svg></body>`);
    await p.screenshot({ path: path.join(out, 'icons', name + '.png') });
    await p.close();
  }
  await b.close();
  console.log('site written to', out);
})();
