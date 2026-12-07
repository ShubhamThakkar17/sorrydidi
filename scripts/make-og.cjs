// Generates public/og.jpg (1200x630) — the WhatsApp / social link preview —
// from the same character SVGs the site uses.  Run: npm run og
// Needs Playwright with Chromium available (npx playwright install chromium).
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const { chromium } = require('playwright');
  const root = path.resolve(__dirname, '..');
  const { chhotu, didi } = await import(pathToFileURL(path.join(root, 'src/characters.js')).href);
  const html = `<!doctype html><html><head>
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Patrick+Hand&display=swap" rel="stylesheet">
  <style>
    body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:'Baloo 2',sans-serif;color:#4A3B3B;
      background:radial-gradient(90% 80% at 20% 10%,#FFD6E0,transparent 70%),radial-gradient(80% 80% at 100% 100%,#E4D9FF,transparent 70%),#FFF6EC;
      display:flex;align-items:center;justify-content:space-between;padding:0 70px;box-sizing:border-box}
    .txt{max-width:560px}
    h1{font-size:92px;line-height:1;margin:0 0 18px}
    p{font-family:'Patrick Hand',cursive;font-size:44px;margin:0;opacity:.85}
    .stage{display:flex;align-items:flex-end;height:470px;gap:6px;position:relative}
    .stage svg{height:100%;width:auto;overflow:visible}
    .stage:after{content:'';position:absolute;left:8%;right:8%;bottom:4px;height:18px;border-radius:50%;background:rgba(74,59,59,.1);z-index:-1}
    .h{position:absolute;color:#FF6B8B;font-size:40px}
  </style></head><body>
  <span class="h" style="left:40px;top:40px">♥</span><span class="h" style="left:610px;top:520px;font-size:30px;color:#B9A4F0">✦</span><span class="h" style="right:60px;top:30px;font-size:30px">♥</span>
  <div class="txt"><h1>Didi, ek minute? 🥺</h1><p>Ek chhota sa sorry, sirf tere liye 💌</p></div>
  <div class="stage">${chhotu('namaste')}${didi('angry')}</div>
  </body></html>`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'networkidle' }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.querySelectorAll('svg').forEach((s) => { s.pauseAnimations(); s.setCurrentTime(0.6); }));
  const out = path.join(root, 'public/og.jpg');
  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
  await browser.close();
  console.log('wrote', out);
})();
