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
const lem = el('defs', {});
lem.innerHTML = `<linearGradient id="zlato" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c2"/><stop offset=".3" stop-color="#c8922f"/><stop offset=".55" stop-color="#ffe7a3"/><stop offset=".8" stop-color="#8a5a14"/><stop offset="1" stop-color="#f3cd73"/></linearGradient>
<radialGradient id="email" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#2a3f7a"/><stop offset=".65" stop-color="#101a40"/><stop offset="1" stop-color="#050920"/></radialGradient>`;
el('circle', { r:108, fill:'url(#zlato)' });
el('circle', { r:99, fill:'#3a2508' });
el('circle', { r:96, fill:'url(#email)', stroke:'url(#zlato)', 'stroke-width':2 });
for (let i = 0; i < 60; i++) el('line', { y1:-92, y2:i % 5 ? -88 : -83, stroke:'#e9c478', 'stroke-width':i % 5 ? .8 : 2.4, transform:`rotate(${i*6})` });
['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n, i) => {
  const a = i * Math.PI / 6;
  el('text', { x:Math.sin(a)*70, y:-Math.cos(a)*70, fill:'url(#zlato)', 'font-family':'Cinzel, serif', 'font-size':14, 'font-weight':700, 'text-anchor':'middle', 'dominant-baseline':'central' }).textContent = n;
});
el('circle', { r:40, fill:'none', stroke:'#e9c47855', 'stroke-width':1, 'stroke-dasharray':'2 4' });
el('path', { d:'M0 34C-16 24-18 14-10 12C-5 11-1 14 0 18C1 14 5 11 10 12C18 14 16 24 0 34Z', fill:'#c93f66', stroke:'url(#zlato)' });
const dots = [];
for (let i = 0; i < 12; i++) {
  const a = i * Math.PI / 6;
  dots.push(el('circle', { cx:Math.sin(a)*54, cy:-Math.cos(a)*54, r:3.6, stroke:'#e9c478', 'stroke-width':1 }));
}
const hHand = el('path', { d:'M-3 12L-4-30C-11-36-8-46 0-44C8-46 11-36 4-30L3 12Z M0-44L-3-52L0-60L3-52Z', fill:'url(#zlato)', stroke:'#3a2508' });
const mHand = el('path', { d:'M-2.5 16L-1.5-70L0-82L1.5-70L2.5 16Z', fill:'#fff3d6', stroke:'#8a5a14' });
const sHand = el('line', { y1:20, y2:-86, stroke:'#ff6f91', 'stroke-width':1.3 });
el('circle', { r:7, fill:'url(#zlato)', stroke:'#3a2508' });
el('path', { d:'M-80-45A92 92 0 0 1 45-80C0-62-48-48-80-45Z', fill:'#ffffff14' });
document.getElementById('clock').setAttribute('viewBox', '-112 -112 224 224');

function tick() {
  const now = new Date();
  hHand.setAttribute('transform', `rotate(${(now.getHours()%12)*30 + now.getMinutes()/2})`);
  mHand.setAttribute('transform', `rotate(${now.getMinutes()*6})`);

  sHand.setAttribute('transform', `rotate(${now.getSeconds()*6})`);

  // kolik hodin už se otevřelo (0 až 12)
  const open = now < START ? 0 : Math.min(12, Math.floor((now - START) / 3600000) + 1);
  dots.forEach((d, i) => d.setAttribute('fill', i < open ? '#ffd58a' : '#ffffff33'));

  const left = Math.max(0, Math.floor((END - now) / 1000));
  document.getElementById('label').textContent = left ? TEXTY.odpocet : TEXTY.novyRok;
  const parts = [[Math.floor(left/86400),'den','dny','dní'], [Math.floor(left/3600)%24,'hodina','hodiny','hodin'],
                 [Math.floor(left/60)%60,'minuta','minuty','minut'], [left%60,'vteřina','vteřiny','vteřin']];
  const box = document.getElementById('time');
  if (!box.children.length) box.innerHTML = '<div><b></b><span></span></div>'.repeat(4);
  parts.forEach(([n, jedna, dve, pet], i) => {
    const [b, span] = box.children[i].children, v = String(n).padStart(2,'0');
    if (b.textContent !== v) { b.textContent = v; b.animate?.([{ transform:'translateY(-45%) rotateX(80deg)', opacity:0 }, { transform:'none', opacity:1 }], { duration:450, easing:'ease-out' }); }
    span.textContent = n === 1 ? jedna : n > 1 && n < 5 ? dve : pet;
  });
}
document.head.insertAdjacentHTML('beforeend', `<style>
body main #clock{width:min(190px,46vw,23vh);height:auto;filter:drop-shadow(0 10px 18px #000b) drop-shadow(0 0 22px #f5b45a66)}
body main #label{font:italic 600 1.15rem 'Cormorant Garamond',serif;color:#ffe2ad;letter-spacing:.05em}
body main #label:before{content:'✦  '}body main #label:after{content:'  ✦'}
body main #time{gap:8px;margin-top:6px;perspective:400px}
body main #time div{position:relative;width:clamp(64px,19vw,84px);padding:9px 0 6px;border:2px solid transparent;border-radius:14px;background:linear-gradient(#1f2f63,#0d1538 49%,#080e28 51%,#121c45) padding-box,linear-gradient(135deg,#fff2c2,#b47f24,#ffe7a3,#7a4e10) border-box;box-shadow:0 10px 20px #000a,0 0 16px #f5b45a44}
body main #time div:after{content:'';position:absolute;left:0;right:0;top:40%;height:1px;background:#0009;box-shadow:0 1px #ffffff22}
body main #time b{display:block;font:700 clamp(1.5rem,min(7vw,4.5vh),2.3rem) 'Cinzel',serif;color:#ffe9b0;background:none;text-shadow:0 2px 3px #000,0 0 12px #f5b45a88}
body main #time span{font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:#d9b87a}
</style>`);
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
  "Jako v pexesu: ze všech lidí jsem našla právě tebe. Ty a já jsme ta správná dvojice.",
  "Posílám k nebi lampion štěstí. To moje největší jsi ale ty.",
  "Zapaluješ ve mně světlo, i když je venku tma.",
  "Olovo prozradilo srdce. Moje si chytil už dávno.",
  "Kdybych mohla chytat hvězdy, všechny ti je nasbírám. A přání bych měla jen jedno: další dny s tebou.",
  "Klíč od mého srdce máš jenom ty. A vracet ho nemusíš.",
  "Na nás! Ať nám to spolu pořád bublá.",
  "Jako ta melodie mi zníš v hlavě pořád dokola. A vůbec mi to nevadí.",
  "I hvězdy vědí, že k sobě patříme.",
  "S tebou mám ohňostroj i v obyčejný den.",
  "Ať už sis přál cokoli, chci ti to pomáhat plnit.",
  "Poslední pusa roku i první toho dalšího je tvoje."
];

// VELKÝ DOPIS: nadpis, text a fotky (čísla ze složky fotky)
const DOPIS = [
  ["Můj miláčkuuu ❤️", `Ani nevím, kde začít, protože bych ti toho chtěla říct tolik, ale někdy mám pocit, že ani všechna slova nestačí na to, abych ti popsala, jak moc pro mě znamenáš.`, [1, 2]],
  ["25. 8. 2026", `Když si vzpomenu na 25. 8. 2026, kdy jsem ti poprvé napsala, vůbec by mě nenapadlo, že zrovna ty se staneš tak důležitou součástí mého života. Jsem strašně ráda, že jsem ti tehdy napsala. Pamatuju si naše první setkání, jak jsem se hrozně styděla, ale ty ses mě snažil zapojit mezi ostatní. A taky jak jsem ti na konci podala ruku jako poděkování, když mi jel autobus. Hahah, kdybych tehdy věděla, co všechno nás čeká!`, [3, 4]],
  ["Růže, park a 19:19", `Potom jsi odjel do Chorvatska a začalo to mezi námi být takové jiné. Psali jsme si, volali a zjistili, že se jeden druhému líbíme. A pak jsi na mě čekal před školou s růží v ruce. To bylo tak krásné! Naše první objetí, držení za ruce v parku a moje Hot Wheels autíčko s pusinkami a vzkazem. A samozřejmě 16. 9. naše první pusa! Nikdy nezapomenu na naše přání v 19:19, abychom si dali pusu. Hahahaha, a ani na to, jak jsi ze začátku neuměl líbat. Ale i tak to pro mě bylo nejkrásnější, protože jsi to byl ty. A 30. 9. ses mě zeptal, jestli nechci být tvoje holka. Jsem moc ráda, že jsme spolu.`, [5, 6]],
  ["Co na tobě miluju", `Miluju na tobě tolik věcí. Jak se o mě staráš, pomáháš mi s botami, navlékáš mi bundu nebo mikinu, hladíš mě, dáváš mi pusinky a říkáš mi hezké věci. Miluju tvoje kytičky a dobrůtky, hlavně když mám svoje dny a chceš mi udělat radost. Miluju naše sleepcally, kino, sushi, procházky a všechny naše společné chvíle. A taky jak ti to vždycky hrozně sluší, můj fešáku. Hahah.`, [7, 8]],
  ["Naše Vánoce", `Nikdy nezapomenu ani na Vánoce, jak jsem se bála, jestli se ti budou líbit dárečky, které jsem pro tebe připravila, a jak jsem tě pozorovala při rozbalování. Moc jsem si užívala i vyrábění tvého adventního kalendáře. A naše hra ke dvěma měsícům? Ta je tak boží, jako vše ostatní od tebe, jako ty! Protože pro mě znamenala opravdu hodně. ❤️

Chci, abys věděl, že si všímám každé maličkosti, kterou pro mě děláš, a nikdy to neberu jako samozřejmost. Možná ti to neříkám pokaždé, ale opravdu si toho vážím. A doufám, že i ty víš, že tu pro tebe chci být, dělat ti radost, podporovat tě a starat se o tebe stejně, jako se ty staráš o mě.`, [9, 10]],
  ["Co nás čeká", `Moc se těším na všechno, co nás ještě čeká. Na další rande, výlety, kina, naše blbosti, smích, pusinky, objetí a všechny vzpomínky, které teprve vytvoříme. Chci s tebou zažít ještě tolik věcí a doufám, že se jednou budeme společně dívat na naše staré fotky a vzpomínat na všechno, co jsme spolu prožili. Vím, že ne každý den bude dokonalý, ale přeju si, abychom všechno zvládali spolu a nikdy nezapomněli, jak moc pro sebe znamenáme.

Děkuju ti za to, že jsi právě takový, jaký jsi. Za všechny úsměvy, objetí, pusinky, kytičky, krásná slova a hlavně za to, že mi dáváš tolik důvodů být šťastná. Jsem opravdu vděčná, že jsem ti tehdy napsala, protože kdybych mohla vrátit čas, udělala bych to úplně stejně.

Miluju tě strašně moc, můj miláčku, lásko, broučku a hlavně moje všechno. Jsi pro mě hrozně důležitý a jsem šťastná, že můžu být právě tvoje holka. ❤️

Tvoje Jituš ❤️`, [11, 12]]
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
css.textContent += `
.ov{background:radial-gradient(circle at 50% 10%,#2b1d50d9,#05040ef2 75%)}
.paper>*:not(.env):not(.mapa){animation:rise .55s ease-out backwards}@keyframes rise{from{opacity:0;transform:translateY(14px)}}
.progress{position:relative;font-weight:600;padding-bottom:14px;margin:0 auto 12px;max-width:320px}.progress:after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;border-radius:8px;border:1px solid #7a5223;background:linear-gradient(90deg,#8a1f36 var(--p),#0002 var(--p))}
.mapa{aspect-ratio:400/1640;max-width:520px;margin:auto;background:#e8d09c;border:0;border-radius:6px;box-shadow:0 14px 34px #3a1f08aa;animation:rise .8s}
.mapa:after{content:none}
.mapa>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.mapa .pin,.mapa .pin.got{width:25%;border:0;background:none;box-shadow:none;border-radius:20%;animation:none;z-index:2;filter:drop-shadow(0 4px 3px #3a1f0877);transition:transform .25s}
.mapa .pin:enabled:hover{transform:translate(-50%,-56%) scale(1.1)}
.mapa .pin:enabled:not(.got){animation:glow 1.8s ease-in-out infinite}
@keyframes glow{50%{filter:drop-shadow(0 0 12px #ffcc33) drop-shadow(0 0 4px #fff)}}
.mapa .pin:disabled{filter:sepia(.7) brightness(.85)}.mapa .pin:disabled:after{content:"🔒";position:absolute;right:4%;bottom:6%;font-size:.9rem}
.tag{z-index:3;width:50%;transform:translateY(-50%);border-radius:4px;background:linear-gradient(#fff8e4,#f1dba8);border:1px solid #7a5223;outline:1px solid #7a522377;outline-offset:-4px;padding:8px 6px}
.tag small{font-weight:700}.tag.got{background:linear-gradient(#fff3c4,#e8c56a)}
.nav{display:flex;flex-wrap:wrap;justify-content:center;margin-bottom:10px}`;
document.head.append(css);

const add = (p, tag, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; p.append(e); return e; };
const pismo = add(document.head, 'link'); pismo.rel = 'stylesheet'; pismo.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap';
add(document.head, 'style', `
.ball:focus-visible,.obalka:focus-visible{outline:3px dashed #ffe2ad}
.obalka{position:fixed;left:0;top:0;z-index:40;width:min(320px,78vw);aspect-ratio:8/5;cursor:pointer;touch-action:none;perspective:900px;transform:translate(-200vw,0);font-family:Caveat,cursive;color:#2b2340}
.obalka.chycena{transition:transform 1.4s ease-in-out}
.predek,.zada{position:absolute;inset:0;border-radius:5px;background:linear-gradient(135deg,#f6ead0,#dcc290);box-shadow:0 16px 34px #000a;backface-visibility:hidden;transition:transform 1.2s}
.zada{transform:rotateY(180deg)}.otocena .predek{transform:rotateY(-180deg)}.otocena .zada{transform:none}
.adresa{position:absolute;left:22%;top:48%;white-space:pre;font-size:1.5rem;line-height:1.1;text-align:left}
.odesilatel{position:absolute;left:12px;top:10px;white-space:pre;font-size:1.05rem;line-height:1;text-align:left}
.znamka{position:absolute;right:14px;top:12px;width:52px;height:62px;display:grid;place-items:center;font-size:1.7rem;background:#a93648;border:4px dotted #fff8e8}
.razitko{position:absolute;right:46px;top:30px;width:66px;height:66px;border:2px solid #3a3550aa;border-radius:50%;display:grid;place-content:center;white-space:pre;font-size:.95rem;line-height:1;transform:rotate(-16deg)}
.klopa{position:absolute;inset:0 0 35% 0;background:linear-gradient(#cfae73,#e3cb9b);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform 1.3s .6s}
.pecet{position:absolute;left:calc(50% - 29px);top:calc(65% - 34px);width:58px;height:58px;border-radius:46% 54% 50% 50%;display:grid;place-items:center;font:700 2rem Caveat,cursive;color:#f5c9c9;background:radial-gradient(circle at 35% 30%,#c23a4b,#640a1a);box-shadow:0 3px 7px #0008;transition:.7s}
.otevrena .pecet{transform:scale(1.8) rotate(50deg);opacity:0}.otevrena .klopa{transform:rotateX(180deg)}
.list{width:min(620px,100%);margin:0 auto 14px;padding:34px clamp(20px,6vw,54px);text-align:left;font-family:Caveat,cursive;color:#1f2250;border-radius:2px;
 background:linear-gradient(transparent 32.6%,#7a5a2a22 33%,#fff9 33.3%,transparent 34% 65.8%,#7a5a2a22 66.2%,#fff9 66.5%,transparent 67%),radial-gradient(ellipse,#fffcf2 60%,#f0e2c0);
 box-shadow:0 2px 3px #0005,0 24px 50px #000b,inset 0 0 40px #a8854433}
.paper>.list:not(.env):not(.mapa){animation:rozloz 2.4s ease-out backwards;transform-origin:top}
@keyframes rozloz{from{opacity:0;transform:perspective(1200px) rotateX(-80deg) scaleY(.3)}}
.list .datum{text-align:right;font-size:1.3rem}
.list h3{font:700 1.8rem Caveat,cursive;margin:22px 0 4px;color:#7a1f36}
.list p{font:500 1.45rem/1.45 Caveat,cursive;max-width:none;margin:0;white-space:pre-line;text-shadow:none;color:#1f2250}
.paper.bare .list p{color:#1f2250;text-shadow:none}
.podpis{white-space:pre-line;text-align:right;font-size:2.2rem;margin-top:14px;transform:rotate(-3deg)}
.foto{display:flex;justify-content:center;gap:18px;margin:16px 0}
.foto img{width:40%;aspect-ratio:4/5;object-fit:cover;border:7px solid #fff;border-bottom-width:24px;box-shadow:0 6px 14px #0005;transform:rotate(-4deg)}
.foto img+img{transform:rotate(3deg)}
`);
const rnd = (a, b) => a + Math.random() * (b - a);
const near = (p, x, y, r) => Math.hypot(p.x - x, p.y - y) < r;
let c, parts = [];

add(document.head, 'style', `
.paper.lux{padding:18px 10px;color:#f6e6b4;border:2px solid #d9b45a;outline:1px solid #f7e3a1;outline-offset:-7px;background:radial-gradient(circle at 50% 0,#2b2160,#0b0f2c 60%,#060818);box-shadow:0 0 50px #d9b45a55,0 30px 70px #000}
.paper.lux h2{color:#f7e3a1;font-size:3rem;text-shadow:0 0 18px #d9a43c99}
.lux .progress:after{border-color:#d9b45a;background:linear-gradient(90deg,#f7e3a1 var(--p),#ffffff18 var(--p))}
.lux .mapa{box-shadow:0 0 0 1px #d9b45a,0 18px 40px #000c;background:#0b1438}
.lux .mapa .pin,.lux .mapa .pin.got{width:24%;border-radius:50%;border:3px solid #e3bd62;background:radial-gradient(circle at 40% 30%,#fffaf0,#e7cf98);box-shadow:0 0 0 3px #17143f,0 0 0 5px #d9b45a,0 8px 18px #000c}
.lux .mapa .pin.got{background:radial-gradient(circle at 40% 30%,#fff6c8,#e2ac3e);box-shadow:0 0 0 3px #7a1736,0 0 0 5px #f7e3a1,0 0 26px #ffd468}
.lux .tag,.lux .tag.got{color:#f8ecc8;background:linear-gradient(150deg,#2c2463f2,#10143af2);border:1px solid #d9b45a;outline:1px solid #d9b45a55;border-radius:12px;box-shadow:0 8px 18px #000a}
.lux .tag.got{background:linear-gradient(150deg,#6b1c43f2,#321038f2)}
.lux .tag b{color:#f7e3a1}
.list{border:1px solid #c9a24e;outline:2px solid #c9a24e66;outline-offset:-10px}
.list section{scroll-margin-top:12px}
.list h3{text-align:center;font-size:2.1rem}
.ozdoba{text-align:center;color:#b8862f;font-size:1.8rem;margin-top:20px}
.veta{animation:inkoust 1.3s ease-out backwards}
@keyframes inkoust{from{opacity:0;filter:blur(5px)}}
.list .foto img{animation:polozit .9s cubic-bezier(.2,.9,.3,1.3) backwards}
@keyframes polozit{from{opacity:0;transform:translateY(-35px) rotate(12deg) scale(1.25)}}
.peceticka{width:64px;height:64px;margin:18px auto 0;border-radius:50%;display:grid;place-items:center;font-size:2.2rem;color:#f5c9c9;background:radial-gradient(circle at 35% 30%,#c23a4b,#640a1a);box-shadow:0 4px 9px #0007}
`);
add(document.head, 'style', `
canvas.game{border-radius:22px;border:3px solid #f3d58e;outline:1px solid #d9b45a;outline-offset:5px}
.obalka.chycena.pryc{transition:opacity 1.1s,scale 1.1s;opacity:0;scale:1.5}
.veta{animation:inkoust 1.6s ease both}
.list section{cursor:default}
.platky{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:5}
.platky i{position:absolute;top:-30px;width:16px;height:20px;border-radius:80% 0 80% 50%;background:linear-gradient(135deg,#f2849b,#9b1c3c);animation:pad linear infinite}
@keyframes pad{to{transform:translate(70px,110vh) rotate(540deg) rotateY(360deg)}}
.srdce{position:relative;aspect-ratio:1;margin:24px 0 0}
.srdce img{position:absolute;width:19%;aspect-ratio:1;object-fit:cover;translate:-50% -50%;border:3px solid #fff;box-shadow:0 4px 10px #0006;animation:polozit 1s both}
.srdce div{position:absolute;inset:40% 0 auto;text-align:center;font:700 2.2rem Caveat,cursive;color:#8a1f36}
`);
// ----- kreslení -----
const circle = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const text = (s, x = 160, y = 28) => {
  c.save(); c.font = '600 14px Cinzel, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const w = c.measureText(s).width + 22; c.fillStyle = '#0b0f2ccc'; c.strokeStyle = '#d9b45a'; c.lineWidth = 1;
  c.beginPath(); c.roundRect(x - w / 2, y - 14, w, 26, 13); c.fill(); c.stroke(); c.fillStyle = '#ffe9b0'; c.fillText(s, x, y); c.restore();
};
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
  c.fillStyle = g; c.shadowBlur = s / 3; c.fill();
  c.shadowBlur = 0; c.lineWidth = 1; c.strokeStyle = '#ffffff88'; c.stroke();
  if (type === 'lantern') { c.fillStyle = '#fff3b0'; c.shadowColor = '#ffd04d'; c.shadowBlur = 20; c.beginPath(); c.ellipse(0, s * .45, s * .18, s * .32, 0, 0, 7); c.fill(); }
  c.restore();
}
// pozadí her: vlastní noční krajina s polární září (každá mise má jinou barvu)
let tema = 0;
const luna = new Image(); luna.src = 'mesic.png';
// pozadí her = scéna z úvodní stránky bez mola a postav, pro každou misi jiná
const vrstvy = {}, HZ = 265;
const nebeHer = document.createElement('canvas'); nebeHer.width = 640; nebeHer.height = 720;
const BARVY = [[228,330],[262,20],[205,265],[245,350],[215,185],[285,335],[232,30],[195,250],[255,300],[220,355],[270,25],[238,42]];
const STAVBY = ['vez','zamek','mlyn','kostel','majak','most','zamek','kostel','vez','majak','mlyn','zamek'];
function krajina(n) {
  if (vrstvy[n]) return vrstvy[n];
  const k = document.createElement('canvas'); k.width = 640; k.height = 720;
  const x = k.getContext('2d'); x.scale(2, 2);
  const [h, h2] = BARVY[n];
  const zare = (a, b, r, col) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, col); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2); };
  const tvar = (body, col) => { x.fillStyle = col; x.beginPath(); body.forEach(p => x.lineTo(...p)); x.fill(); };
  const okno = (a, b, w = 2, v = 3) => { x.fillStyle = `hsl(${rnd(30, 48)} 100% ${rnd(58, 80)}%)`; x.fillRect(a, b, w, v); };
  const obl = x.createLinearGradient(0, 0, 0, HZ);
  obl.addColorStop(0, '#030617'); obl.addColorStop(.6, `hsl(${h} 55% 20%)`); obl.addColorStop(1, `hsl(${h2} 45% 40%)`);
  x.fillStyle = obl; x.fillRect(0, 0, 320, HZ);
  for (let i = 0; i < 70; i++) { const a = rnd(-20, 340); zare(a, (n % 2 ? 60 + a * .3 : 180 - a * .4) + rnd(-25, 25), rnd(10, 40), `hsla(${h + rnd(-30, 50)},80%,72%,.06)`); }
  for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(255,240,225,${rnd(.2, .9)})`; const r = Math.random() ** 4 * 1.4 + .25; x.fillRect(rnd(0, 320), rnd(0, 200), r, r); }
  const mx = [262, 58, 250, 70][n % 4], mr = 15 + (n % 3) * 5;
  zare(mx, 62, mr * 5, 'rgba(255,230,185,.3)');
  if (luna.width) x.drawImage(luna, mx - mr, 62 - mr, mr * 2, mr * 2); else { x.fillStyle = '#fbeed2'; x.beginPath(); x.arc(mx, 62, mr, 0, 7); x.fill(); }
  for (let i = 0; i < 14; i++) zare(rnd(0, 320), rnd(95, 160), rnd(18, 45), `hsla(${h2},40%,70%,.08)`);   // obláčky
  for (const [zak, v, col, faze] of [[232, 34, `hsl(${h} 36% 23%)`, n], [247, 24, `hsl(${h} 44% 15%)`, n * 2.3]]) {   // hory
    const body = [[0, HZ]]; for (let a = 0; a <= 320; a += 8) body.push([a, zak - v * Math.abs(Math.sin(a / 57 + faze)) - Math.sin(a / 19 + faze) * 5 - rnd(0, 3)]);
    body.push([320, HZ]); tvar(body, col); zare(160, zak + 14, 170, 'rgba(160,185,240,.13)');
  }
  for (let a = 0; a < 324; a += 4) { const v = rnd(7, 19); tvar([[a - 4, HZ - 8], [a, HZ - 8 - v], [a + 4, HZ - 8]], '#0c1634'); }
  for (let a = -4; a < 320; ) {   // paneláky s okny
    const w = rnd(12, 24), v = rnd(10, 34);
    x.fillStyle = '#080f24'; x.fillRect(a, HZ - v, w, v); x.fillStyle = '#9ab4e62e'; x.fillRect(a, HZ - v, w, 1); x.fillRect(a + 3, HZ - v - 3, 4, 3);
    for (let i = 3; i < w - 3; i += 5) for (let j = 4; j < v - 3; j += 6) if (Math.random() < .38) okno(a + i, HZ - v + j);
    a += w + rnd(1, 6);
  }
  // hlavní stavba, u každé mise na jiném místě
  const a = [66, 232, 160, 96, 254][n % 5], t = STAVBY[n], C = '#060b1d';
  const vez = (vx, w, v, st) => { x.fillStyle = C; x.fillRect(vx - w / 2, HZ - v, w, v); tvar([[vx - w / 2 - 2, HZ - v], [vx, HZ - v - st], [vx + w / 2 + 2, HZ - v]], '#1a1c46'); for (let y = 8; y < v - 6; y += 13) okno(vx - 1.5, HZ - v + y, 3, 5); };
  zare(a, HZ - 30, 60, 'rgba(255,190,110,.22)');
  if (t === 'vez') vez(a, 18, 84, 34);
  if (t === 'zamek') { x.fillStyle = C; x.fillRect(a - 34, HZ - 40, 68, 40); vez(a - 34, 13, 56, 22); vez(a + 34, 13, 56, 22); vez(a, 18, 72, 28); for (let i = -24; i <= 24; i += 8) okno(a + i, HZ - 24, 3, 6); }
  if (t === 'kostel') { x.fillStyle = C; x.fillRect(a, HZ - 30, 36, 30); tvar([[a - 2, HZ - 30], [a + 18, HZ - 46], [a + 38, HZ - 30]], '#1a1c46'); vez(a - 6, 15, 62, 36); for (let i = 7; i < 32; i += 9) okno(a + i, HZ - 20, 4, 9); }
  if (t === 'mlyn') { vez(a, 22, 52, 18); x.save(); x.translate(a, HZ - 54); x.rotate(.4 + n); for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.fillStyle = '#10163a'; x.fillRect(2, -2, 34, 4); x.fillRect(12, 2, 22, 8); } x.restore(); }
  if (t === 'majak') { tvar([[a - 12, HZ], [a - 6, HZ - 76], [a + 6, HZ - 76], [a + 12, HZ]], C); for (let y = 18; y < 70; y += 18) { x.fillStyle = '#7a2440'; x.fillRect(a - 9, HZ - y, 18, 6); } zare(a, HZ - 82, 40, 'rgba(255,235,170,.7)'); tvar([[a - 6, HZ - 76], [a - 4, HZ - 88], [a + 4, HZ - 88], [a + 6, HZ - 76]], '#ffe9a0'); tvar([[a, HZ - 82], [a + 150, HZ - 118], [a + 150, HZ - 70]], 'rgba(255,240,190,.09)'); }
  if (t === 'most') { x.strokeStyle = C; x.lineWidth = 6; x.beginPath(); x.moveTo(0, HZ - 14); x.lineTo(320, HZ - 14); x.stroke(); x.lineWidth = 4; for (let m = 0; m < 320; m += 40) { x.beginPath(); x.arc(m + 20, HZ + 3, 18, Math.PI, 0); x.stroke(); okno(m, HZ - 26, 3, 4); zare(m + 1, HZ - 24, 10, 'rgba(255,210,120,.6)'); } }
  return vrstvy[n] = k;
}
function scene(t) {
  const zaklad = krajina(tema), n = nebeHer.getContext('2d');
  n.setTransform(2, 0, 0, 2, 0, 0); n.globalCompositeOperation = 'source-over'; n.drawImage(zaklad, 0, 0, 320, 360);
  n.globalCompositeOperation = 'lighter'; n.lineCap = 'round';
  for (let k = 0; k < 3; k++) {   // ohňostroje
    const cas = t / 2600 + k / 3, faze = cas % 1, id = Math.floor(cas) * 7 + k * 13 + tema;
    const fx0 = 40 + (id * 97) % 240, fy = 55 + (id * 53) % 90, hue = [42, 340, 200, 280, 150][id % 5];
    if (faze < .25) { const y = HZ - (HZ - fy) * faze * 4; n.strokeStyle = '#ffd9a0'; n.lineWidth = 1.5; n.beginPath(); n.moveTo(fx0, y); n.lineTo(fx0, y + 18); n.stroke(); continue; }
    const u = (faze - .25) / .75, R = 52 * (1 - (1 - u) ** 3);
    for (let i = 0; i < 56; i++) {
      const a = i * .1122 * (i % 2 ? 1 : 1) + i * 0, d = R * (i % 2 ? 1 : .62), ux = Math.cos(i * 6.283 / 56), uy = Math.sin(i * 6.283 / 56);
      n.strokeStyle = `hsla(${hue + (i % 2) * 30},100%,70%,${1 - u})`; n.lineWidth = 1.4; n.beginPath();
      n.moveTo(fx0 + ux * d * .75, fy + uy * d * .75 + u * u * 22); n.lineTo(fx0 + ux * d, fy + uy * d + u * u * 26); n.stroke();
    }
  }
  c.drawImage(nebeHer, 0, 0, 320, 360);
  const voda = c.createLinearGradient(0, HZ, 0, 360); voda.addColorStop(0, '#1c2148'); voda.addColorStop(1, '#030612'); c.fillStyle = voda; c.fillRect(0, HZ, 320, 95);
  for (let y = 0; y < 95; y += 2) { c.globalAlpha = .75 * (1 - y / 120); c.drawImage(nebeHer, 0, (HZ - y * 1.5 - 3) * 2, 640, 6, Math.sin(y * .4 + t / 320) * (1 + y * .05), HZ + y, 320, 2); }
  c.globalAlpha = 1;
  for (let i = 0; i < 3 && tema % 3 === 1; i++) { const bx = (t / (90 + i * 30) + i * 130) % 380 - 30, by = 290 + i * 24; c.fillStyle = '#02040c'; c.beginPath(); c.moveTo(bx - 18, by); c.lineTo(bx + 18, by); c.lineTo(bx + 11, by + 7); c.lineTo(bx - 11, by + 7); c.fill(); circle(bx, by - 6, 2.5, '#ffd27a'); }   // loďky
  for (let i = 0; i < 10 && tema % 3 === 2; i++) { const ly = 330 - (t / 45 + i * 41) % 330, lx = (i * 67) % 320 + Math.sin(t / 900 + i) * 9; c.shadowColor = '#ffab4a'; c.shadowBlur = 10; c.fillStyle = '#ffb45ccc'; c.fillRect(lx, ly, 6, 8); c.shadowBlur = 0; }   // lampiony
  for (let i = 0; i < 45 && tema % 3 === 0; i++) circle((i * 71 + Math.sin(t / 900 + i) * 14 + 320) % 320, (t / 40 + i * 53) % 360, .5 + i % 3 * .4, '#ffffffaa');   // sníh
  c.fillStyle = '#03061433'; c.fillRect(0, 0, 320, 360);
}
const spark = (x, y, col = '#ffd58a', n = 20, v = 3) => { for (let i = 0; i < n; i++) parts.push({ x, y, vx:rnd(-v, v), vy:rnd(-v, v), a:1, col }); };

// ----- hry (každá zvlášť) -----
function lampiony(win) {
  let n = 0; const L = Array.from({length:7}, () => ({ x:rnd(30,290), y:rnd(80,400), v:rnd(1,2.2) }));
  return { draw() { for (const l of L) { l.y -= l.v; if (l.y < -30) l.y = 390; shape('lantern', l.x + Math.sin(l.y / 30) * 8, l.y, 22, '#ff9d4d'); } text(`Lampiony: ${n}/18`); },
    down(p) { for (const l of L) if (near(p, l.x, l.y, 30)) { spark(l.x, l.y); l.y = 390; l.x = rnd(30,290); if (++n === 18) win(); } } };
}
function prskavka(win) {
  const P = Array.from({length:50}, (_, i) => { const [x, y] = heartPt(i / 50 * 6.283, 8); return { x:160 + x, y:180 + y }; }); let held;
  const go = p => { if (!held) return; spark(p.x, p.y, '#fff3b0', 5); for (const q of P) if (near(p, q.x, q.y, 13)) q.on = 1; if (P.every(q => q.on)) win(); };
  return { draw() { for (const q of P) circle(q.x, q.y, q.on ? 6 : 3, q.on ? '#ffb347' : '#ffffff55'); text('Obkresli srdce prskavkou'); },
    down(p) { held = 1; go(p); }, move:go, up() { held = 0; } };
}
function sklenice(win) {
  let x = 160, n = 0; const s = { x:160, y:0 };
  return { draw() { s.y += 2.6 + n * .15; if (near(s, x, 310, 30)) { n++; spark(x, 300); s.y = 400; if (n === 18) win(); }
      if (s.y > 370) { s.y = 40; s.x = rnd(30,290); } shape('star', s.x, s.y, 14, '#ffe27a');
      c.strokeStyle = '#bfe3ff'; c.lineWidth = 3; c.strokeRect(x - 28, 290, 56, 60); c.fillStyle = '#ffe27a66'; c.fillRect(x - 26, 348 - n * 3, 52, n * 4.5); text(`Chyť hvězdy: ${n}/18`); },
    down(p) { x = p.x; }, move(p) { x = p.x; } };
}
function olovo(win) {
  let k = 0, held;
  return { draw(t) { if (held && k < 1) { k += .0032; spark(160 + rnd(-40,40), 280, '#ff7a2f', 1); if (k >= 1) win(); }
      c.fillStyle = '#cfd8e6'; c.shadowColor = '#ff8c3a'; c.shadowBlur = 30 * k; c.beginPath();
      for (let a = 0; a < 6.3; a += .1) { const [x, y] = heartPt(a, 6), r = 50 + Math.sin(a * 5 + t / 200) * 14; c.lineTo(160 + x * k + Math.sin(a) * r * (1 - k), 180 + y * k - Math.cos(a) * r * (1 - k)); }
      c.fill(); c.shadowBlur = 0; text(k < 1 ? 'Drž prst a roztav olovo' : 'Vyšlo ti srdce!'); },
    down() { held = 1; }, up() { held = 0; } };
}
function souhvezdi(win) {
  const P = Array.from({length:14}, (_, i) => { const [x, y] = heartPt(i / 14 * 6.283, 8); return [160 + x, 180 + y]; }); let n = 0;
  return { draw() { c.strokeStyle = '#ffd58a'; c.lineWidth = 2; c.beginPath(); P.slice(0, n).forEach(p => c.lineTo(...p)); if (n === 14) c.closePath(); c.stroke();
      P.forEach(([x, y], i) => { shape('star', x, y, 9, i < n ? '#ffd58a' : '#8fa8e0'); text(i + 1, x, y + 24); }); text('Spoj hvězdy po číslech'); },
    down(p) { if (n < 14 && near(p, ...P[n], 24)) { spark(...P[n]); if (++n === 14) win(); } } };
}
function zamek(win) {
  const R = [125, 90, 55], a = R.map(() => 1 + Math.random() * 7 | 0); let turns = 0, done;
  return { draw() { R.forEach((r, i) => { c.strokeStyle = ['#e9b86a','#ff9ec4','#9fd0ff'][i]; c.lineWidth = 22; c.beginPath(); c.arc(160, 190, r, 0, 7); c.stroke();
        const q = a[i] * Math.PI / 4; shape('heart', 160 + Math.sin(q) * r, 190 - Math.cos(q) * r, 13, '#fff'); });
      shape('star', 160, 46, 10, '#ffd58a'); text('Kruhy jsou propojené!'); },
    down(p) { const d = Math.hypot(p.x - 160, p.y - 190), i = R.findIndex(r => Math.abs(d - r) < 17); if (done || i < 0) return; a[i] = (a[i] + 1) % 8; if (i < 2) a[i + 1] = (a[i + 1] + 1) % 8; turns++; if (a.every(v => !v)) { done = 1; win(); } } };
}
function pripitek(win) {
  let k = 0, n = 0, held, msg = 'Drž a nalij po rysku';
  return { draw() { if (held) k = Math.min(1, k + .008); const h = k * 180, g = c.createLinearGradient(110, 0, 210, 0); g.addColorStop(0, '#d99a2b'); g.addColorStop(.4, '#ffe9a0'); g.addColorStop(1, '#c8861f'); c.fillStyle = g; c.fillRect(110, 280 - h, 100, h); if (h > 4) { c.fillStyle = '#fff8e0'; c.fillRect(110, 280 - h, 100, 5); } c.fillStyle = '#dff1ff'; c.fillRect(156, 282, 8, 26); c.fillRect(130, 306, 60, 6); c.fillStyle = '#ffffff33'; c.fillRect(118, 98, 8, 170);
      for (let i = 0; i < 8 && k > .1; i++) circle(rnd(115,205), rnd(280 - h, 280), 2, '#fff8');
      c.strokeStyle = '#dff1ff'; c.lineWidth = 4; c.strokeRect(108, 90, 104, 192); c.fillStyle = '#ff7aa8'; c.fillRect(96, 135, 128, 3); text(msg); text(`${n}/4 skleniček`, 160, 330); },
    down() { if (n < 4) { held = 1; k = 0; } },
    up() { if (!held) return; held = 0; if (Math.abs(k - .8) < .05) { n++; spark(160, 135); msg = 'Přesně!'; if (n === 4) win(); } else msg = k < .8 ? 'Málo, zkus znovu' : 'Přeteklo! Znovu'; } };
}
function rakety(win) {
  let y = 360, x = 160, n = 0;
  return { draw() { if (n < 8) y -= 3.4 + n * .4; if (y < 0) { y = 370; x = rnd(50,270); }
      c.strokeStyle = '#ffd58a'; c.lineWidth = 3; c.beginPath(); c.arc(x, 120, 30, 0, 7); c.stroke(); spark(x, y + 12, '#ff9d4d', 1, 1); shape('star', x, y, 12, '#fff'); text(`Odpal v kruhu: ${n}/8`); },
    down() { if (n < 8 && Math.abs(y - 120) < 26) { spark(x, y, `hsl(${rnd(0,360)},100%,70%)`, 120, 5); y = 370; x = rnd(50,270); if (++n === 8) win(); } } };
}
function zvonky(win) {
  const P = [[90,130],[230,130],[90,270],[230,270]], col = ['#ff7aa8','#ffd58a','#8fd0ff','#9be38f'];
  const seq = Array.from({length:7}, () => Math.random() * 4 | 0); let i = 0, start = 0, lit = -1, until = 0, now = 0, ok = false, ac;
  const ring = k => { lit = k; until = now + 350; try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = [523,659,784,988][k]; g.gain.setValueAtTime(.2, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .5); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .5); } catch {} };
  let step = -1;
  return { draw(t) { now = t; if (start) { const s = Math.floor((t - start) / 600); if (s !== step && s < 7) ring(seq[step = s]); if (s >= 7) { start = 0; ok = true; } }
      P.forEach(([x, y], k) => shape('bell', x, y, t < until && lit === k ? 48 : 38, col[k])); shape('heart', 160, 200, 20, '#fff'); text(ok ? `Zopakuj: ${i}/7` : 'Klepni na srdce a poslouchej'); },
    down(p) { if (near(p, 160, 200, 30)) { start = now; step = -1; i = 0; ok = false; return; } const k = P.findIndex(q => near(p, ...q, 48)); if (!ok || k < 0) return; ring(k);
      if (seq[i] !== k) { ok = false; return; } if (++i === 7) { ok = false; win(); } } };
}
function pexeso(win) {
  const ic = ['heart','star','moon','bell','glass','clover'];
  const K = [...ic, ...ic].map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v], i) => ({ v, x:8 + i % 4 * 78, y:45 + (i / 4 | 0) * 103 }));
  let open = [], n = 0;
  return { draw() { for (const k of K) { const up = k.found || open.includes(k); const g = c.createLinearGradient(k.x, k.y, k.x + 70, k.y + 94); g.addColorStop(0, up ? '#3a4a8c' : '#a32c52'); g.addColorStop(1, up ? '#141a3e' : '#4a0d28'); c.fillStyle = g; c.strokeStyle = '#f3d58e'; c.lineWidth = 2; c.beginPath(); c.roundRect(k.x, k.y, 70, 94, 10); c.fill(); c.stroke(); c.lineWidth = 1; c.beginPath(); c.roundRect(k.x + 5, k.y + 5, 60, 84, 7); c.stroke(); shape(up ? k.v : 'star', k.x + 35, k.y + 47, up ? 22 : 7, up ? '#ffd58a' : '#e9b86a'); } text('Najdi dvojice'); },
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
  return { draw() { if (n < 5) a = (a + .035 + n * .01) % 6.283; circle(160, 195, 120, '#101a3c'); for (let i = 0; i < 12; i++) circle(160 + Math.sin(i * .5236) * 100, 195 - Math.cos(i * .5236) * 100, i ? 4 : 10, i ? '#8fa8e0' : '#ffd58a');
      c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(160, 195); c.lineTo(160 + Math.sin(a) * 85, 195 - Math.cos(a) * 85); c.stroke(); text(`Zastav o půlnoci: ${n}/5`); },
    down() { if (n < 5 && (a < .2 || a > 6.08)) { spark(160, 95, '#ffd58a', 60, 4); a = 2; if (++n === 5) win(); } } };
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
const POPIS = ['Otáčej karty a najdi všech šest dvojic.', 'Klepej na stoupající lampiony, dokud jich nechytíš osmnáct.', 'Táhni prstem nebo myší po tečkách a rozžhav celé srdce.', 'Drž prst na obrázku, dokud se olovo neroztaví.',
  'Hýbej sklenicí a pochytej osmnáct padajících hvězd.', 'Klepnutím otáčíš kruhy. Kruhy jsou propojené: otočení posune i ten vnitřní vedlejší. Dostaň všechna srdce nahoru.', 'Drž a nalévej, pusť u růžové rysky. Naplň čtyři skleničky.', 'Klepni na srdce, poslechni melodii a zopakuj ji na zvoncích.',
  'Klepej na hvězdy od 1 do 14 a nakresli srdce.', 'Klepni ve chvíli, kdy je raketa v kruhu. Osmkrát.', 'Mysli na přání a drž, dokud lampion nevzlétne.', 'Poslední mise. Drž srdce, dokud se nerozsvítí všech dvanáct hvězd. Pak tě čeká něco jen pro tebe.'];
const MISE = [['Pexeso pod hvězdami', pexeso], ['Lampiony štěstí', lampiony], ['Srdce z prskavky', prskavka], ['Lití olova', olovo], ['Hvězdy do sklenice', sklenice], ['Zámek tří srdcí', zamek],
  ['Silvestrovský přípitek', pripitek], ['Půlnoční zvonky', zvonky], ['Souhvězdí lásky', souhvezdi], ['Ohňostroj pro nás', rakety], ['Lampion s přáním', prani], ['Poslední tajemství', finale]];

// ----- mapa a odemykání -----
let done = [], admin = false, raf = 0, waiting = [];
const ulozeno = i => { try { return JSON.parse(localStorage.getItem('mise3')).includes(i); } catch { return false; } };
try { done = JSON.parse(localStorage.getItem('mise3')) || []; } catch {}
const ov = add(document.body, 'div', '', 'ov'), paper = add(ov, 'div', '', 'paper');
const pozadi = window.draw;
let pozadiCas = 0;
window.draw = t => { if (t - pozadiCas < 30) return requestAnimationFrame(window.draw); pozadiCas = t; pozadi(t); };
add(document.head, 'style', `
.nebe{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.ov.on{animation:plynule .9s ease}@keyframes plynule{from{opacity:0}}
.ov:before,.ov:after{opacity:.2}
.paper.lux{background:linear-gradient(#0d123a99,#0a0c2666);backdrop-filter:blur(2px)}
.lux .mapa{background:none}
.paper.noc{background:linear-gradient(#1a1648b0,#0a0a2499);border:1px solid #f3d58e;backdrop-filter:blur(3px)}
canvas.game{width:min(360px,100%,50vh);border-radius:22px}
.lux .mapa .pin,.lux .mapa .pin.got{overflow:hidden}
.list section{animation:vyplout 1.2s ease backwards}
@keyframes vyplout{from{opacity:0;transform:translateY(30px)}}
.veta{animation:inkoust 1.8s ease backwards}@keyframes inkoust{from{opacity:0;color:#c04468}}
.platek{position:fixed;top:-30px;z-index:35;pointer-events:none;animation:padat linear forwards}
@keyframes padat{to{transform:translate(60px,110vh) rotate(420deg)}}
.dni{text-align:center;font-size:1.7rem;color:#7a1f36;margin-top:18px}
`);
add(document.head, 'style', `
body:has(.ov.on) main,body:has(.ov.on) #mapBtn{visibility:hidden}
.ov.on{background:#03061433}
.paper.lux,.paper.noc{width:min(560px,100%);background:linear-gradient(#0d123ad9,#0a0c26cc);border:1px solid #f3d58e;border-radius:26px;outline:1px solid #d9b45a66;outline-offset:-8px;box-shadow:0 0 40px #d9b45a44,0 24px 60px #000b}
.paper button:not(.pin),.paper button:not(.pin):enabled{background:linear-gradient(#1f2358,#0f1236);color:#f9e7ad;border:1px solid #e3bd62;box-shadow:inset 0 0 0 3px #0f1236,inset 0 0 0 4px #e3bd6266,0 8px 18px #0008;padding:12px 24px;letter-spacing:.04em}
.album{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:4px 8px 16px}
.album figure,.kolem figure{width:auto;margin:0;padding:6px 6px 18px;background:#fffaf0;box-shadow:0 0 0 1px #d9b45a,0 10px 22px #000b;cursor:pointer}
.album img,.album span,.kolem img,.kolem span{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
.album span,.kolem span{display:grid;place-items:center;background:#f3dfae;color:#a32c52;font-size:2rem}
.zvetseni{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:#000c;cursor:pointer}
.zvetseni img{max-width:92vw;max-height:88vh;border:10px solid #fffaf0;border-bottom-width:40px}
.list{position:relative;transform-origin:left center}
.paper>.list:not(.env):not(.mapa){animation:list .9s ease both}
@keyframes list{from{opacity:0;transform:perspective(1400px) rotateY(55deg)}}
.list header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #b8862f88;padding-bottom:8px}
.monogram{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;border:2px double #8a6414;color:#7a1f36;font-size:1.1rem}
.list h3{font:400 2.5rem 'Great Vibes',cursive;margin:20px 0 0}
.list .ozdoba{margin:0 0 12px}
.list p{margin:0 0 14px;text-indent:1.4em;white-space:normal}
.list h3+.ozdoba+p:first-letter{font-size:2.6rem;color:#7a1f36}
.list footer{text-align:center;margin-top:18px;border-top:1px solid #b8862f88;padding-top:8px;font-size:1.1rem}
.listovani{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
`);
add(document.head, 'style', `
.kolem{position:fixed;inset:0;z-index:0;pointer-events:none}
.kolem figure{position:absolute;pointer-events:auto}
.paper.lux,.paper.noc{backdrop-filter:none}
.ov:before,.ov:after{display:none}
.paper button,#mapBtn{animation:none}
.mapa .pin,.mapa .pin:disabled,.mapa .pin:enabled:not(.got){filter:none;animation:none}
.mapa .pin:disabled{opacity:.7}
.lux .mapa .pin:enabled:not(.got){box-shadow:0 0 0 4px #fff3a8,0 0 16px #ffd04d}
.lux h2{font-size:clamp(1.7rem,8vw,3rem)!important}
.lux .nav button{font-size:.8rem;padding:7px 10px;margin:3px}
.lux .tag{font-size:clamp(.55rem,2.5vw,.95rem);padding:5px 3px}.lux .tag b{font-size:.95em}
`);
add(document.head, 'style', `
.paper.noc{width:min(820px,100%);padding:22px 12px}
.paper.noc .play{flex-wrap:nowrap;align-items:center;justify-content:center;gap:12px}
.play canvas.game{flex:1 1 0;min-width:0;width:auto;max-width:min(400px,60vh)}
.play .pol{flex:0 0 clamp(96px,30%,260px);width:auto;padding:6px 6px 22px}
.play:not(:has(canvas)) .pol{flex-basis:min(300px,80%)}
.play .pol p{font-size:clamp(.75rem,3vw,1.1rem);margin:4px 0 -14px}.play .win{font-size:.75rem}
.paper>.list:not(.env):not(.mapa){animation:list 1.1s ease both}
.obalka{width:min(420px,88vw);aspect-ratio:3/2;container-type:inline-size;font-size:16px}
.predek,.zada{border-radius:8px;background:linear-gradient(135deg,#fffaf0,#f0e0bc 55%,#dcc28c);box-shadow:0 0 0 1px #b8862f,0 0 30px #ffd58a66,0 22px 40px #000b}
.predek{border:7px solid transparent;background:linear-gradient(135deg,#fffaf0,#efdfba) padding-box,repeating-linear-gradient(45deg,#8a1f36 0 12px,#f7e9c4 12px 20px,#c89b3c 20px 32px,#f7e9c4 32px 40px) border-box}
.odesilatel{left:4cqw;top:3cqw;font-size:4.6cqw;color:#6b4a2a}
.adresa{left:30cqw;top:28cqw;font:400 7cqw/1.15 'Great Vibes',cursive;border-bottom:1px solid #8a641488;padding:0 4cqw 1cqw 0;color:#3a1830}
.znamka{right:4cqw;top:4cqw;width:14cqw;height:17cqw;white-space:pre;text-align:center;line-height:1.1;font:700 4.2cqw Cinzel,serif;color:#fbe7b0;background:radial-gradient(circle,#b23349,#640a1a);border:3px dotted #fff8e8;outline:2px solid #fff8e8;rotate:3deg}
.razitko{right:15cqw;top:8cqw;width:19cqw;height:19cqw;font:700 2.8cqw/1.4 Cinzel,serif;text-align:center;color:#3a3560;border:3px double #3a356099;opacity:.75}
.vlozka{position:absolute;inset:0;border-radius:8px;background:repeating-linear-gradient(45deg,#ffffff10 0 2px,#0000 2px 12px),linear-gradient(#4b0d24,#7a1f3d)}
.karta{position:absolute;left:7%;right:7%;top:8%;height:76%;padding-top:6cqw;text-align:center;font:400 8cqw 'Great Vibes',cursive;color:#7a1f36;background:#fffdf6;border:1px solid #c9a24e;outline:1px solid #c9a24e;outline-offset:-6px;box-shadow:0 -4px 14px #0006;z-index:1;transition:transform 1.5s 1.6s cubic-bezier(.3,.8,.3,1)}
.kapsa{position:absolute;inset:0;z-index:2;border-radius:8px;clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%);background:linear-gradient(32deg,#0000 49.6%,#a9813f66 50%,#0000 50.6%),linear-gradient(-32deg,#0000 49.6%,#a9813f66 50%,#0000 50.6%),linear-gradient(#fbf0d4,#e3cb97)}
.klopa{inset:0 0 38% 0;z-index:3;background:linear-gradient(#e6cf9b,#fbf1d8);filter:drop-shadow(0 3px 2px #0005);transition:transform 1.3s .5s,z-index 0s 1.2s}
.pecet{z-index:4;width:17cqw;height:17cqw;left:calc(50% - 8.5cqw);top:calc(62% - 9cqw);font:700 4.6cqw Cinzel,serif;border-radius:44% 56% 48% 52%/52% 46% 54% 48%;box-shadow:0 0 0 1.2cqw #8c1326,inset 0 0 0 1cqw #0003,0 6px 10px #0008}
.otevrena .klopa{z-index:0}.otevrena .karta{transform:translateY(-62%)}
`);
const header = t => { cancelAnimationFrame(raf); waiting = []; paper.innerHTML = ''; paper.className = 'paper'; ov.querySelectorAll('.kolem,.zvetseni').forEach(e => e.remove()); add(paper, 'h2', t); };
let unfolded = false, sky = [];
add(document.head, 'style', `
.predek,.zada{background:radial-gradient(circle at 30% 20%,#a3274a,#6a1230 55%,#3d0719);box-shadow:0 0 0 2px #e8c474,0 0 0 6px #4a0a20,0 0 0 7px #e8c474,0 0 40px #ffcf6a77,0 26px 40px #000b}
.predek{border:0;background:radial-gradient(circle at 30% 20%,#a3274a,#6a1230 55%,#3d0719)}
.predek:after{content:'';position:absolute;inset:3cqw;border:1px solid #e8c474aa;outline:1px solid #e8c47455;outline-offset:3px;border-radius:4px;pointer-events:none}
.adresa,.odesilatel{color:#f8e2ae;text-shadow:0 1px 2px #000}
.kapsa{background:linear-gradient(32deg,#4d0a22,#8c1e40 55%,#5a0f29);filter:drop-shadow(0 -1px 0 #e8c474)}
.klopa{background:linear-gradient(#56102a,#9a2447)}
.karta{background:linear-gradient(#fffaf0,#f1dfba);border:2px solid #c9a24e;outline:1px solid #c9a24e;outline-offset:-7px}
.pecet{background:radial-gradient(circle at 35% 30%,#ffe9a8,#d9a43c 50%,#8a5a12);color:#4a2606;box-shadow:0 0 0 3px #b98426,0 4px 12px #000a}
.paper>.list{border:12px solid transparent;border-radius:6px;background:radial-gradient(circle at 50% 30%,#fffbef,#f3e2bd 70%,#d9b97e) padding-box,linear-gradient(135deg,#8a5a12,#ffe9a8,#b98426,#fff3c4,#8a5a12) border-box;box-shadow:inset 0 0 0 2px #7a1f36,inset 0 0 0 8px #f6e8c8,inset 0 0 0 9px #b8862f,inset 0 0 60px #8a5a1255,0 24px 50px #000c}
.list:before,.list:after{content:'❧';position:absolute;font-size:2.4rem;color:#9a6a1c;left:16px;top:12px}
.list:after{left:auto;right:16px;top:auto;bottom:12px;rotate:180deg}
.list h3{color:#7a1f36;text-shadow:0 1px 0 #fff,0 0 14px #d9a43c66}
.listovani button{border:1px solid #ffe9a8;background:linear-gradient(#8c1e40,#4d0a22);color:#ffe9b0}
`);
function crumple() {
  header('Někdo ti poslal mapu…'); paper.className = 'paper bare';
  const ball = add(paper, 'canvas', '', 'ball'), hint = add(paper, 'p', 'Klepni na zmačkaný papír');
  ball.width = 480; ball.height = 640;
  const x = ball.getContext('2d');
  // obrázek na papíru
  const tex = document.createElement('canvas'); tex.width = 480; tex.height = 640;
  const q = tex.getContext('2d');
  const pg = q.createRadialGradient(240, 320, 60, 240, 320, 420); pg.addColorStop(0, '#fbeec4'); pg.addColorStop(.65, '#e6c98b'); pg.addColorStop(1, '#9c6b2e');
  q.fillStyle = pg; q.fillRect(0, 0, 480, 640);
  for (let i = 0; i < 1800; i++) { q.strokeStyle = `rgba(110,70,30,${rnd(.04, .18)})`; q.lineWidth = .7; const a = rnd(0, 480), b = rnd(0, 640); q.beginPath(); q.moveTo(a, b); q.lineTo(a + rnd(-7, 7), b + rnd(-7, 7)); q.stroke(); }
  for (let i = 0; i < 14; i++) { const a = rnd(0, 480), b = rnd(0, 640), R = rnd(20, 70), g = q.createRadialGradient(a, b, 0, a, b, R); g.addColorStop(0, '#8a5a1e22'); g.addColorStop(.9, '#8a5a1e18'); g.addColorStop(1, '#8a5a1e00'); q.fillStyle = g; q.fillRect(a - R, b - R, R * 2, R * 2); }
  q.strokeStyle = '#5a3812'; for (const [o, w] of [[34, 4], [42, 1], [46, 1]]) { q.lineWidth = w; q.strokeRect(o, o, 480 - o * 2, 640 - o * 2); }
  q.textAlign = 'center'; q.fillStyle = '#6e1a2c'; q.font = '400 46px "Great Vibes", cursive'; q.fillText('Království nás dvou', 240, 100);
  q.font = 'italic 600 20px "Cormorant Garamond", serif'; q.fillText('tajná mapa pro Josífka', 240, 130);
  const cesta = [[110,185],[340,235],[150,310],[345,385],[125,455],[355,535]];
  q.setLineDash([3, 11]); q.lineCap = 'round'; q.lineWidth = 6; q.strokeStyle = '#8a1f36'; q.beginPath(); q.moveTo(...cesta[0]);
  for (let i = 1; i < cesta.length; i++) { const [a, b] = cesta[i - 1], [d, e] = cesta[i]; q.bezierCurveTo(a, b + 55, d, e - 55, d, e); } q.stroke(); q.setLineDash([]);
  cesta.forEach(([a, b], i) => { q.fillStyle = '#fff3cf'; q.beginPath(); q.arc(a, b, 27, 0, 7); q.fill(); q.lineWidth = 3; q.strokeStyle = '#8a6414'; q.stroke(); q.font = '28px serif'; q.fillStyle = '#6e1a2c'; q.fillText(['🗼','🏠','🌳','🏰','⛲','❤️'][i], a, b + 10);
    q.font = 'italic 600 15px "Cormorant Garamond", serif'; q.fillText(['Hvězdná věž','Chaloupka','Strom přání','Hrad srdcí','Studánka','Cíl: moje srdce'][i], a, b + 45); });
  for (const [x1, y1, x2, y2] of [[0, 213, 480, 220], [0, 430, 480, 422], [160, 0, 168, 640], [322, 0, 314, 640]])
    for (const [o, col, w] of [[0, '#5a381255', 2.5], [3, '#fff8dd99', 2], [-6, '#8a5a1e18', 10]]) { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(x1 + o, y1 + o); q.lineTo(x2 + o, y2 + o); q.stroke(); }
  q.fillStyle = '#8a1f36'; q.beginPath(); for (let i = 0; i < 24; i++) { const r = i % 2 ? 31 : 36; q.lineTo(385 + Math.cos(i * .262) * r, 578 + Math.sin(i * .262) * r); } q.fill(); q.fillStyle = '#ffd9a8'; q.font = '26px serif'; q.fillText('J♥J', 385, 587);
  q.save(); q.translate(95, 550); q.strokeStyle = '#5a3812'; q.lineWidth = 1.5; q.beginPath(); q.arc(0, 0, 28, 0, 7); q.stroke();
  for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#a9813f' : '#6e1a2c'; q.beginPath(); q.moveTo(0, i % 2 ? -22 : -36); q.lineTo(5, -5); q.lineTo(0, 0); q.lineTo(-5, -5); q.fill(); q.rotate(Math.PI / 4); } q.restore();

  // ohořelé okraje, hory, lesíky, řeka a pečeť
  const skvrna = (a, b, R, col) => { const g = q.createRadialGradient(a, b, 0, a, b, R); g.addColorStop(0, col); g.addColorStop(1, 'transparent'); q.fillStyle = g; q.fillRect(a - R, b - R, R * 2, R * 2); };
  for (let i = 0; i < 150; i++) { const v = i % 2; skvrna(v ? rnd(0, 480) : (i % 4 ? 0 : 480), v ? (i % 4 === 1 ? 0 : 640) : rnd(0, 640), rnd(14, 42), 'rgba(70,32,8,.55)'); }
  q.lineWidth = 1.6; q.strokeStyle = '#4a2c14';
  for (const [a, b] of [[250,190],[280,200],[222,200],[60,400],[88,412],[392,470],[420,482]]) { q.fillStyle = '#b99a62'; q.beginPath(); q.moveTo(a - 20, b + 18); q.lineTo(a, b - 18); q.lineTo(a + 20, b + 18); q.fill(); q.stroke(); q.fillStyle = '#fff6df'; q.beginPath(); q.moveTo(a - 7, b - 5); q.lineTo(a, b - 18); q.lineTo(a + 7, b - 5); q.fill(); }
  for (let i = 0; i < 70; i++) { const [a, b] = [[390,180],[80,270],[260,300],[230,510],[410,300]][i % 5], x0 = a + rnd(-30, 30), y0 = b + rnd(-18, 18); q.fillStyle = i % 3 ? '#4f6236' : '#38482a'; q.beginPath(); q.moveTo(x0 - 6, y0 + 7); q.lineTo(x0, y0 - 9); q.lineTo(x0 + 6, y0 + 7); q.fill(); }
  q.strokeStyle = '#4d7f9e99'; q.lineWidth = 7; q.beginPath(); q.moveTo(40, 230); q.bezierCurveTo(200, 270, 180, 420, 440, 420); q.stroke();
  skvrna(392, 560, 50, 'rgba(120,20,40,.35)'); q.fillStyle = '#8a1f36'; q.beginPath(); q.arc(392, 560, 30, 0, 7); q.fill();
  q.fillStyle = '#ffd9a8'; q.font = '700 24px Cinzel, serif'; q.fillText('J♥J', 392, 569);

  for (let i = 0; i < 9000; i++) { q.fillStyle = i % 2 ? 'rgba(255,250,230,.35)' : 'rgba(90,60,25,.16)'; q.fillRect(rnd(0, 480), rnd(0, 640), rnd(.6, 2.4), .8); }   // vlákna papíru
  const zahyby = document.createElement('canvas'); zahyby.width = 240; zahyby.height = 320;
  { const z = zahyby.getContext('2d'), img = z.createImageData(240, 320);
    const sit = n => Array.from({length:n}, () => [rnd(0, 240), rnd(0, 320), rnd(-1, 1), rnd(-1, 1)]);
    const vrstvaA = sit(38), vrstvaB = sit(150);
    const ploska = (S, a, b) => { let m = 1e9, m2 = 1e9, f; for (const p of S) { const d = Math.hypot(a - p[0], b - p[1]); if (d < m) { m2 = m; m = d; f = p; } else if (d < m2) m2 = d; }
      return ((a - f[0]) * f[2] + (b - f[1]) * f[3]) / 34 + (f[2] + f[3]) * .35 + Math.max(0, 1 - (m2 - m) / 2.6) * (f[2] > 0 ? .85 : -.85); };
    for (let b = 0; b < 320; b++) for (let a = 0; a < 240; a++) {
      const v = Math.max(-1, Math.min(1, ploska(vrstvaA, a, b) * .75 + ploska(vrstvaB, a, b) * .4)), i = (b * 240 + a) * 4;
      img.data.set(v > 0 ? [255, 250, 232, v * 170] : [55, 30, 8, -v * 185], i);
    }
    z.putImageData(img, 0, 0); }


  const W = 8, H = 11, V = [];
  for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) {
    const f = [20 + i * 440 / W, 20 + j * 600 / H], dx = (f[0] - 240) / 220, dy = (f[1] - 320) / 300;
    const edge = !i || !j || i === W || j === H;
    const a = Math.atan2(dy, dx) + Math.sin(f[0] / 70 + f[1] / 95) * .7 + rnd(-.3, .3);
    const r = 150 * (edge ? rnd(.82, 1.02) : Math.max(Math.abs(dx), Math.abs(dy)) * rnd(.55, 1.05));
    V.push({ f, c:[240 + Math.cos(a) * r, 320 + Math.sin(a) * r], w:[rnd(-18, 18), rnd(-18, 18)], h:rnd(-1, 1) });
  }
  const T = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const a = j * (W + 1) + i, b = a + 1, d = a + W + 1, e = d + 1;
    for (const v of (i + j) % 2 ? [[a, b, d], [b, e, d]] : [[a, b, e], [a, e, d]]) { const [p, o, u] = v.map(k => V[k].h); T.push({ v, light:Math.max(-1, Math.min(1, (o - p) * .7 + (u - p) * .5)), z:Math.random() }); }
  }
  T.sort((a, b) => a.z - b.z);

  const draw = t => {
    x.clearRect(0, 0, 480, 640);
    const P = V.map(v => [0, 1].map(k => v.f[k] + (v.c[k] - v.f[k]) * t + Math.sin(t * Math.PI) * v.w[k]));
    for (const { v, light } of T) {
      const s = v.map(k => V[k].f), d = v.map(k => P[k]);
      const mx = (d[0][0] + d[1][0] + d[2][0]) / 3, my = (d[0][1] + d[1][1] + d[2][1]) / 3;
      x.save(); x.beginPath();
      d.forEach(([a, b]) => { const l = Math.hypot(a - mx, b - my) || 1; x.lineTo(a + (a - mx) / l, b + (b - my) / l); });
      x.closePath(); x.clip();
      const [[x0,y0],[x1,y1],[x2,y2]] = s, det = (x1-x0)*(y2-y0) - (x2-x0)*(y1-y0);
      const map1 = k => { const p = d[1][k] - d[0][k], r = d[2][k] - d[0][k], a = (p*(y2-y0) - r*(y1-y0)) / det, b = (r*(x1-x0) - p*(x2-x0)) / det; return [a, b, d[0][k] - a*x0 - b*y0]; };
      const [a, cc, e] = map1(0), [b, dd, f] = map1(1);
      x.transform(a, b, cc, dd, e, f);
      x.drawImage(tex, 0, 0);
      const l = light * (.04 + t * .45);
      x.fillStyle = l > 0 ? `rgba(255,250,230,${l * .8})` : `rgba(70,40,10,${-l})`;
      x.fillRect(0, 0, 480, 640);
      x.restore();
    }
    x.globalCompositeOperation = 'source-atop';
    const kg = x.createRadialGradient(190, 250, 20, 240, 320, 230); kg.addColorStop(0, `rgba(255,248,220,${t * .25})`); kg.addColorStop(1, `rgba(50,25,5,${.12 + t * .45})`);
    x.fillStyle = kg; x.fillRect(0, 0, 480, 640);
    x.globalAlpha = .12 + t * .75; x.drawImage(zahyby, 0, 0, 480, 640); x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    ball.style.filter = 'drop-shadow(0 18px 16px #000b)';
    ball.style.transform = `scale(${1 - t * .2}) rotate(${t * -18}deg)`;
  };
  const stupne = [1, .72, .46, .22, 0];
  let step = 0, busy = false;
  draw(1);
  ball.style.transition = 'none';
  ball.tabIndex = 0;
  ball.onkeydown = e => { if (e.key === 'Enter') ball.onclick(); };
  ball.onclick = () => {
    if (busy || step >= 4) return;
    busy = true;
    const od = stupne[step], po = stupne[++step];
    let t0;
    const anim = now => {
      if (!ball.isConnected) return;
      t0 ??= now; const k = Math.min(1, (now - t0) / 900), e = k * k * (3 - 2 * k);
      draw(od + (po - od) * e);
      if (k < 1) return requestAnimationFrame(anim);
      busy = false;
      hint.textContent = ['', 'Ještě jednou…', 'Pomaličku, ať se neroztrhne…', 'Už skoro!', 'Tvoje mapa!'][step];
      if (step === 4) {
        burst(innerWidth / 2, innerHeight / 3);
        unfolded = true;
        if (!admin) try { localStorage.setItem('rozbaleno3', 1); } catch {}
        setTimeout(() => { if (ball.isConnected) map(); }, 1800);
      }
    };
    requestAnimationFrame(anim);
  };
  const rozbal = ball.onclick; let chycena = false, start;
  hint.textContent = 'Mapa ti utíká! Chyť ji.';
  const utika = now => {
    if (!ball.isConnected || chycena) return;
    start ??= now; const t = (now - start) / 1000, k = t > 15 ? .45 : 1;   // po chvíli se unaví
    ball.style.translate = `${Math.sin(t * 2.1 * k) * innerWidth * .28}px ${Math.sin(t * 3.3 * k) * innerHeight * .12}px`;
    ball.style.scale = '.55';
    requestAnimationFrame(utika);
  };
  requestAnimationFrame(utika);
  ball.onclick = () => {
    if (chycena) return rozbal();
    chycena = true; zacali = true; btn.hidden = false;   // chycená mapa odemkne tlačítko Mapa
    if (!admin) try { localStorage.setItem('zacali3', 1); } catch {}
    ball.style.transition = 'translate .8s, scale .8s'; ball.style.translate = '0 0'; ball.style.scale = '1';
    hint.textContent = 'Máš ji! Teď ji klepáním rozbal.'; burst(innerWidth / 2, innerHeight / 3);
  };
  ball.onpointerdown = e => { if (!chycena) { e.preventDefault(); ball.onclick(); ball.dataset.hned = 1; } };
  const klik = ball.onclick; ball.onclick = () => { if (ball.dataset.hned) delete ball.dataset.hned; else klik(); };
}
// ----- kreslená mapa království -----
const MISTA = ['Hvězdná věž','Lampionová chaloupka','Jiskřivý mlýn','Kovárna osudu','Studánka hvězd','Hrad tří srdcí','Vinný domek','Zvonice','Houbový domeček','Maják nadějí','Strom přání','Zámek půlnoci'];
const TYPY = ['tower','house','mill','forge','well','castle','house2','church','mush','light','tree','palace'];
const P = TYPY.map((_, i) => [i % 2 ? 298 : 102, 115 + i * 132]);
const INK = '#4a2c14';
const poly = (x, pts, fill) => { x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.closePath(); x.fillStyle = fill; x.fill(); x.stroke(); };
const box = (x, a, b, w, h, col = '#ecd9ac') => poly(x, [[a,b],[a+w,b],[a+w,b+h],[a,b+h]], col);
const roof = (x, a, b, w, h, col = '#9c3b35') => poly(x, [[a-3,b],[a+w/2,b-h],[a+w+3,b]], col);
const win = (x, a, b, lit) => { x.fillStyle = lit ? '#ffcf4d' : INK; x.fillRect(a, b, 4, 6); };
const tower = (x, a, b, w, h, lit, col) => { box(x, a, b, w, h); roof(x, a, b, w, w * 1.1, col); win(x, a + w / 2 - 2, b + 7, lit); };
function building(x, type, lit) {
  x.lineWidth = 1.4; x.strokeStyle = INK; x.lineJoin = 'round';
  x.fillStyle = '#4a2c1433'; x.beginPath(); x.ellipse(0, 24, 32, 7, 0, 0, 7); x.fill();
  if (type === 'tower') { tower(x, -10, -16, 20, 40, lit, '#3f5f8a'); win(x, -2, 8, lit); }
  if (type === 'house' || type === 'house2' || type === 'forge') { box(x, -20, 0, 40, 24); roof(x, -20, 0, 40, 24, type === 'house' ? '#9c3b35' : type === 'forge' ? '#55504c' : '#6d3b6e'); box(x, 9, -20, 6, 13, '#8a6a4a'); box(x, -5, 10, 10, 14, '#7a4a22'); win(x, -15, 7, lit); win(x, 11, 7, lit); }
  if (type === 'mill') { poly(x, [[-13,24],[-8,-10],[8,-10],[13,24]], '#ecd9ac'); roof(x, -9, -10, 18, 14); for (let k = 0; k < 4; k++) { x.save(); x.translate(0,-9); x.rotate(k * 1.571 + .7); box(x, 0, -3, 28, 7, '#c9a46a'); x.restore(); } win(x, -2, 8, lit); }
  if (type === 'well') { box(x, -16, 8, 32, 16, '#b8ab95'); box(x, -13, -12, 3, 20, '#7a4a22'); box(x, 10, -12, 3, 20, '#7a4a22'); roof(x, -16, -12, 32, 15); x.fillStyle = lit ? '#ffe27a' : '#5d8aa0'; x.beginPath(); x.ellipse(0, 9, 13, 3, 0, 0, 7); x.fill(); }
  if (type === 'castle' || type === 'palace') { const c = type === 'palace' ? '#7a3f8f' : '#3f5f8a'; box(x, -20, 2, 40, 22); tower(x, -31, -8, 13, 32, lit, c); tower(x, 18, -8, 13, 32, lit, c); tower(x, -8, -16, 16, 22, lit, '#9c3b35'); box(x, -6, 11, 12, 13, '#7a4a22'); if (type === 'palace') poly(x, [[0,-34],[0,-48],[13,-44],[0,-40]], '#e8b84a'); }
  if (type === 'church') { box(x, -4, 2, 28, 22); roof(x, -4, 2, 28, 16); tower(x, -22, -14, 18, 38, lit, '#55705a'); x.beginPath(); x.moveTo(-13,-34); x.lineTo(-13,-43); x.moveTo(-17,-39); x.lineTo(-9,-39); x.stroke(); win(x, 8, 9, lit); }
  if (type === 'mush') { box(x, -11, 0, 22, 24); x.beginPath(); x.ellipse(0, 1, 28, 24, 0, Math.PI, 0); x.closePath(); x.fillStyle = '#b5473c'; x.fill(); x.stroke(); x.fillStyle = '#f6e8c4'; [[-14,-9],[2,-17],[15,-7]].forEach(([a,b]) => { x.beginPath(); x.arc(a,b,3.5,0,7); x.fill(); }); win(x, -2, 9, lit); }
  if (type === 'light') { poly(x, [[-11,24],[-6,-16],[6,-16],[11,24]], '#f3e6c6'); box(x, -9, 2, 18, 7, '#9c3b35'); box(x, -7, -25, 14, 9, lit ? '#ffcf4d' : '#776'); roof(x, -7, -25, 14, 10); }
  if (type === 'tree') { box(x, -5, 2, 10, 22, '#7a4a22'); [[-15,-4,15],[15,-4,15],[0,-18,19],[0,0,14]].forEach(([a,b,r]) => { x.beginPath(); x.arc(a,b,r,0,7); x.fillStyle = '#6f8246'; x.fill(); x.stroke(); }); [[-14,-6],[5,-20],[13,0]].forEach(([a,b]) => { x.fillStyle = lit ? '#ffcf4d' : '#d98a8a'; x.beginPath(); x.arc(a,b,3,0,7); x.fill(); }); }
}
function landscape(x) {
  let z = 7; const r = () => (z = z * 16807 % 2147483647) / 2147483647;
  const bg = x.createRadialGradient(200, 820, 50, 200, 820, 900); bg.addColorStop(0, '#f4e3b6'); bg.addColorStop(1, '#c99c5c'); x.fillStyle = bg; x.fillRect(0, 0, 400, 1640);
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(110,70,30,${r() * .12})`; x.fillRect(r() * 400, r() * 1640, 1 + r() * 2, 1 + r() * 2); }
  const line = (pts, w, col, dash = []) => { x.strokeStyle = col; x.lineWidth = w; x.setLineDash(dash); x.lineCap = 'round'; x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; x.bezierCurveTo(a, b + (d - b) * .6, c, d - (d - b) * .6, c, d); } x.stroke(); x.setLineDash([]); };
  for (const y of [310, 835, 1365]) { for (const [w, col] of [[20,'#5d7f8c'],[16,'#9cc0c2'],[2,'#e8f2e8']]) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); for (let a = -10; a <= 410; a += 10) x.lineTo(a, y + Math.sin(a / 45 + y) * 20 + (a - 200) * .12); x.stroke(); } }
  line(P, 9, '#8a5a2e88'); line(P, 3, '#fff0c8', [8, 9]);
  const things = [];
  for (let i = 0; i < 520; i++) { const a = 14 + r() * 372, b = 30 + r() * 1590; if (P.some(([c, d]) => Math.hypot(a - c, b - d) < 58) || [310, 835, 1365].some(y => Math.abs(b - y - Math.sin(a / 45 + y) * 20 - (a - 200) * .12) < 24)) continue; things.push([a, b, Math.floor(b / 260) % 3 === 1 ? r() < .25 : r() < .06, .7 + r() * .6]); }
  things.sort((a, b) => a[1] - b[1]);
  x.lineWidth = 1; x.strokeStyle = INK;
  for (const [a, b, hill, s] of things) {
    if (hill) { poly(x, [[a-26*s,b+12],[a-4,b-30*s],[a+5,b-16*s],[a+12,b-23*s],[a+28*s,b+12]], '#c4a171'); poly(x, [[a-4,b-30*s],[a+3,b-18*s],[a-2,b-20*s],[a-8,b-16*s],[a-11,b-18*s]], '#fbf3dd'); for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(a + 4 + k * 4, b - 12 + k * 5); x.lineTo(a + k * 4, b + 8); x.stroke(); } }
    else { x.beginPath(); x.moveTo(a, b + 8 * s); x.lineTo(a, b + 13 * s); x.stroke(); poly(x, [[a,b-13*s],[a+7*s,b+1],[a+4*s,b],[a+9*s,b+9*s],[a-9*s,b+9*s],[a-4*s,b],[a-7*s,b+1]], r() < .5 ? '#7d8a4e' : '#65774a'); }
  }
  x.fillStyle = '#6e1a2c'; x.textAlign = 'center'; x.font = 'italic 700 15px "Cormorant Garamond", serif';
  [['Les tajemství',300,200],['Řeka vzpomínek',110,345],['Údolí prskavek',105,590],['Hory slibů',300,720],['Jezerní kraj',290,990],['Luka polibků',105,1250],['Konec cesty… a začátek',200,1615]].forEach(([t, a, b]) => x.fillText(t, a, b));
  x.save(); x.translate(200, 45); x.strokeStyle = INK; box(x, -130, -22, 260, 40, '#f6e3b0'); x.fillStyle = '#6e1a2c'; x.font = '700 19px Cinzel, serif'; x.fillText('Království nás dvou', 0, 5); x.restore();
  x.save(); x.translate(345, 1555); poly(x, [[0,-36],[7,-7],[36,0],[7,7],[0,36],[-7,7],[-36,0],[-7,-7]], '#9c3b35'); x.restore();
  x.strokeStyle = '#6b4417'; x.lineWidth = 3; x.strokeRect(8, 8, 384, 1624); x.lineWidth = 1; x.strokeRect(14, 14, 372, 1612);
}
// medailon: noční obrázek místa s odrazem ve vodě
function medailon(x, type, lit) {
  x.save(); x.beginPath(); x.arc(50, 50, 50, 0, 7); x.clip();
  const g = x.createLinearGradient(0, 0, 0, 68); g.addColorStop(0, '#0b1240'); g.addColorStop(1, lit ? '#d0708a' : '#4b3a78'); x.fillStyle = g; x.fillRect(0, 0, 100, 68);
  x.fillStyle = '#fff'; for (let i = 0; i < 16; i++) x.fillRect((i * 37) % 100, (i * 23) % 40, 1, 1);
  if (lit) for (const [a, b, hue] of [[20, 20, 330], [80, 26, 45]]) { x.strokeStyle = `hsl(${hue},100%,75%)`; x.lineWidth = 1; for (let i = 0; i < 10; i++) { const u = i * .628; x.beginPath(); x.moveTo(a + Math.cos(u) * 4, b + Math.sin(u) * 4); x.lineTo(a + Math.cos(u) * 11, b + Math.sin(u) * 11); x.stroke(); } }
  x.fillStyle = '#101c4a'; x.fillRect(0, 68, 100, 32);
  x.save(); x.globalAlpha = .35; x.translate(50, 68); x.scale(.95, -.7); x.translate(0, -24); building(x, type, true); x.restore();
  x.save(); x.translate(50, 44); x.shadowColor = '#ffcf6a'; x.shadowBlur = lit ? 18 : 8; building(x, type, true); x.restore();
  x.strokeStyle = '#bcd4ff77'; x.lineWidth = 1; for (let y = 73; y < 100; y += 5) { x.beginPath(); x.moveTo(12 + y % 17, y); x.lineTo(40 + y % 29, y); x.moveTo(58, y + 2); x.lineTo(70 + y % 23, y + 2); x.stroke(); }
  x.restore();
}
const oblaka = document.createElement('canvas'); oblaka.width = 400; oblaka.height = 1640;
{ const x = oblaka.getContext('2d');
  for (let i = 0; i < 180; i++) { const a = i * 137 % 360 + 20, b = 130 + i * 271 % 1450, g = x.createRadialGradient(a, b, 0, a, b, 45); g.addColorStop(0, '#8d86c040'); g.addColorStop(1, '#8d86c000'); x.fillStyle = g; x.fillRect(a - 45, b - 45, 90, 90); } }
function fog(x, fresh, k) {
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 400, 1640); x.fillStyle = '#05071866'; x.fillRect(20, 85, 360, 1535);
  x.drawImage(oblaka, 0, 0);
  x.globalCompositeOperation = 'destination-out';
  P.forEach(([a, b], i) => {
    const open = admin || Date.now() >= START.getTime() + i * 3600000;
    const R = done.includes(i) ? (fresh.includes(i) ? 70 + 130 * k : 200) : open ? 90 : 0; if (!R) return;
    const g = x.createRadialGradient(a, b, R * .45, a, b, R); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(a - R, b - R, R * 2, R * 2);
  });
  x.globalCompositeOperation = 'source-over';
}
add(document.head, 'style', `@media(max-width:700px){.paper .play{display:flex;flex-direction:column;align-items:center;gap:14px}.paper .play canvas.game{width:min(100%,56vh)!important;height:auto!important;flex:none}.paper .play .pol{width:min(200px,55%);flex:none}}`);
let seen = [];
function map() {
  if (!unfolded) return crumple();
  header('Mapa naší mise'); paper.className = 'paper lux';
  const siroka = innerWidth >= 900;
  const kolem = add(siroka ? ov : paper, 'div', '', siroka ? 'kolem' : 'album');
  const strana = (innerWidth - 560) / 2 - 24, sirka = Math.min(strana / 2 - 14, (innerHeight / 3 - 50) * .8, 220);
  done.slice().sort((a, b) => a - b).forEach(i => {
    const f = add(kolem, 'figure'), im = add(f, 'img'); im.alt = 'naše fotka';
    if (siroka) {
      const k = i >> 1; f.style.width = sirka + 'px'; f.style.top = 16 + (k >> 1) * (innerHeight - 20) / 3 + 'px';
      f.style[i % 2 ? 'right' : 'left'] = (i % 2 ? 26 : 12) + (k % 2) * (sirka + 14) + 'px';
    }
    f.style.rotate = [-3, 3, -2, 4, -4, 2][i % 6] + 'deg';
    f.onclick = () => { const z = add(ov, 'div', '', 'zvetseni'); add(z, 'img').src = im.src; z.onclick = () => z.remove(); };
    im.onerror = () => { im.remove(); add(f, 'span', '♥'); f.onclick = null; }; im.src = `fotky/${i + 1}.jpg`;
  });
  add(paper, 'div', `Prozkoumáno ${done.length} z 12 míst`, 'progress').style.setProperty('--p', done.length / 12 * 100 + '%');
  const nav = add(paper, 'div', '', 'nav');
  const mapa = add(paper, 'div', '', 'mapa');
  const layer = () => { const e = add(mapa, 'canvas'); e.width = 600; e.height = 2460; const x = e.getContext('2d'); x.scale(1.5, 1.5); return x; };
  landscape(layer());
  const mlha = layer(), fresh = done.filter(i => !seen.includes(i)); seen = [...done];
  let t0; const clear = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 2200); fog(mlha, fresh, k); if (k < 1 && fresh.length) raf = requestAnimationFrame(clear); };
  fog(mlha, fresh, 0); raf = requestAnimationFrame(clear);
  let next;
  MISE.forEach(([name], i) => {
    const got = done.includes(i), [a, b] = P[i], top = b / 16.4 + '%';
    const pin = add(mapa, 'button', '', got ? 'pin got' : 'pin'); pin.style.left = a / 4 + '%'; pin.style.top = top; pin.title = MISTA[i];
    const ic = add(pin, 'canvas'); ic.width = ic.height = 200; const x = ic.getContext('2d'); x.scale(2, 2); medailon(x, TYPY[i], got);
    const tag = add(mapa, 'div', '', got ? 'tag got' : 'tag'); tag.style.left = i % 2 ? '5%' : '45%'; tag.style.top = top;
    add(tag, 'b', MISTA[i]); add(tag, 'div', name); add(tag, 'small', `${got ? '✓ objeveno · ' : ''}${(START.getHours() + i) % 24}:00`); const when = add(tag, 'div');
    pin.onclick = () => !got ? intro(i) : i === 11 && (admin || done.length >= 12) ? (close(), zaver({ zkouska:admin && !ulozeno(11) })) : play(i);
    tag.onclick = () => pin.click(); tag.style.cursor = 'pointer';
    waiting.push({ i, b:pin, when });
    if (!got && next === undefined) next = pin;
  });
  add(nav, 'button', 'Kde jsem?').onclick = () => next?.scrollIntoView({ behavior:'smooth', block:'center' });
  add(nav, 'button', 'Zavřít').onclick = close;
  add(nav, 'button', admin ? 'Vypnout admin' : 'Admin').onclick = () => { if (admin) location.reload(); else if (prompt('Heslo:') === HESLO) { admin = true; map(); } };
  if (admin) add(nav, 'button', 'Co mít vyplněné').onclick = vyber;
  update();
}

// admin: vyber si, co má být vyplněné (uloží se v tomhle prohlížeči)
function vyber() {
  header('Co mít vyplněné'); paper.className = 'paper noc';
  const radek = 'display:flex;gap:10px;align-items:center;text-align:left;padding:5px 8px;cursor:pointer';
  const skupina = () => { const d = add(paper, 'div'); d.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin:8px 0'; return d; };
  const volba = (kam, typ, text, zapnuto) => {
    const l = add(kam, 'label'); l.style.cssText = radek;
    const v = add(l, 'input'); v.type = typ; v.checked = zapnuto; v.style.cssText = 'width:20px;height:20px;flex:none'; l.append(text);
    return v;
  };
  add(paper, 'p', 'Splněné mise');
  const mrizka = skupina(), mise = MISE.map(([jmeno], i) => volba(mrizka, 'checkbox', `${i + 1}. ${jmeno}`, done.includes(i)));
  const vse = add(paper, 'div');
  add(vse, 'button', 'Zaškrtnout vše').onclick = () => mise.forEach(v => v.checked = true);
  add(vse, 'button', 'Odškrtnout vše').onclick = () => mise.forEach(v => v.checked = false);
  add(paper, 'p', 'Závěrečná kapitola');
  const faze = skupina();
  const moznosti = ['Nechat, jak je', 'Od úplného začátku', 'Časová osa, nic neotočené', 'Všechny fotky otočené', 'Chytání dopisu', 'Ohňostroj', 'Souhvězdí J + J']
    .map((text, i) => { const v = volba(faze, 'radio', text, !i); v.name = 'faze'; return v; });
  const uloz = hotove => {
    done = hotove; seen = [...done];
    try { localStorage.setItem('mise3', JSON.stringify(done)); } catch {}
  };
  add(paper, 'button', 'Použít').onclick = () => {
    uloz(mise.flatMap((v, i) => v.checked ? [i] : []));
    const f = moznosti.findIndex(v => v.checked);
    if (f) zaverNastav(f - 1); else zaverTlacitko();
    if (f > 1) { close(); zaver(); } else map();
  };
  add(paper, 'button', 'Smazat všechen postup').onclick = () => {
    if (!confirm('Opravdu smazat všechny splněné mise i postup v závěru?')) return;
    uloz([]); zaverNastav(0); unfolded = false; zacali = false; btn.hidden = true;   // vrátí i zmačkanou mapu
    try { localStorage.removeItem('rozbaleno3'); localStorage.removeItem('zacali3'); } catch {}
    map();
  };
  add(paper, 'button', 'Zpět na mapu').onclick = map;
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
  header('Letí k tobě dopis…'); paper.className = 'paper bare';
  const hint = add(paper, 'p', 'Chyť ho! Klepni na obálku.');
  const env = add(ov, 'div', '', 'obalka');
  env.tabIndex = 0; env.setAttribute('role', 'button'); env.setAttribute('aria-label', 'Dopis');
  const zada = add(env, 'div', '', 'zada');
  add(zada, 'div', '', 'vlozka'); add(zada, 'div', 'Pro tebe, lásko ♥', 'karta'); add(zada, 'div', '', 'kapsa'); add(zada, 'div', '', 'klopa'); add(zada, 'span', 'J♥J', 'pecet');
  const predek = add(env, 'div', '', 'predek');
  add(predek, 'div', 'S láskou\nJituš', 'odesilatel');
  add(predek, 'div', 'Pro\nJosífka\ndo vlastních rukou', 'adresa');
  add(predek, 'div', '♥\n2026', 'znamka'); add(predek, 'div', 'SILVESTR\n31. 12.', 'razitko');

  let chyceno = false, t0, s = 0, last;
  const alive = () => env.isConnected && hint.isConnected && ov.classList.contains('on');
  const let_ = now => {
    if (!alive()) return env.remove();
    if (chyceno) return;
    t0 ??= now; const dt = Math.min(50, now - (last ?? now)); last = now;
    const sec = (now - t0) / 1000;
    s += dt / 1000 * (sec > 20 ? .5 : 1); // po chvíli zpomalí, aby šel chytit
    const prilet = Math.max(0, 1 - sec / 4) ** 2;
    const X = innerWidth / 2 + Math.sin(s * .6) * Math.max(0, innerWidth / 2 - env.offsetWidth / 2 - 14) - prilet * innerWidth;
    const Y = innerHeight / 2 + Math.sin(s * .95 + 1) * innerHeight * .28;
    env.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%) rotate(${Math.sin(s * 1.7) * 12}deg)`;
    requestAnimationFrame(let_);
  };
  requestAnimationFrame(let_);

  const chyt = () => {
    if (chyceno) return otevri();
    chyceno = true; env.classList.add('chycena'); hint.textContent = 'Máš ho!';
    env.style.transform = `translate(${innerWidth / 2}px,${innerHeight / 2}px) translate(-50%,-50%) scale(1.04)`;
    burst(innerWidth / 2, innerHeight / 3);
    setTimeout(() => { if (alive()) { env.classList.add('otocena'); hint.textContent = 'Rozlom pečeť'; } }, 1800);
  };
  let otevira = false;
  const otevri = () => {
    if (otevira || !env.classList.contains('otocena')) return;
    otevira = true; env.classList.add('otevrena'); hint.textContent = '';
    setTimeout(() => env.classList.add('pryc'), 3000);
    setTimeout(() => { if (!alive()) return env.remove(); env.remove(); dopis(); }, 4100);
  };
  env.onpointerdown = chyt;
  env.onkeydown = e => { if (e.key === 'Enter') chyt(); };
}
function platky(kolik) {
  for (let i = 0; i < kolik / 2; i++) {
    const s = add(ov, 'span', ['🌸','♥','✨','🌹'][i % 4], 'platek');
    s.style.left = rnd(0, 92) + '%'; s.style.color = '#ff6f9c'; s.style.fontSize = rnd(14, 26) + 'px';
    s.style.animationDuration = rnd(6, 11) + 's'; s.style.animationDelay = rnd(0, 4) + 's';
    s.onanimationend = () => s.remove();
  }
}
function dopis() {
  header(''); paper.className = 'paper bare'; paper.firstChild.remove();
  const list = add(paper, 'article', '', 'list'), nav = add(paper, 'div', '', 'listovani');
  const zpet = add(nav, 'button', '‹ Předchozí'), dal = add(nav, 'button', 'Otočit list ›');
  add(paper, 'button', 'Zpět na mapu').onclick = map;
  let n = 0;
  const ukaz = () => {
    const [nadpis, txt, fotky] = DOPIS[n], posledni = n === DOPIS.length - 1;
    list.innerHTML = '';
    const hlava = add(list, 'header');
    add(hlava, 'div', 'J ♥ J', 'monogram'); add(hlava, 'div', 'Na Silvestra 2026', 'datum');
    add(list, 'h3', nadpis); add(list, 'div', '❦', 'ozdoba');
    const [telo, podpis] = txt.split('\n\nTvoje Jituš');
    for (const odstavec of telo.split('\n\n')) {
      const vety = odstavec.split(/(?<=[.!?] )/);
      for (let i = 0; i < vety.length; i += 3) add(list, 'p', vety.slice(i, i + 3).join('').trim());
    }
    if (podpis !== undefined) add(list, 'div', 'Tvoje Jituš' + podpis, 'podpis');
    const k = add(list, 'div', '', 'foto');
    for (const num of fotky) { const im = add(k, 'img'); im.alt = 'naše fotka'; im.onerror = () => im.remove(); im.src = `fotky/${num}.jpg`; }
    if (posledni) {
      add(list, 'div', `Od mojí první zprávy uběhlo ${Math.floor((Date.now() - new Date(2026, 7, 25)) / 86400000)} dní. A těším se na každý další.`, 'dni');
      add(list, 'div', 'J', 'peceticka'); platky(30);
      for (let i = 0; i < 6; i++) setTimeout(() => burst(rnd(0, innerWidth), rnd(40, innerHeight / 2)), i * 500);
    }
    add(list, 'footer', `${n + 1} / ${DOPIS.length}`);
    zpet.disabled = !n; dal.disabled = posledni; ov.scrollTop = 0;
  };
  let toci = false;
  const otoc = async smer => {
    if (toci) return; toci = true;
    list.style.minHeight = list.offsetHeight + 'px';
    const ven = list.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:`translateX(${-smer * 40}px) rotate(${-smer * 2}deg)` }], { duration:450, easing:'ease-in', fill:'forwards' });
    await ven.finished; n += smer; ukaz(); ven.cancel();
    list.style.minHeight = '';
    await list.animate([{ opacity:0, transform:`translateX(${smer * 40}px) rotate(${smer * 2}deg)` }, { opacity:1, transform:'none' }], { duration:700, easing:'cubic-bezier(.2,.7,.2,1)' }).finished;
    toci = false;
  };
  for (const [, , fotky] of DOPIS) for (const num of fotky) new Image().src = `fotky/${num}.jpg`;
  zpet.onclick = () => otoc(-1); dal.onclick = () => otoc(1);
  ukaz();
}
function play(i) {
  const [name, make] = MISE[i];
  header(name); paper.className = 'paper noc'; parts = []; tema = i;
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
  // telefon na šířku = široká hrací plocha
  const W = innerWidth > innerHeight && innerHeight < 600 ? 640 : 320, dx = (W - 320) / 2;
  cv.width = W * 2; cv.height = 720; const ctx = cv.getContext('2d'); c = ctx;
  const zadni = document.createElement('canvas'); zadni.width = 640; zadni.height = 720;
  const zctx = zadni.getContext('2d'); zctx.scale(2, 2);
  hraje = i;
  let won = false;
  const g = make(() => {
    if (won) return; won = true; hraje = null; done.push(i);
    if (!admin) try { localStorage.setItem('mise3', JSON.stringify(done)); } catch {}
    spark(160, 180, '#ffd58a', 60, 4);
    setTimeout(() => { reveal(); burst(innerWidth / 2, innerHeight / 3); pol.scrollIntoView({ behavior:'smooth', block:'center' }); if (done.length >= 12) { zaverTlacitko(); setTimeout(() => { if (pol.isConnected && ov.classList.contains('on')) { close(); zaver({ zkouska:admin && !ulozeno(11) }); } }, 7000); } }, 700);
  });
  const pos = e => { const r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * W / r.width - dx, y:(e.clientY - r.top) * 360 / r.height }; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); g.down?.(pos(e)); };
  cv.onpointermove = e => g.move?.(pos(e));
  cv.onpointerup = cv.onpointercancel = () => g.up?.();
  cv.oncontextmenu = e => e.preventDefault();
  const loop = t => {
    c = zctx; scene(t); c = ctx;
    ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.drawImage(zadni, dx, 0, 320, 360);
    if (dx) {   // po stranách pokračuje nebe a zrcadlí se jen město s vodou, ať nejsou dva měsíce
      ctx.drawImage(zadni, 0, 0, 4, 300, 0, 0, dx + 1, 150); ctx.drawImage(zadni, 636, 0, 4, 300, dx + 319, 0, dx + 1, 150);
      for (const kraj of [dx, dx + 640]) { ctx.save(); ctx.translate(kraj, 0); ctx.scale(-1, 1); ctx.drawImage(zadni, 0, 300, 640, 420, 0, 150, 320, 210); ctx.restore(); }
      for (let n = 0; n < 60; n++) { ctx.globalAlpha = .4 + .4 * Math.sin(t / 700 + n); ctx.fillStyle = '#fff'; ctx.fillRect((n % 2 ? dx + 320 : 0) + (n * 37) % dx, (n * 29) % 145, 1, 1); }
      ctx.globalAlpha = 1;
    }
    ctx.translate(dx, 0);
    g.draw(t);
    parts = parts.filter(p => (p.a -= .02) > 0);
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (const p of parts) { p.x += p.vx; p.y += p.vy += .05; c.globalAlpha = p.a; c.strokeStyle = p.col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); c.stroke(); circle(p.x, p.y, 1.8, '#fff'); }
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1; raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}
let hraje = null;
// po otočení telefonu se rozehraná mise spustí znovu ve správném tvaru
matchMedia('(orientation: landscape)').addEventListener('change', () => setTimeout(() => {
  if (ov.classList.contains('on') && hraje !== null && paper.querySelector('canvas.game')) { cancelAnimationFrame(raf); play(hraje); }
}, 250));
add(document.head, 'style', `
@media(orientation:portrait) and (max-width:700px){.paper .play:has(canvas.game):before{content:'📱 ↻  Otoč telefon na šířku';display:block;padding:6px 14px;border:1px solid #d9b45a;border-radius:20px;color:#ffe9b0;font-size:1rem}}
@media(orientation:landscape) and (max-height:600px){
  .ov .paper.noc{width:96vw;max-width:none;height:auto;max-height:none;flex:none;padding:8px 10px;margin:6px auto}
  .ov .paper.noc h2{font-size:1.5rem;margin:0}.ov .paper.noc h2+*{margin-top:0}
  .paper .play{display:flex;flex-direction:column;align-items:center;gap:12px}
  .paper .play canvas.game{width:min(92vw,150vh)!important;height:auto!important;max-width:none!important;max-height:none!important;aspect-ratio:16/9;flex:none;align-self:center}
  .paper .play .pol{width:200px;flex:none}
}`);
// fotka u hry má od hracího pole odstup, aby se nepřekrývaly
add(document.head, 'style', `.ov .paper .play{gap:48px}.ov .paper .play .pol{margin:14px auto 8px;flex-shrink:0}`);
// rozbalená mapa na starém pergamenu
add(document.head, 'style', `.ov .paper .mapa{background:#e8d09c;border:6px double #8a6414;box-shadow:0 18px 40px #000c}
.ov .paper .mapa .tag{background:linear-gradient(#fff8e4,#f1dba8);color:#4a2c14;border:1px solid #7a5223;outline:1px solid #7a522377;box-shadow:0 4px 8px #3a1f0866;text-shadow:none}
.ov .paper .mapa .tag b{color:#6e1a2c}.ov .paper .mapa .tag div,.ov .paper .mapa .tag small{color:#4a2c14}
.ov .paper .mapa .tag.got{background:linear-gradient(#fff3c4,#e8c56a)}
.ov .paper .mapa>:not(canvas):not(.pin):not(.tag){display:none}`);
const close = () => { cancelAnimationFrame(raf); ov.classList.remove('on'); };
const open = () => { map(); ov.classList.add('on'); };
const btn = add(document.body, 'button', 'Mapa (M)'); btn.id = 'mapBtn'; btn.onclick = open;
// mapa se zpřístupní až po „Začít naši misi“
let zacali = false;
try { zacali = !!localStorage.getItem('zacali3'); } catch {}
btn.hidden = !zacali;
add(document.head, 'style', `.uvod{list-style:none;text-align:left;max-width:420px;margin:14px auto;font-size:1.2rem}.uvod li{padding:9px 12px;margin:7px 0;border:1px solid #e8c47466;border-radius:12px;background:#ffffff0d;animation:rise .6s backwards}#mapBtn[hidden]{display:none}`);
document.getElementById('start').addEventListener('click', () => {
  ov.classList.add('on'); header('Vítej v našem příběhu'); paper.className = 'paper noc';
  add(paper, 'p', 'Josífku, tohle dobrodružství jsem připravila jen pro tebe. Čeká tě:');
  const ul = add(paper, 'ul', '', 'uvod');
  ['🗺️ Pohádková mapa, kterou budeš postupně odkrývat', '⭐ Úrovně a odměny za každý úspěch', '🎯 Dvanáct misí s úkoly, každou hodinu od 12:00 jedna', '📸 Naše společné vzpomínky', '🤫 Překvapení a tajné kapitoly', '🎁 A na úplném konci něco výjimečného']
    .forEach((t, n) => add(ul, 'li', t).style.animationDelay = .3 + n * .35 + 's');
  add(paper, 'button', 'Začít naši misi').onclick = () => {
    map();
  };
});
addEventListener('keydown', e => { if (e.code === 'KeyM' && zacali) ov.classList.contains('on') ? close() : open(); if (e.code === 'Escape') close(); });
setInterval(update, 1000);
})();
