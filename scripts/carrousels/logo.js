const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:1080px;height:1080px;background:radial-gradient(700px 600px at 70% 20%,#24507f,#18365a 70%);display:flex;align-items:center;justify-content:center;font-family:'Inter Display',Inter,sans-serif}
  .c{text-align:center;color:#fff}
  svg{width:330px;height:330px;transform:rotate(45deg);margin-bottom:10px}
  .n{font-weight:900;font-size:150px;letter-spacing:-6px;line-height:1}
  .n span{color:#ff5a3c}
  </style></head><body><div class="c">
  <svg viewBox="0 0 24 24" fill="#ff5a3c"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
  <div class="n">Vol<span>travel</span></div></div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'voltravel-photo-profil.jpg', type: 'jpeg', quality: 92 });
  await b.close();
})();
