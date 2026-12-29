// texty z nastaveni.js
for (const [id, key] of [['nazev','nazev'],['podnazev','podnazev'],['uvod','uvod'],['start','tlacitko']])
  document.getElementById(id).textContent = TEXTY[key];

// ---------- HODINY: 12 světýlek = 12 hodin ----------
const clock = document.getElementById('clock');
function el(tag, attrs) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  clock.appendChild(e);
  return e;
}
el('circle', { r:104, fill:'#0c103399', stroke:'#ffd58a', 'stroke-width':2 });
const dots = [];
for (let i = 0; i < 12; i++) {
  const a = i * Math.PI / 6;
  dots.push(el('circle', { cx:Math.sin(a)*86, cy:-Math.cos(a)*86, r:6 }));
}
const hHand = el('line', { y2:-48, stroke:'#fff3e4', 'stroke-width':5, 'stroke-linecap':'round' });
const mHand = el('line', { y2:-70, stroke:'#ff9ec4', 'stroke-width':3, 'stroke-linecap':'round' });
el('circle', { r:6, fill:'#ffd58a' });

function tick() {
  const now = new Date();
  hHand.setAttribute('transform', `rotate(${(now.getHours()%12)*30 + now.getMinutes()/2})`);
  mHand.setAttribute('transform', `rotate(${now.getMinutes()*6})`);

  // kolik hodin už se otevřelo (0 až 12)
  const open = now < START ? 0 : Math.min(12, Math.floor((now - START) / 3600000) + 1);
  dots.forEach((d, i) => d.setAttribute('fill', i < open ? '#ffd58a' : '#ffffff33'));

  const left = Math.max(0, Math.floor((END - now) / 1000));
  document.getElementById('label').textContent = left ? TEXTY.odpocet : TEXTY.novyRok;
  const parts = [[Math.floor(left/86400),'den','dny','dní'], [Math.floor(left/3600)%24,'hodina','hodiny','hodin'],
                 [Math.floor(left/60)%60,'minuta','minuty','minut'], [left%60,'vteřina','vteřiny','vteřin']];
  document.getElementById('time').innerHTML = parts.map(([n, jedna, dve, pet]) =>
    `<div><b>${String(n).padStart(2,'0')}</b><span>${n === 1 ? jedna : n > 1 && n < 5 ? dve : pet}</span></div>`).join('');
}
tick();
setInterval(tick, 1000);

document.getElementById('start').onclick = () => {
  document.getElementById('msg').textContent = new Date() < START
    ? TEXTY.predStartem
    : TEXTY.poStartu;
  burst(innerWidth/2, innerHeight/3);
};

// ---------- TADY SI MŮŽEŠ ZMĚNIT HESLO A PSANÍČKA ----------
const HESLO = '1609';
const PSANICKA_MISI = [
  "Tenhle rok chci zakončit právě s tebou.",
  "Zapaluješ ve mně světlo, i když je venku tma.",
  "Moje srdce si chytil už dávno.",
  "Ať nám osud nalije hodně společných dní.",
  "Jedno slovo, které mi připomíná tebe.",
  "Moje největší štěstí jsi ty.",
  "S tebou mám ohňostroj i v obyčejný den.",
  "Na nás! Ať nám to spolu pořád bublá.",
  "Pamatuju si s tebou i maličkosti.",
  "Tvoje přání chci plnit s tebou.",
  "I hvězdy vědí, že k sobě patříme.",
  "Poslední pusa roku i první toho dalšího je tvoje."
];

// VELKÝ DOPIS: nadpis, text a dvě fotky (čísla ze složky fotky). Uprav si ho po svém.
const DOPIS = [
  ["Můj Josífku,", "jsou to teprve tři měsíce. Vím, že to na papíře nevypadá jako moc. Jenže já si už teď těžko vzpomínám, jaké to bylo, než jsi přišel.", [1, 2]],
  ["Na začátku", "Nevěděla jsem, co z nás bude. Jen jsem si všimla, že čekám na tvoje zprávy a že se usmívám do telefonu jako blázen.", [3, 4]],
  ["Potom", "A pak to přišlo potichu. Žádný ohňostroj, spíš klid. Ten pocit, že před tebou nemusím nic hrát a že můžu být prostě já.", [5, 6]],
  ["Tři měsíce", "Máme za sebou jen kousek cesty. Ještě o sobě všechno nevíme a mně se to líbí, protože se mám pořád na co těšit. Na tvoje historky, na tvoje zvyky, i na to, čím mě budeš štvát.", [7, 8]],
  ["Do nového roku", "Neslibuju, že to bude vždycky jednoduché. Slibuju, že tu budu, že tě budu poslouchat a že si tě budu vybírat i v obyčejné dny.", [9, 10]],
  ["A o půlnoci", "Až budou všichni počítat poslední vteřiny, já budu myslet na to, že ten nejlepší kus roku přišel na jeho konci. Byl jsi to ty. Miluju tě.", [11, 12]]
];
// ---------- MISE A MAPA ----------
(() => {
const css = document.createElement('style');
css.textContent = `
#mapBtn{position:fixed;right:12px;bottom:12px;z-index:20;padding:10px 18px}
.ov{position:fixed;inset:0;z-index:30;background:#02040ce6;display:none;overflow:auto;padding:14px}.ov.on{display:flex}
.paper{margin:auto;width:min(720px,100%);padding:22px 16px;color:#4a2f17;border-radius:6px;animation:roll .9s cubic-bezier(.2,.8,.2,1);
 background:radial-gradient(ellipse,#f8ebc6 50%,#d2ac6c);box-shadow:inset 0 0 60px #6b441799,0 20px 50px #000}
@keyframes roll{from{clip-path:inset(48% 0);transform:rotate(-2deg)}to{clip-path:inset(0)}}
.paper h2{font:700 1.6rem Cinzel,serif;margin-bottom:12px}.paper p{text-shadow:none;margin:8px auto}
.stop{display:flex;align-items:center;gap:12px;width:88%;margin:0 0 14px;padding:8px;text-align:left;border-bottom:3px dashed #9a6b35}
.stop:nth-of-type(even){margin-left:12%}.stop div{flex:1}
.seal{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#ffe9c4;font:700 1.1rem Cinzel,serif;background:radial-gradient(circle at 35% 30%,#c8404f,#6e0f1e);box-shadow:0 3px 6px #0007}
.done .seal{background:radial-gradient(circle at 35% 30%,#e8c56a,#8a6414)}
.paper button{font-size:.95rem;padding:9px 16px;margin:5px}.paper button:disabled{opacity:.4}
.play{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;align-items:center}
canvas.game{position:static;pointer-events:auto;width:min(320px,100%);height:auto;border-radius:14px;touch-action:none;box-shadow:0 8px 24px #0008}
.pol{position:relative;width:210px;padding:10px 10px 38px;background:#fffaf0;box-shadow:0 8px 20px #0007;transform:rotate(3deg)}
.win{width:100%;aspect-ratio:4/5;background:#1a1430;position:relative;overflow:hidden;display:grid;place-items:center;color:#f5c77e}
.win img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:dev 3s forwards}
@keyframes dev{from{filter:blur(22px) brightness(3) sepia(1);transform:scale(1.3)}}
.cover{position:absolute;inset:0;display:grid;place-items:center;background:repeating-linear-gradient(45deg,#4b1530 0 14px,#3a0f26 14px 28px);transition:transform 1s 1s,opacity 1s 1s}
.lock{width:56px;height:46px;border-radius:8px;background:linear-gradient(#ffe0a6,#b7802f);position:relative}
.lock:before{content:"";position:absolute;left:10px;bottom:40px;width:24px;height:28px;border:6px solid #e9c077;border-bottom:0;border-radius:20px 20px 0 0;transform-origin:100% 100%;transition:.6s}
.opened .lock{animation:shake .5s}.opened .lock:before{transform:translateY(-10px) rotate(35deg)}
.opened .cover{transform:translateY(105%) rotate(8deg);opacity:0}
@keyframes shake{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.letter{font-size:1.3rem;min-height:2em}
.env{position:relative;width:min(300px,90%);height:190px;margin:30px auto;cursor:pointer;background:#e8cf9a;box-shadow:0 14px 30px #0008;animation:float 2.5s ease-in-out infinite}
.env:before{content:"";position:absolute;inset:0;background:#b98d4f;clip-path:polygon(0 0,100% 0,50% 62%);transform-origin:top;transition:transform 1s;z-index:1}
.env .seal{position:absolute;left:calc(50% - 30px);top:88px;width:60px;height:60px;z-index:2;transition:.6s}
.env.otv{animation:none}.env.otv:before{transform:rotateX(180deg);z-index:0}.env.otv .seal{transform:scale(2.5) rotate(90deg);opacity:0}
@keyframes float{50%{transform:translateY(-10px)}}
.env{margin-top:100px;animation:fly 3s cubic-bezier(.2,.8,.3,1) backwards,float 2.5s 3s ease-in-out infinite;box-shadow:0 0 40px #ffd58a,0 14px 30px #0008}
@keyframes fly{0%{transform:translate(-90vw,-60vh) rotate(-720deg) scale(.1)}55%{transform:translate(35vw,-12vh) rotate(18deg) scale(.6)}80%{transform:translate(-6vw,3vh) rotate(-8deg) scale(1.15)}}
.env:after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(#f3ddaa,#d9b677);clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)}
.env:before{z-index:2}.env .seal{z-index:3;animation:pulse 1.4s 3s infinite}
.env i{position:absolute;left:8%;right:8%;top:10px;height:160px;background:repeating-linear-gradient(#fffaf0 0 17px,#d8c7a5 17px 18px);transition:transform 1.1s .9s}
.env.otv i{transform:translateY(-105px)}
.ov{background:radial-gradient(circle at 50% 20%,#2a1c5566,#02040c88)}
.ov:before,.ov:after{content:"";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(circle,#ffd58a 1.5px,transparent 3px),radial-gradient(circle,#fff 1px,transparent 2px);background-size:170px 190px,110px 130px;animation:drift 18s linear infinite;opacity:.45}
.ov:after{animation-duration:30s;background-position:60px 40px}
@keyframes drift{to{background-position:170px -380px,220px -260px}}
.paper{position:relative;z-index:1;border:3px solid #b8862f;outline:1px solid #f3d58e;outline-offset:-10px;border-radius:16px;padding:28px 20px}
.paper h2{text-align:center;color:#6e1a2c;text-shadow:0 1px 0 #fff8}
.paper h2:after{content:"✦ ♥ ✦";display:block;font-size:.8rem;color:#b8862f;letter-spacing:.5em;margin-top:4px}
.stop{background:linear-gradient(120deg,#fffaf0cc,#f3dfaecc);border:1px solid #b8862f88;border-radius:14px;box-shadow:0 5px 12px #5a380f33;transition:transform .25s;animation:in .5s backwards}
.stop:hover{transform:translateY(-3px) scale(1.015)}
@keyframes in{from{opacity:0;transform:translateX(-25px)}}
.stop:has(button:enabled):not(.done) .seal{animation:pulse 1.6s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 #c8404fcc}100%{box-shadow:0 0 0 16px #c8404f00}}
.paper button,#mapBtn{background:linear-gradient(110deg,#c98b35 20%,#fff0c4 40%,#c98b35 60%);background-size:250% 100%;animation:shine 3s linear infinite;border-radius:30px}
@keyframes shine{to{background-position:-250% 0}}
canvas.game{border:3px solid #d9a94f;outline:5px solid #3a2244;box-shadow:0 0 35px #ffb85a88,0 14px 30px #000a}
.dopis{white-space:pre-line;background:#fffaf0;padding:24px 18px;margin:12px auto;font-size:1.3rem;box-shadow:0 8px 24px #0006;animation:out 1.6s ease-out}
@keyframes out{from{transform:translateY(60px) rotateX(-70deg);opacity:0}}
.dopis{animation-fill-mode:backwards;border-radius:4px;background:linear-gradient(#fffdf6,#fbf0d8);text-align:center}
.dopis h3{font:italic 2rem 'Great Vibes',cursive;color:#8a1f36}
.dopis .kolaz img{width:42%;height:auto;aspect-ratio:4/5;border:8px solid #fff;border-bottom-width:28px;box-shadow:0 8px 18px #0006}
.paper>*{animation-duration:.6s}.paper>h2,.paper>.play{animation-name:in}
.ball{position:static;pointer-events:auto;height:auto;width:min(420px,88vw,52vh);aspect-ratio:3/4;margin:auto;cursor:pointer;transition:transform .9s cubic-bezier(.3,1.6,.5,1),clip-path .9s;filter:drop-shadow(0 20px 20px #000a)}
.paper.bare{background:none;border:0;outline:0;box-shadow:none;animation:none}.paper.bare h2,.paper.bare p{color:#ffe2ad;text-shadow:0 2px 6px #000}
.mapa{position:relative;width:100%;aspect-ratio:400/1640;background:radial-gradient(ellipse,#f7e8bd 45%,#cfa45f);border:2px solid #7a5223;box-shadow:inset 0 0 50px #6b4417aa}
.mapa svg{position:absolute;inset:0;width:100%;height:100%}
.mapa .pin{position:absolute;width:17%;aspect-ratio:1;padding:0;margin:0;border-radius:50%;transform:translate(-50%,-50%);border:3px solid #fff3cf;background:radial-gradient(circle at 35% 30%,#c8404f,#5d0b19);animation:none;box-shadow:0 6px 12px #0007}
.mapa .pin canvas{width:100%;height:100%;pointer-events:none;position:static}
.mapa .pin:enabled:not(.got){animation:pulse 1.6s infinite}.mapa .pin.got{background:radial-gradient(circle at 35% 30%,#f0d27a,#8a6414)}
.mapa .pin:disabled{opacity:1;filter:grayscale(.8) brightness(.8)}
.tag{position:absolute;width:52%;transform:translateY(-50%) rotate(-1.5deg);padding:6px 8px;background:#fffaeb;border:1px solid #9a6b35;box-shadow:0 4px 8px #5a380f55;font-size:.95rem;line-height:1.2;text-align:center}
.tag b{display:block;font-family:Cinzel,serif;font-size:.85rem}
.kolaz{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.kolaz img{width:74px;height:74px;object-fit:cover;border:4px solid #fff;transform:rotate(-4deg)}.kolaz img:nth-child(even){transform:rotate(5deg)}`;
const zrno = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.035' numOctaves='5' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .25 0 0 0 0 .08 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")`;
css.textContent += `
.paper:not(.bare),.mapa,.dopis{background-image:${zrno},radial-gradient(ellipse at 50% 30%,#fff6d8,#e9cf94 60%,#b8864a)}
.paper{box-shadow:inset 0 0 25px #8a5a22,inset 0 0 90px #5a300f88,0 0 50px #ffb85a44,0 25px 60px #000}
.paper h2{font:400 2.5rem 'Great Vibes',cursive}
.paper.noc{color:#f8ecd6;background:radial-gradient(circle at 50% 0,#4a2a6e,#171238 55%,#0a0a1f);box-shadow:inset 0 0 60px #000a,0 0 60px #c76bff55,0 25px 60px #000}
.paper.noc h2{color:#ffe2a8;text-shadow:0 0 18px #ffb347}
.paper.noc .letter{font:400 1.8rem 'Great Vibes',cursive;color:#ffd9e6;text-shadow:0 0 12px #ff5d8f}
.pol{color:#4a2f17}.pol:before{content:"";position:absolute;top:-12px;left:35%;width:30%;height:24px;background:#f3d58ecc;transform:rotate(-4deg);z-index:1}
.mapa{border:6px double #8a6414;overflow:hidden}
.mapa:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 40%,#fff5 50%,transparent 60%) 0 0/300% 100%;animation:shine 7s linear infinite}
.tag{border-radius:3px 14px}.tag b{color:#6e1a2c}
.ov:has(.bare){background:radial-gradient(circle,#3a2260,#070716 75%)}
.dopis h3{font-size:2.6rem}.dopis p{font-size:1.4rem;line-height:1.6}
.dopis:first-of-type p:first-letter{font:400 3.2rem 'Great Vibes',cursive;color:#8a1f36}`;
document.head.append(css);

const add = (p, tag, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; p.append(e); return e; };
const rnd = (a, b) => a + Math.random() * (b - a);
const near = (p, x, y, r) => Math.hypot(p.x - x, p.y - y) < r;
let c, parts = [];

// ----- kreslení -----
const circle = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const text = (s, x = 160, y = 28) => { c.fillStyle = '#ffe2ad'; c.font = '600 17px Cinzel, serif'; c.textAlign = 'center'; c.fillText(s, x, y); };
const heartPt = (t, s) => [16 * Math.sin(t) ** 3 * s, -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * s];
function shape(type, x, y, s, col) {
  c.save(); c.translate(x, y); c.fillStyle = c.strokeStyle = col; c.lineWidth = s / 6; c.shadowColor = col; c.shadowBlur = 12; c.beginPath();
  if (type === 'heart') for (let t = 0; t < 6.3; t += .1) c.lineTo(...heartPt(t, s / 17));
  if (type === 'star') for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .45 : s, a = i * Math.PI / 5; c.lineTo(Math.sin(a) * r, -Math.cos(a) * r); }
  if (type === 'moon') { c.arc(0, 0, s, .9, 5.38); c.bezierCurveTo(-s * .55, -s * .6, -s * .55, s * .6, s * .62, s * .78); }
  if (type === 'bell') { c.moveTo(-s, s * .6); c.quadraticCurveTo(-s * .5, s * .3, -s * .6, -s * .3); c.arc(0, -s * .3, s * .6, Math.PI, 0); c.quadraticCurveTo(s * .5, s * .3, s, s * .6); c.arc(0, s * .7, s * .25, 0, Math.PI); }
  if (type === 'glass') { c.moveTo(-s * .5, -s); c.lineTo(s * .5, -s); c.quadraticCurveTo(s * .5, s * .2, 0, s * .2); c.quadraticCurveTo(-s * .5, s * .2, -s * .5, -s); c.rect(-s * .06, s * .1, s * .12, s * .8); c.rect(-s * .4, s * .85, s * .8, s * .12); }
  if (type === 'clover') for (let i = 0; i < 4; i++) { c.moveTo(0, 0); const a = i * Math.PI / 2; c.arc(Math.cos(a) * s * .5, Math.sin(a) * s * .5, s * .45, 0, 7); }
  if (type === 'lantern') { c.moveTo(-s * .7, -s * .6); c.quadraticCurveTo(0, -s * 1.5, s * .7, -s * .6); c.lineTo(s * .45, s * .8); c.lineTo(-s * .45, s * .8); }
  const g = c.createRadialGradient(-s * .3, -s * .4, s * .05, 0, 0, s * 1.3);
  g.addColorStop(0, '#fff'); g.addColorStop(.35, col); g.addColorStop(1, col);
  c.fillStyle = g; c.shadowBlur = s; c.fill();
  c.shadowBlur = 0; c.lineWidth = 1; c.strokeStyle = '#ffffff88'; c.stroke();
  if (type === 'lantern') { c.fillStyle = '#fff3b0'; c.shadowColor = '#ffd04d'; c.shadowBlur = 20; c.beginPath(); c.ellipse(0, s * .45, s * .18, s * .32, 0, 0, 7); c.fill(); }
  c.restore();
}
// noční krajina za každou hrou
function scene(t) {
  const bg = c.createLinearGradient(0, 0, 0, 360); bg.addColorStop(0, '#030720'); bg.addColorStop(.6, '#1d2158'); bg.addColorStop(1, '#6a3560');
  c.fillStyle = bg; c.fillRect(0, 0, 320, 360);
  for (let j = 0; j < 3; j++) { c.strokeStyle = ['#4fe3c122', '#9b7bff22', '#ff7ab822'][j]; c.lineWidth = 34; c.beginPath();
    for (let x = 0; x <= 320; x += 16) c.lineTo(x, 70 + j * 35 + Math.sin(x / 55 + t / 1800 + j * 2) * 22); c.stroke(); }
  for (let k = 0; k < 70; k++) { c.globalAlpha = .4 + .4 * Math.sin(t / 600 + k); circle(k * 97 % 320, k * 53 % 300, k % 9 ? .9 : 1.8, '#fff'); }
  c.globalAlpha = 1;
  c.save(); c.shadowColor = '#ffe9b8'; c.shadowBlur = 30; circle(278, 62, 17, '#fff1cc'); c.restore();
  [['#171a44', 312, 20], ['#0b0d2a', 336, 13]].forEach(([col, y, h]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 360);
    for (let x = 0; x <= 320; x += 10) c.lineTo(x, y + Math.sin(x / 40 + y) * h); c.lineTo(320, 360); c.fill(); });
  for (let k = 0; k < 14; k++) circle(k * 71 % 320, 330 + k * 13 % 26, 1.4, '#ffd58a');
}
const spark = (x, y, col = '#ffd58a', n = 20, v = 3) => { for (let i = 0; i < n; i++) parts.push({ x, y, vx:rnd(-v, v), vy:rnd(-v, v), a:1, col }); };

// ----- hry (každá zvlášť) -----
function lampiony(win) {
  let n = 0; const L = Array.from({length:6}, () => ({ x:rnd(30,290), y:rnd(80,400), v:rnd(.6,1.4) }));
  return { draw() { for (const l of L) { l.y -= l.v; if (l.y < -30) l.y = 390; shape('lantern', l.x + Math.sin(l.y / 30) * 8, l.y, 22, '#ff9d4d'); } text(`Lampiony: ${n}/10`); },
    down(p) { for (const l of L) if (near(p, l.x, l.y, 30)) { spark(l.x, l.y); l.y = 390; l.x = rnd(30,290); if (++n === 10) win(); } } };
}
function prskavka(win) {
  const P = Array.from({length:50}, (_, i) => { const [x, y] = heartPt(i / 50 * 6.283, 8); return { x:160 + x, y:180 + y }; }); let held;
  const go = p => { if (!held) return; spark(p.x, p.y, '#fff3b0', 5); for (const q of P) if (near(p, q.x, q.y, 18)) q.on = 1; if (P.every(q => q.on)) win(); };
  return { draw() { for (const q of P) circle(q.x, q.y, q.on ? 6 : 3, q.on ? '#ffb347' : '#ffffff55'); text('Obkresli srdce prskavkou'); },
    down(p) { held = 1; go(p); }, move:go, up() { held = 0; } };
}
function sklenice(win) {
  let x = 160, n = 0; const s = { x:160, y:0 };
  return { draw() { s.y += 2.6 + n * .15; if (near(s, x, 310, 36)) { n++; spark(x, 300); s.y = 400; if (n === 12) win(); }
      if (s.y > 370) { s.y = 40; s.x = rnd(30,290); } shape('star', s.x, s.y, 14, '#ffe27a');
      c.strokeStyle = '#bfe3ff'; c.lineWidth = 3; c.strokeRect(x - 28, 290, 56, 60); c.fillStyle = '#ffe27a66'; c.fillRect(x - 26, 348 - n * 4.5, 52, n * 4.5); text(`Chyť hvězdy: ${n}/12`); },
    down(p) { x = p.x; }, move(p) { x = p.x; } };
}
function olovo(win) {
  let k = 0, held;
  return { draw(t) { if (held && k < 1) { k += .005; spark(160 + rnd(-40,40), 280, '#ff7a2f', 1); if (k >= 1) win(); }
      c.fillStyle = '#cfd8e6'; c.shadowColor = '#ff8c3a'; c.shadowBlur = 30 * k; c.beginPath();
      for (let a = 0; a < 6.3; a += .1) { const [x, y] = heartPt(a, 6), r = 50 + Math.sin(a * 5 + t / 200) * 14; c.lineTo(160 + x * k + Math.sin(a) * r * (1 - k), 180 + y * k - Math.cos(a) * r * (1 - k)); }
      c.fill(); c.shadowBlur = 0; text(k < 1 ? 'Drž prst a roztav olovo' : 'Vyšlo ti srdce!'); },
    down() { held = 1; }, up() { held = 0; } };
}
function souhvezdi(win) {
  const P = Array.from({length:10}, (_, i) => { const [x, y] = heartPt(i / 10 * 6.283, 8); return [160 + x, 180 + y]; }); let n = 0;
  return { draw() { c.strokeStyle = '#ffd58a'; c.lineWidth = 2; c.beginPath(); P.slice(0, n).forEach(p => c.lineTo(...p)); if (n === 10) c.closePath(); c.stroke();
      P.forEach(([x, y], i) => { shape('star', x, y, 9, i < n ? '#ffd58a' : '#8fa8e0'); text(i + 1, x, y + 24); }); text('Spoj hvězdy po číslech'); },
    down(p) { if (n < 10 && near(p, ...P[n], 24)) { spark(...P[n]); if (++n === 10) win(); } } };
}
function zamek(win) {
  const R = [125, 90, 55], a = R.map(() => 1 + Math.random() * 7 | 0); let turns = 0, done;
  return { draw() { R.forEach((r, i) => { c.strokeStyle = ['#e9b86a','#ff9ec4','#9fd0ff'][i]; c.lineWidth = 22; c.beginPath(); c.arc(160, 190, r, 0, 7); c.stroke();
        const q = a[i] * Math.PI / 4; shape('heart', 160 + Math.sin(q) * r, 190 - Math.cos(q) * r, 13, '#fff'); });
      shape('star', 160, 46, 10, '#ffd58a'); text('Otoč všechna srdce nahoru'); },
    down(p) { const d = Math.hypot(p.x - 160, p.y - 190), i = R.findIndex(r => Math.abs(d - r) < 17); if (done || i < 0) return; a[i] = (a[i] + 1) % 8; turns++; if (a.every(v => !v)) { done = 1; win(); } } };
}
function pripitek(win) {
  let k = 0, n = 0, held, msg = 'Drž a nalij po rysku';
  return { draw() { if (held) k = Math.min(1, k + .008); c.fillStyle = '#f4d475'; const h = k * 180; c.fillRect(110, 280 - h, 100, h);
      for (let i = 0; i < 8 && k > .1; i++) circle(rnd(115,205), rnd(280 - h, 280), 2, '#fff8');
      c.strokeStyle = '#dff1ff'; c.lineWidth = 4; c.strokeRect(108, 90, 104, 192); c.fillStyle = '#ff7aa8'; c.fillRect(96, 135, 128, 3); text(msg); text(`${n}/3 skleniček`, 160, 330); },
    down() { if (n < 3) { held = 1; k = 0; } },
    up() { if (!held) return; held = 0; if (Math.abs(k - .8) < .07) { n++; spark(160, 135); msg = 'Přesně!'; if (n === 3) win(); } else msg = k < .8 ? 'Málo, zkus znovu' : 'Přeteklo! Znovu'; } };
}
function rakety(win) {
  let y = 360, x = 160, n = 0;
  return { draw() { if (n < 5) y -= 3.2 + n * .5; if (y < 0) { y = 370; x = rnd(50,270); }
      c.strokeStyle = '#ffd58a'; c.lineWidth = 3; c.beginPath(); c.arc(x, 120, 30, 0, 7); c.stroke(); spark(x, y + 12, '#ff9d4d', 1, 1); shape('star', x, y, 12, '#fff'); text(`Odpal v kruhu: ${n}/5`); },
    down() { if (n < 5 && Math.abs(y - 120) < 30) { spark(x, y, `hsl(${rnd(0,360)},100%,70%)`, 120, 5); y = 370; x = rnd(50,270); if (++n === 5) win(); } } };
}
function zvonky(win) {
  const P = [[90,130],[230,130],[90,270],[230,270]], col = ['#ff7aa8','#ffd58a','#8fd0ff','#9be38f'];
  const seq = Array.from({length:5}, () => Math.random() * 4 | 0); let i = 0, start = 0, lit = -1, until = 0, now = 0, ok = false, ac;
  const ring = k => { lit = k; until = now + 350; try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = [523,659,784,988][k]; g.gain.setValueAtTime(.2, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .5); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .5); } catch {} };
  let step = -1;
  return { draw(t) { now = t; if (start) { const s = Math.floor((t - start) / 600); if (s !== step && s < 5) ring(seq[step = s]); if (s >= 5) { start = 0; ok = true; } }
      P.forEach(([x, y], k) => shape('bell', x, y, t < until && lit === k ? 48 : 38, col[k])); shape('heart', 160, 200, 20, '#fff'); text(ok ? `Zopakuj: ${i}/5` : 'Klepni na srdce a poslouchej'); },
    down(p) { if (near(p, 160, 200, 30)) { start = now; step = -1; i = 0; ok = false; return; } const k = P.findIndex(q => near(p, ...q, 48)); if (!ok || k < 0) return; ring(k);
      if (seq[i] !== k) { ok = false; return; } if (++i === 5) { ok = false; win(); } } };
}
function pexeso(win) {
  const ic = ['heart','star','moon','bell','glass','clover'];
  const K = [...ic, ...ic].map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v], i) => ({ v, x:8 + i % 4 * 78, y:45 + (i / 4 | 0) * 103 }));
  let open = [], n = 0;
  return { draw() { for (const k of K) { const up = k.found || open.includes(k); c.fillStyle = up ? '#24345f' : '#7a1f3d'; c.fillRect(k.x, k.y, 70, 94); c.strokeStyle = '#e9b86a'; c.lineWidth = 2; c.strokeRect(k.x + 4, k.y + 4, 62, 86); shape(up ? k.v : 'star', k.x + 35, k.y + 47, up ? 22 : 7, up ? '#ffd58a' : '#e9b86a'); } text('Najdi dvojice'); },
    down(p) { const k = K.find(k => p.x > k.x && p.x < k.x + 70 && p.y > k.y && p.y < k.y + 94); if (!k || k.found || open.length > 1 || open.includes(k)) return; open.push(k); if (open.length < 2) return;
      const [a, b] = open; if (a.v === b.v) { a.found = b.found = 1; open = []; if (++n === 6) win(); } else setTimeout(() => open = [], 800); } };
}
function prani(win) {
  let k = 0, held, done;
  return { draw() { if (!done) k = held ? Math.min(1, k + .007) : Math.max(0, k - .01); if (k === 1 && !done) { done = 1; win(); }
      shape('lantern', 160, done ? Math.max(70, (this.y -= 1.5)) : 250, 40 + k * 20, `hsl(28,100%,${30 + k * 35}%)`); text('Mysli na přání pro nás'); text('a drž, dokud lampion nevzlétne', 160, 52); }, y:250,
    down() { held = 1; }, up() { held = 0; } };
}
function pulnoc(win) {
  let a = 2, n = 0;
  return { draw() { if (n < 3) a = (a + .035 + n * .012) % 6.283; circle(160, 195, 120, '#101a3c'); for (let i = 0; i < 12; i++) circle(160 + Math.sin(i * .5236) * 100, 195 - Math.cos(i * .5236) * 100, i ? 4 : 10, i ? '#8fa8e0' : '#ffd58a');
      c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(160, 195); c.lineTo(160 + Math.sin(a) * 85, 195 - Math.cos(a) * 85); c.stroke(); text(`Zastav o půlnoci: ${n}/3`); },
    down() { if (n < 3 && (a < .25 || a > 6.03)) { spark(160, 95, '#ffd58a', 60, 4); a = 2; if (++n === 3) win(); } } };
}
function finale(win) {
  let k = 0, held, done;
  return { draw(t) { if (!done) k = held ? Math.min(12, k + .025) : Math.max(0, k - .03);
      for (let i = 0; i < 12; i++) { const [x, y] = heartPt(i / 12 * 6.283, 8.5); const on = i < k; shape('star', 160 + x, 185 + y, on ? 13 : 7, on ? '#ffd58a' : '#6d7fb5'); }
      shape('heart', 160, 180, 30 + k * 4 + Math.sin(t / 150) * (held ? 5 : 2), '#ff5d8f');
      if (held && Math.random() < k / 100) spark(rnd(30,290), rnd(40,320), `hsl(${rnd(0,360)},100%,70%)`, 50, 4);
      text('Drž srdce a rozsviť všech 12 hvězd'); if (k >= 12 && !done) { done = 1; win(); } },
    down(p) { held = near(p, 160, 185, 90); }, up() { held = 0; } };
}
const POPIS = ['Otáčej karty a najdi všech šest dvojic.', 'Klepej na stoupající lampiony, dokud jich nechytíš deset.', 'Táhni prstem nebo myší po tečkách a rozžhav celé srdce.', 'Drž prst na obrázku, dokud se olovo neroztaví.',
  'Hýbej sklenicí a pochytej dvanáct padajících hvězd.', 'Klepnutím otáčíš kruhy. Dostaň všechna tři srdce nahoru ke hvězdě.', 'Drž a nalévej, pusť u růžové rysky. Naplň tři skleničky.', 'Klepni na srdce, poslechni melodii a zopakuj ji na zvoncích.',
  'Klepej na hvězdy od 1 do 10 a nakresli srdce.', 'Klepni ve chvíli, kdy je raketa v kruhu. Pětkrát.', 'Mysli na přání a drž, dokud lampion nevzlétne.', 'Poslední mise. Drž srdce, dokud se nerozsvítí všech dvanáct hvězd. Pak tě čeká něco jen pro tebe.'];
const MISE = [['Pexeso pod hvězdami', pexeso], ['Lampiony štěstí', lampiony], ['Srdce z prskavky', prskavka], ['Lití olova', olovo], ['Hvězdy do sklenice', sklenice], ['Zámek tří srdcí', zamek],
  ['Silvestrovský přípitek', pripitek], ['Půlnoční zvonky', zvonky], ['Souhvězdí lásky', souhvezdi], ['Ohňostroj pro nás', rakety], ['Lampion s přáním', prani], ['Poslední tajemství', finale]];

// ----- mapa a odemykání -----
let done = [], admin = false, raf = 0, waiting = [];
try { done = JSON.parse(localStorage.getItem('mise2')) || []; } catch {}
const ov = add(document.body, 'div', '', 'ov'), paper = add(ov, 'div', '', 'paper');
const header = t => { cancelAnimationFrame(raf); waiting = []; paper.innerHTML = ''; paper.className = 'paper'; add(paper, 'h2', t); };
let unfolded = false;
try { unfolded = !!localStorage.getItem('rozbaleno'); } catch {}
function crumple() {
  header('Někdo ti poslal mapu…'); paper.className = 'paper bare';
  const ball = add(paper, 'canvas', '', 'ball'), hint = add(paper, 'p', 'Klepni a rozbal ji');
  ball.width = 480; ball.height = 640;
  const x = ball.getContext('2d'), pts = Array.from({length:35}, (_, i) => [(i % 5) * 120 + (i % 5 % 4 ? rnd(-45,45) : 0), (i / 5 | 0) * 107 + rnd(-35,35), Math.random()]);
  const jag = Array.from({length:16}, () => rnd(0, 1));
  let step = 0;
  const draw = () => {
    const wr = 1 - step / 4;
    x.fillStyle = '#e8cf98'; x.fillRect(0, 0, 480, 640);
    for (let r = 0; r < 6; r++) for (let q = 0; q < 4; q++) { const i = r * 5 + q;
      for (const tri of [[i, i+1, i+5], [i+1, i+6, i+5]]) { const h = (pts[tri[0]][2] + pts[tri[1]][2] * 3) % 1; x.fillStyle = h > .5 ? `rgba(255,250,225,${(h - .5) * 1.7 * wr + .03})` : `rgba(90,55,20,${(.5 - h) * 1.4 * wr + .02})`;
        x.beginPath(); tri.forEach(k => x.lineTo(pts[k][0], pts[k][1])); x.fill(); } }
    x.strokeStyle = '#7a1f2e'; x.lineWidth = 5; x.setLineDash([14, 12]); x.globalAlpha = step / 4; x.beginPath(); x.moveTo(90, 80); x.bezierCurveTo(500, 200, -50, 400, 380, 570); x.stroke(); x.globalAlpha = 1; x.setLineDash([]);
    ball.style.clipPath = 'polygon(' + jag.map((j, i) => { const a = i / 16 * 6.283, cx = Math.max(-1, Math.min(1, Math.sin(a) * 1.45)), cy = Math.max(-1, Math.min(1, -Math.cos(a) * 1.45)), m = 1 - wr * (.15 + j * .35); return `${50 + cx * 50 * m}% ${50 + cy * 50 * m}%`; }).join() + ')';
    ball.style.transform = `scale(${.4 + step * .15}) rotate(${wr * (step % 2 ? -25 : 25)}deg)`;
  };
  draw();
  ball.onclick = () => {
    if (step >= 4) return;
    step++; draw(); burst(rnd(0, innerWidth), rnd(40, innerHeight / 2));
    hint.textContent = ['', 'Ještě kousek…', 'Vyrovnej ji…', 'Už skoro!', 'Tvoje mapa!'][step];
    if (step === 4) setTimeout(() => { unfolded = true; if (!admin) try { localStorage.setItem('rozbaleno', 1); } catch {} if (ball.isConnected) map(); }, 1400);
  };
}
function map() {
  if (!unfolded) return crumple();
  header('Mapa naší mise');
  const mapa = add(paper, 'div', '', 'mapa');
  const P = MISE.map((_, i) => [i % 2 ? 310 : 90, 95 + i * 132]);
  const at = (d, x, y, k = 1) => `<path transform="translate(${x} ${y * 1.45}) scale(${k})" ${d}/>`;
  const tree = 'd="M0-22L12 0H4L14 16H-14L-4 0H-12Z M-2 16h4v8h-4z" fill="#5d6b34"';
  const hill = 'd="M-40 20L-8-25L8-2L20-18L48 20Z" fill="#b98d55" stroke="#6b4417" stroke-width="2"';
  const wave = 'd="M0 0q10-8 20 0t20 0t20 0" fill="none" stroke="#3f7590" stroke-width="3"';
  mapa.innerHTML = `<svg viewBox="0 0 400 1640">
    <ellipse cx="330" cy="624" rx="80" ry="45" fill="#8fb8c4" opacity=".7"/><ellipse cx="60" cy="1146" rx="75" ry="55" fill="#8fb8c4" opacity=".7"/>
    ${[[300,415],[305,440],[30,775],[35,805]].map(p => at(wave, ...p)).join('')}
    ${[[330,80],[60,260],[345,640],[70,960]].map(p => at(hill, ...p)).join('')}
    ${[[40,150],[68,165],[360,250],[335,275],[45,530],[72,550],[355,850],[330,875],[370,885],[50,1080]].map(p => at(tree, ...p)).join('')}
    <path d="M${P[0]} ${P.slice(1).map(([x, y], i) => `C${P[i][0]} ${P[i][1] + 75} ${x} ${y - 75} ${x} ${y}`).join(' ')}" fill="none" stroke="#7a1f2e" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round"/>
    <g transform="translate(70 660)" fill="#7a1f2e" stroke="#7a1f2e"><circle r="34" fill="none" stroke-width="2"/><path d="M0-40L8-8L40 0L8 8L0 40L-8 8L-40 0L-8-8Z"/><text y="-46" text-anchor="middle" font-size="16" stroke="none">S</text></g>
  </svg>`;
  const icons = ['moon','lantern','heart','moon','star','heart','glass','bell','star','star','lantern','heart'];
  MISE.forEach(([name], i) => {
    const got = done.includes(i), [x, y] = P[i];
    const b = add(mapa, 'button', '', got ? 'pin got' : 'pin'); b.style.left = x / 4 + '%'; b.style.top = y / 16.4 + '%';
    const ic = add(b, 'canvas'); ic.width = ic.height = 64; c = ic.getContext('2d'); shape(icons[i], 32, 32, 19, '#ffe2a0');
    const tag = add(mapa, 'div', '', 'tag'); tag.style.left = i % 2 ? '10%' : '38%'; tag.style.top = y / 16.4 + '%';
    add(tag, 'b', `${i + 1}. ${name}`); add(tag, 'div', `${got ? '✓ splněno · ' : ''}${(START.getHours() + i) % 24}:00`); const when = add(tag, 'div');
    b.onclick = () => !got ? intro(i) : i === 11 ? envelope() : play(i);
    waiting.push({ i, b, when });
  });
  add(paper, 'button', 'Zavřít').onclick = close;
  add(paper, 'button', admin ? 'Vypnout admin' : 'Admin').onclick = () => { if (admin) location.reload(); else if (prompt('Heslo:') === HESLO) { admin = true; map(); } };
  update();
}
function update() {
  for (const { i, b, when } of waiting) {
    const s = Math.ceil((START.getTime() + i * 3600000 - Date.now()) / 1000), got = done.includes(i);
    b.disabled = !admin && !got && s > 0;
    when.textContent = got ? 'klepni pro vzpomínku' : b.disabled ? `🔒 ${Math.floor(s / 3600)} h ${Math.floor(s / 60) % 60} m ${s % 60} s` : 'klepni a hraj!';
  }
}
function intro(i) {
  header(MISE[i][0]); paper.className = 'paper noc'; add(paper, 'p', POPIS[i]); add(paper, 'p', 'Po splnění se ti odemkne fotka a psaníčko.');
  add(paper, 'button', 'Jdu na to').onclick = () => play(i);
  add(paper, 'button', 'Zpět na mapu').onclick = map;
}
function envelope() {
  header('Letí k tobě dopis…');
  const env = add(paper, 'div', '', 'env'); add(env, 'i'); add(env, 'span', '♥', 'seal'); const hint = add(paper, 'p', 'Klepni na pečeť a otevři ho');
  env.onclick = () => {
    env.onclick = null; env.classList.add('otv'); hint.textContent = '';
    setTimeout(() => {
      env.remove(); DOPIS.forEach(([nadpis, txt, fotky], n) => {
        const part = add(paper, 'div', '', 'dopis'); part.style.animationDelay = n * .7 + 's';
        add(part, 'h3', nadpis); add(part, 'p', txt); const k = add(part, 'div', '', 'kolaz');
        for (const num of fotky) { const im = add(k, 'img'); im.onerror = () => im.remove(); im.src = `fotky/${num}.jpg`; }
      });
      add(paper, 'button', 'Zpět na mapu').onclick = map;
      for (let n = 0; n < 8; n++) setTimeout(() => burst(rnd(0, innerWidth), rnd(40, innerHeight / 2)), n * 450);
    }, 2200);
  };
}
function play(i) {
  const [name, make] = MISE[i];
  header(name); paper.className = 'paper noc'; parts = [];
  const box = add(paper, 'div', '', 'play'), got = done.includes(i);
  const cv = got ? null : add(box, 'canvas', '', 'game');
  const pol = add(box, 'div', '', 'pol'), win = add(pol, 'div', '', 'win'), cover = add(win, 'div', '', 'cover'); add(cover, 'div', '', 'lock');
  const cap = add(pol, 'p', 'tajná fotka'), letter = add(paper, 'p', '', 'letter');
  add(paper, 'button', 'Zpět na mapu').onclick = map;
  const reveal = () => {
    const img = document.createElement('img'); img.onerror = () => { img.remove(); win.append(`sem patří fotky/${i + 1}.jpg`); }; img.src = `fotky/${i + 1}.jpg`; win.prepend(img);
    pol.className = 'pol opened'; cap.textContent = 'Odemčeno!';
    let n = 0; const s = PSANICKA_MISI[i];
    const type = () => { letter.textContent = s.slice(0, ++n); if (n < s.length) setTimeout(type, 55); }; setTimeout(type, 1800);
  };
  if (got) return reveal();
  cv.width = 320; cv.height = 360; const ctx = cv.getContext('2d'); c = ctx;
  let won = false;
  const g = make(() => {
    if (won) return; won = true; done.push(i);
    if (!admin) try { localStorage.setItem('mise2', JSON.stringify(done)); } catch {}
    spark(160, 180, '#ffd58a', 150, 6);
    setTimeout(() => { reveal(); burst(innerWidth / 2, innerHeight / 3); pol.scrollIntoView({ behavior:'smooth', block:'center' }); if (i === 11) setTimeout(() => { if (pol.isConnected && ov.classList.contains('on')) envelope(); }, 7000); }, 700);
  });
  const pos = e => { const r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * 320 / r.width, y:(e.clientY - r.top) * 360 / r.height }; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); g.down?.(pos(e)); };
  cv.onpointermove = e => g.move?.(pos(e));
  cv.onpointerup = cv.onpointercancel = () => g.up?.();
  cv.oncontextmenu = e => e.preventDefault();
  const loop = t => {
    scene(t);
    if (Math.random() < .03) spark(rnd(30, 290), rnd(50, 170), `hsl(${rnd(0, 360)},100%,70%)`, 45, 2.5);
    g.draw(t);
    parts = parts.filter(p => (p.a -= .02) > 0);
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (const p of parts) { p.x += p.vx; p.y += p.vy += .05; c.globalAlpha = p.a; c.strokeStyle = p.col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); c.stroke(); circle(p.x, p.y, 1.8, '#fff'); }
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1; raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}
const close = () => { cancelAnimationFrame(raf); ov.classList.remove('on'); };
const open = () => { map(); ov.classList.add('on'); };
const btn = add(document.body, 'button', 'Mapa (M)'); btn.id = 'mapBtn'; btn.onclick = open;
document.getElementById('start').addEventListener('click', () => {
  ov.classList.add('on'); header('Jak naše mise funguje');
  add(paper, 'p', 'Od 12:00 do 23:00 se každou hodinu otevře jedna nová mise, celkem dvanáct.');
  add(paper, 'p', 'Za každou splněnou misi dostaneš naši fotku a psaníčko. Na konci čeká překvapení.');
  add(paper, 'p', 'Mapu otevřeš kdykoli klávesou M nebo tlačítkem vpravo dole.');
  add(paper, 'button', 'Ukaž mapu').onclick = map;
});
addEventListener('keydown', e => { if (e.code === 'KeyM') ov.classList.contains('on') ? close() : open(); if (e.code === 'Escape') close(); });
setInterval(update, 1000);
// ohňostroj za mapou a misemi
setInterval(() => { if (ov.classList.contains('on') && !document.hidden) burst(rnd(0, innerWidth), rnd(30, innerHeight * .55)); }, 900);
})();
