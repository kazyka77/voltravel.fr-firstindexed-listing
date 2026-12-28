const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 500 }, deviceScaleFactor: 2 });
  await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0}
  body{width:1500px;height:500px;overflow:hidden;position:relative;font-family:'Inter Display',Inter,sans-serif;
   background:radial-gradient(900px 500px at 75% 0%,#2a5b8f 0%,rgba(42,91,143,0) 70%),radial-gradient(700px 400px at 10% 100%,#23466f 0%,rgba(35,70,111,0) 70%),#18365a}
  svg.bg{position:absolute;inset:0}
  .t{position:absolute;left:0;right:0;top:170px;text-align:center;color:#fff}
  .h{font-weight:800;font-size:64px;letter-spacing:-2px;line-height:1}
  .h span{color:#ff5a3c}
  .s{margin-top:18px;font-family:Inter;font-weight:600;font-size:30px;color:#c9d6e6;letter-spacing:.5px}
  .s b{color:#fff}
  </style></head><body>
  <svg class="bg" viewBox="0 0 1500 500">
    <g fill="#fff" opacity=".07">${Array.from({length:60},(_,i)=>`<circle cx="${(i*137)%1500}" cy="${(i*89)%500}" r="${1+(i%3)}"/>`).join('')}</g>
    <path d="M90 360 C 300 60, 560 50, 715 72" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round" opacity=".85"/>
    <path d="M790 72 C 950 52, 1220 70, 1410 360" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round" opacity=".85"/>
    <circle cx="90" cy="360" r="10" fill="#ff5a3c"/><circle cx="1410" cy="360" r="10" fill="#ff5a3c"/>
    <text x="90" y="405" text-anchor="middle" fill="#c9d6e6" font-family="Inter" font-weight="700" font-size="24">PARIS</text>
    <text x="1410" y="405" fill="#c9d6e6" font-family="Inter" font-weight="700" font-size="24" text-anchor="middle">AFRIQUE</text>
    <g transform="translate(752 68) rotate(95) scale(5)" fill="#ff5a3c"><path d="M9 6.5v-1l-4-2.5V0.75a.75.75 0 0 0-1.5 0V3l-4 2.5v1l4-1.25V8.5l-1 .75V10l1.75-.5 1.75.5v-.75l-1-.75V5.25z" transform="translate(-4.5 -5)"/></g>
  </svg>
  <div class="t"><div class="h">Vols pas chers <span>France ↔ Afrique</span></div>
  <div class="s">Comparez gratuitement sur <b>voltravel.fr</b></div></div>
  </body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: '/home/user/voltravel-arriere-plan.jpg', type: 'jpeg', quality: 92 });
  await b.close();
})();
