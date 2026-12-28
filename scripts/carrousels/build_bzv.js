const { chromium } = require('playwright');
const path = require('path');
const OUT = path.dirname(__filename);

const slides = [
  { type: 'cover' },
  { n: 1, t: 'Réservez tôt', d: "Décembre, juillet et août : c'est là que la diaspora voyage. Les prix montent vite.", tag: 'Fêtes & été = plusieurs mois à l’avance' },
  { n: 2, t: 'Direct ou escale ?', d: 'Air France vole en direct. Via Casablanca ou Addis-Abeba, c’est souvent nettement moins cher.', tag: 'Direct ≈ 8 h · Escale ≈ 12 à 15 h' },
  { n: 3, t: 'Pensez à Kinshasa', d: 'Brazza et Kin se font face sur le fleuve Congo. Comparez aussi les vols Paris → Kinshasa.', tag: '⚠️ Il faut alors les visas des 2 pays' },
  { n: 4, t: 'CDG ou Orly ?', d: 'Le direct part de Charles-de-Gaulle, certains vols avec escale partent d’Orly.', tag: 'Comparez les deux aéroports' },
  { n: 5, t: 'Vérifiez les bagages', d: 'Le nombre de valises incluses change beaucoup d’une compagnie à l’autre.', tag: 'Comparez le prix valises comprises' },
  { type: 'cta' },
];

const css = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;font-family:Inter,sans-serif;color:#fff;overflow:hidden;
 background:radial-gradient(1200px 900px at 85% 8%, #24507f 0%, rgba(36,80,127,0) 60%),#18365a;position:relative}
.brand{position:absolute;top:150px;left:90px;font-weight:800;font-size:44px;letter-spacing:-1px}
.brand span{color:#ff5a3c}
.route{position:absolute;top:156px;right:90px;font-weight:600;font-size:30px;color:#b9c8dc}
.wrap{position:absolute;left:90px;right:150px;top:470px}
.num{font-family:'Inter Display',Inter;font-weight:900;font-size:300px;line-height:.8;color:#ff5a3c;letter-spacing:-12px}
h1{font-family:'Inter Display',Inter;font-weight:800;font-size:100px;line-height:1.02;letter-spacing:-3px;margin-top:60px}
p{font-size:48px;line-height:1.35;color:#dbe4f0;margin-top:44px;font-weight:500}
.tag{display:inline-block;margin-top:64px;background:#ff5a3c;color:#fff;font-weight:700;font-size:36px;padding:20px 32px;border-radius:18px}
.dots{display:flex;gap:14px;margin-top:80px}
.dots i{width:18px;height:18px;border-radius:9px;background:#3a5b82;display:block}
.dots i.on{background:#ff5a3c;width:54px}
.plane{position:absolute;right:-60px;top:330px;width:520px;opacity:.10}
.cover h1{font-size:132px;letter-spacing:-5px;margin-top:0}
.cover .kicker{font-size:40px;font-weight:700;color:#ff5a3c;text-transform:uppercase;letter-spacing:4px;margin-bottom:40px}
.cover .big{font-family:'Inter Display',Inter;font-weight:900;font-size:150px;line-height:.95;letter-spacing:-6px}
.cover .big span{color:#ff5a3c}
.cover p{font-size:52px}
.swipe{margin-top:70px;font-size:40px;font-weight:700;color:#fff;opacity:.9}
.cta h1{font-size:112px}
.url{margin-top:60px;display:inline-block;background:#fff;color:#18365a;font-weight:800;font-size:64px;padding:26px 44px;border-radius:22px;letter-spacing:-1px}
.url span{color:#ff5a3c}
.small{font-size:34px;color:#b9c8dc;margin-top:56px;line-height:1.4;font-weight:500}
`;

const plane = `<svg class="plane" viewBox="0 0 24 24" fill="#fff"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`;

function dots(i) {
  return `<div class="dots">${slides.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>`;
}

function html(s, i) {
  const head = `<div class="brand">Vol<span>travel</span></div><div class="route">Paris → Brazzaville</div>${plane}`;
  let body;
  if (s.type === 'cover') {
    body = `<div class="wrap cover"><div class="kicker">Diaspora · Bons plans</div>
      <div class="big" style="font-size:128px">Paris <span>→</span><br>Brazzaville</div>
      <p>5 astuces pour payer votre billet moins cher</p>
      <div class="swipe">Glissez →</div></div>`;
  } else if (s.type === 'cta') {
    body = `<div class="wrap cta"><h1>Comparez en&nbsp;1&nbsp;clic</h1>
      <p>Toutes les compagnies, direct et escale. Vous réservez chez le vendeur, sans frais ajoutés.</p>
      <div class="url">voltravel<span>.fr</span></div>
      <div class="small">Avant de partir : visa obligatoire pour le Congo et vaccin contre la fièvre jaune exigé à l’arrivée. Vérifiez les règles en vigueur.</div></div>`;
  } else {
    body = `<div class="wrap"><div class="num">${s.n}</div><h1>${s.t}</h1><p>${s.d}</p><div class="tag">${s.tag}</div></div>`;
  }
  body = body.replace(/<\/div>$/, dots(i) + '</div>');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${head}${body}</body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (let i = 0; i < slides.length; i++) {
    await page.setContent(html(slides[i], i), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, 'bzv', `brazzaville-${i + 1}.jpg`), type: 'jpeg', quality: 90 });
  }
  await browser.close();
})();
