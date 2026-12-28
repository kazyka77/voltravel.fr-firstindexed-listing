const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const D = __dirname;
const qr = `<img src="data:image/png;base64,${fs.readFileSync(path.join(D, 'qr.png')).toString('base64')}" style="width:262px;height:262px;display:block;image-rendering:pixelated">`;

const cities = ['Kinshasa', 'Brazzaville', 'Pointe-Noire', 'Abidjan', 'Cotonou', 'Bangui',
  'Antananarivo', 'Nairobi', 'Casablanca', 'Marrakech', 'Tunis'];

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@page{size:A4;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:794px;height:1123px}
body{font-family:Inter,sans-serif;color:#fff;position:relative;overflow:hidden;
 background:radial-gradient(700px 600px at 90% 0%,#2a5b8f 0%,rgba(42,91,143,0) 70%),#18365a;
 -webkit-print-color-adjust:exact;print-color-adjust:exact}
.top{display:flex;justify-content:space-between;align-items:center;padding:52px 60px 0}
.brand{font-family:'Inter Display',Inter;font-weight:900;font-size:40px;letter-spacing:-1.5px}
.brand span{color:#ff5a3c}
.pill{border:2px solid rgba(255,255,255,.35);border-radius:40px;padding:8px 18px;font-weight:700;font-size:15px;letter-spacing:1px;text-transform:uppercase;color:#dbe4f0}
h1{font-family:'Inter Display',Inter;font-weight:900;font-size:76px;line-height:.98;letter-spacing:-3px;padding:56px 60px 0}
h1 span{color:#ff5a3c}
.hp{width:62px;height:62px;transform:rotate(45deg) translate(6px,-2px);margin-left:14px;vertical-align:-4px}
.sub{padding:22px 60px 0;font-size:25px;line-height:1.35;color:#dbe4f0;font-weight:500}
.chips{padding:26px 56px 0;display:flex;flex-wrap:wrap;gap:10px}
.chips i{font-style:normal;background:rgba(255,255,255,.10);border-radius:30px;padding:7px 15px;font-weight:600;font-size:16px}
.card{position:absolute;left:60px;right:60px;top:612px;height:330px;background:#fff;border-radius:28px;display:flex;align-items:center;padding:34px;gap:36px;color:#18365a}
.qr{width:262px;height:262px;flex:none;position:relative}
.qr svg{width:262px;height:262px;display:block}
.qr .logo{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;background:#fff;border-radius:14px;display:flex;align-items:center;justify-content:center}
.qr .logo svg{width:40px;height:40px;transform:rotate(45deg)}
.scan{font-family:'Inter Display',Inter;font-weight:900;font-size:40px;line-height:1.02;letter-spacing:-1.5px}
.scan span{color:#ff5a3c}
.how{margin-top:16px;font-size:19px;line-height:1.4;color:#3b5576;font-weight:500}
.url{margin-top:18px;font-weight:800;font-size:24px}
.url span{color:#ff5a3c}
.perks{position:absolute;left:60px;right:60px;top:968px;display:flex;justify-content:space-between}
.perks div{font-weight:700;font-size:19px}
.perks b{color:#ff5a3c;margin-right:6px}
.foot{position:absolute;left:60px;right:60px;bottom:40px;display:flex;justify-content:space-between;align-items:flex-end;font-size:15px;color:#b9c8dc}
.reco{font-size:17px;color:#fff;font-weight:600}
.reco .line{display:inline-block;width:250px;border-bottom:2px dashed rgba(255,255,255,.6);margin-left:8px;transform:translateY(-4px)}
</style></head><body>
<div class="top"><div class="brand">Vol<span>travel</span></div><div class="pill">Gratuit · Sans frais ajoutés</div></div>
<h1>Rentrer au pays<br><span>moins cher</span><svg class="hp" viewBox="0 0 24 24" fill="#ff5a3c"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg></h1>
<p class="sub">Comparez toutes les compagnies en une recherche,<br>puis réservez chez le vendeur le moins cher.</p>
<div class="chips">${cities.map(c => `<i>Paris → ${c}</i>`).join('')}</div>
<div class="card">
  <div class="qr">${qr}<div class="logo"><svg viewBox="0 0 24 24" fill="#ff5a3c"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg></div></div>
  <div><div class="scan">Scannez<br>et <span>comparez</span></div>
  <div class="how">Ouvrez l’appareil photo de votre téléphone et visez le code.</div>
  <div class="url">voltravel<span>.fr</span></div></div>
</div>
<div class="perks"><div><b>✓</b>Toutes les compagnies</div><div><b>✓</b>Direct et escale</div><div><b>✓</b>Conseils visa & bagages</div></div>
<div class="foot"><div class="reco">Recommandé par :<span class="line"></span></div><div>TikTok @voltravel1<br>contact@voltravel.fr</div></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3.125 });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: process.argv[2] + '.png', type: 'png' });
  await p.pdf({ path: process.argv[2] + '.pdf', format: 'A4', printBackground: true, pageRanges: '1' });
  await b.close();
})();
