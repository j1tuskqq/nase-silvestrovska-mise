// ========== TADY SI UPRAVUJ (fotky dej do složky fotky/) ==========
const OSA = [
  { datum:'25. 8. 2026', nazev:'Naše první zpráva', fotka:'fotky/osa1.jpg', duvody:['Doplň 1. důvod','Doplň 2. důvod','Doplň 3. důvod'] },
  { datum:'doplň datum', nazev:'První setkání a první objetí', fotka:'fotky/osa2.jpg', duvody:['Doplň 1. důvod','Doplň 2. důvod','Doplň 3. důvod'] },
  { datum:'16. 9. 2026', nazev:'Naše první pusa', fotka:'fotky/osa3.jpg', duvody:['Doplň 1. důvod','Doplň 2. důvod','Doplň 3. důvod'] },
  { datum:'30. 9. 2026', nazev:'Oficiálně spolu', fotka:'fotky/osa4.jpg', duvody:['Doplň 1. důvod','Doplň 2. důvod','Doplň 3. důvod'] },
  { datum:'31. 12. 2026', nazev:'Náš první Silvestr', fotka:'fotky/osa5.jpg', duvody:['Doplň 1. důvod','Doplň 2. důvod','Doplň 3. důvod'] }
];
const ZAVERECNY_NAPIS = 'Možná jsme jen dvě malá světýlka v nekonečném vesmíru, ale já jsem moc ráda, že právě ta naše se potkala. Věřím, že jsme si byli souzeni. ❤️';
// =================================================================
(() => {
  const nahled = location.hash === '#zaver';   // zkouška: nic se neukládá
  let stav = { start:false, otocene:[], truhla:false, konec:false };
  try { if (!nahled) Object.assign(stav, JSON.parse(localStorage.getItem('zaver'))); } catch {}
  const uloz = () => { if (!nahled) try { localStorage.setItem('zaver', JSON.stringify(stav)); } catch {} };
  const E = (p, tag, cls = '', text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; p.append(e); return e; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  document.head.insertAdjacentHTML('beforeend', `<style>
#zv{position:fixed;inset:0;z-index:100;overflow-y:auto;overflow-x:hidden;background:radial-gradient(ellipse at 50% 20%,#14265a,#050a24 60%,#01030c);color:#fff1d0;font-family:'Cormorant Garamond',serif;text-align:center;animation:zvin 2.5s ease}
@keyframes zvin{from{opacity:0;clip-path:circle(0 at 50% 50%)}to{clip-path:circle(150% at 50% 50%)}}
#zv canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#zv .obsah{position:relative;min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;padding:20px 0;transition:opacity 1.5s}
#zv h2{font:400 clamp(2rem,8vw,3.4rem) 'Great Vibes',cursive;color:#ffe2a0;text-shadow:0 0 20px #f5b45a}
#zv .osa{flex:none;display:flex;gap:28px;overflow-x:auto;width:100%;padding:20px 8vw;scroll-snap-type:x mandatory;align-items:flex-start}
#zv .bod{position:relative;flex:none;width:min(220px,64vw);scroll-snap-align:center;animation:vyjet 1s ease both}
#zv .bod:before{content:'';position:absolute;top:13px;left:-28px;right:0;height:2px;background:linear-gradient(90deg,#d9a43c,#fff2b8,#d9a43c);box-shadow:0 0 10px #ffd468;transform-origin:left;animation:cara 1s ease both;animation-delay:inherit}
@keyframes cara{from{transform:scaleX(0)}}@keyframes vyjet{from{opacity:0;transform:translateY(30px) scale(.9)}}
#zv .tecka{position:relative;width:28px;height:28px;margin:auto;color:#ffe9a8;font-size:26px;line-height:28px;text-shadow:0 0 14px #ffd468}
#zv .fkarta{width:100%;height:min(270px,46vh);margin-top:10px;perspective:1000px;border:0;background:none;padding:0;box-shadow:none;cursor:pointer;color:inherit}
#zv .vnitrek{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.4,.1,.2,1)}
#zv .fkarta.ot .vnitrek{transform:rotateY(180deg)}
#zv .strana{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:3px solid #e8c474;border-radius:14px;overflow:hidden;background:#141c48;display:flex;flex-direction:column;justify-content:center;box-shadow:0 0 22px #f5b45a55}
#zv .strana img{width:100%;height:100%;object-fit:cover}
#zv .rub{transform:rotateY(180deg);background:linear-gradient(#fff8e6,#ecd29a);color:#5a1830;font:600 1.05rem 'Cormorant Garamond',serif;padding:10px;gap:10px;overflow:auto}
#zv b{display:block;font:700 1.1rem Cinzel,serif;color:#ffd98a}
#zv .truhla{align-self:center;flex:none;scroll-snap-align:center;width:170px;height:150px;position:relative;border:0;background:none;box-shadow:none;cursor:pointer;margin-right:8vw}
#zv .telo,#zv .viko{position:absolute;left:10px;right:10px;border:4px solid #e3b450;background:repeating-linear-gradient(90deg,#6b3415 0 22px,#4a210c 22px 25px);box-shadow:inset 0 0 18px #000a}
#zv .telo{bottom:8px;height:70px;border-radius:6px 6px 14px 14px}
#zv .viko{bottom:76px;height:48px;border-radius:70px 70px 4px 4px;transform-origin:top;transition:transform 1.4s,bottom 1.4s}
#zv .zamek{position:absolute;left:66px;bottom:52px;width:38px;height:40px;display:grid;place-items:center;background:linear-gradient(#ffe9a8,#b9801f);border-radius:8px;font-size:20px;z-index:2}
#zv .truhla.odemcena{animation:zar 1.8s ease-in-out infinite}@keyframes zar{50%{filter:drop-shadow(0 0 26px #ffd468) brightness(1.25)}}
#zv .truhla.otevrena .viko{bottom:122px;transform:perspective(300px) rotateX(55deg)}
#zv .btn{font:700 1rem Cinzel,serif;padding:11px 24px;border-radius:30px;border:1px solid #ffe7bd;background:linear-gradient(#ffe0a6,#d99a45);color:#1b1003;cursor:pointer}
#zv .dopisek{position:fixed;left:50%;top:45%;z-index:3;font-size:5rem;border:0;background:none;box-shadow:none;cursor:pointer;animation:vylet 2s ease both,plout 2.4s 2s ease-in-out infinite;translate:-50% -50%}
@keyframes vylet{from{transform:translateY(35vh) scale(.1);opacity:0}}@keyframes plout{25%{transform:translate(18vw,-8vh) rotate(9deg)}75%{transform:translate(-18vw,6vh) rotate(-9deg)}}
#zv .pergamen{position:relative;z-index:4;width:min(600px,92vw);max-height:74vh;overflow:auto;padding:26px 22px;border-radius:8px;background:radial-gradient(#fffaea,#efdaa8 75%,#cfa862);color:#2b1c4a;text-align:left;font:500 1.35rem/1.4 Caveat,'Cormorant Garamond',cursive;white-space:pre-line;box-shadow:inset 0 0 0 2px #7a1f36,0 0 40px #ffd46888;animation:rozbal 1.4s ease both}
@keyframes rozbal{from{transform:scaleY(.04);opacity:0}}
#zv .pergamen h3{text-align:center;color:#7a1f36;margin-top:14px}
#zv .napis{max-width:32ch;font:italic 600 clamp(1.2rem,5vw,1.7rem) 'Cormorant Garamond',serif;padding:0 18px;margin-top:38vh;text-shadow:0 0 12px #000,0 0 18px #f5b45a;animation:vyjet 3s ease both}
</style>`);
  let zv, obsah, cv, x, W, H, raf, faze = 'klid', t0 = 0, jisk = [], rakety = [], dalsi = 0;
  const hvezdy = Array.from({length:220}, () => [Math.random(), Math.random(), rnd(.3, 1.6), rnd(0, 7)]);
  const souhv = [[[.08,.12],[.16,.08],[.22,.17],[.3,.13]], [[.68,.1],[.74,.18],[.84,.14],[.9,.24],[.82,.28]], [[.1,.78],[.18,.86],[.27,.8]]];
  const J = [[.4,0],[.7,0],[1,0],[.72,.3],[.7,.62],[.55,.9],[.3,1],[.05,.82]];

  function ohnostroj(px, py) {
    const typ = Math.random(), n = W < 600 ? 110 : 180;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283, v = typ < .2 ? 1 : Math.sqrt(Math.random()) * 1.1;
      let vx = Math.cos(a) * v * 4, vy = Math.sin(a) * v * 4;
      if (typ < .2) { vx = Math.sin(a) ** 3 * 4; vy = -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)) / 4; }   // srdce
      const vrba = typ > .65;
      jisk.push({ x:px, y:py, vx, vy, a:rnd(.8, 1.2), dv:vrba ? .006 : .012, g:vrba ? .045 : .025, barva:typ < .2 && i % 2 ? '#ff9ab8' : `hsl(${rnd(36, 52)},100%,${rnd(60, 88)}%)` });
    }
  }
  function kresli(t) {
    raf = requestAnimationFrame(kresli);
    if (faze === 'ohen') { x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }   // dlouhé zlaté stopy
    else { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); }
    for (const [a, b, r, p] of hvezdy) { x.globalAlpha = .55 + .45 * Math.sin(t / 700 + p); x.fillStyle = '#fff6e0'; x.fillRect(a * W, b * H, r, r); }
    const cara = (body, podil, col, r) => { const k = podil * (body.length - 1); x.strokeStyle = col; x.lineWidth = 1.2; x.beginPath(); x.moveTo(...body[0]);
      for (let i = 1; i <= Math.ceil(k) && i < body.length; i++) { const f = Math.min(1, k - i + 1), [a, b] = body[i - 1], [c, d] = body[i]; x.lineTo(a + (c - a) * f, b + (d - b) * f); } x.stroke();
      body.forEach(([a, b], i) => { if (i > k + .5) return; x.shadowColor = '#ffd468'; x.shadowBlur = 16; x.fillStyle = col; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.shadowBlur = 0; }); };
    x.globalAlpha = .45; souhv.forEach(s => cara(s.map(([a, b]) => [a * W, b * H]), 1, '#a9c4ff', 2));
    x.globalAlpha = 1;
    const cas = (t - t0) / 1000;
    if (faze === 'ohen') {
      if (cas < 24 && t > dalsi) { rakety.push({ x:rnd(.15, .85) * W, y:H, cil:rnd(.14, .5) * H }); if (cas > 17) rakety.push({ x:rnd(.1, .9) * W, y:H, cil:rnd(.1, .45) * H }); dalsi = t + (cas > 17 ? 380 : 850); }
      if (cas > 29) konec();
    }
    x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    rakety = rakety.filter(r => { r.y -= 10; x.strokeStyle = '#ffd98a'; x.lineWidth = 2; x.beginPath(); x.moveTo(r.x, r.y); x.lineTo(r.x, r.y + 34); x.stroke(); if (r.y > r.cil) return true; ohnostroj(r.x, r.y); return false; });
    jisk = jisk.filter(p => (p.a -= p.dv) > 0);
    for (const p of jisk) { p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + p.g; x.globalAlpha = Math.min(1, p.a) * (p.a < .35 && Math.random() < .4 ? .2 : 1);
      x.strokeStyle = p.barva; x.lineWidth = 1.8; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 6, p.y - p.vy * 6); x.stroke(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (faze === 'jj') {
      const s = Math.min(W * .2, H * .18), y = H * .16, k = Math.min(1, cas / 6);
      [W / 2 - s * 1.7, W / 2 + s * .7].forEach(px => cara(J.map(([a, b]) => [px + a * s, y + b * s * 1.5]), k, '#ffe9a8', 3));
      x.fillStyle = `rgba(255,154,184,${k})`; x.font = `${s * .6}px serif`; x.textAlign = 'center'; x.fillText('♥', W / 2, y + s);
    }
  }
  const novy = () => { obsah.innerHTML = ''; zv.scrollTop = 0; };
  const zavri = () => { cancelAnimationFrame(raf); zv.remove(); zv = null; };
  function konec() {
    faze = 'jj'; t0 = performance.now(); stav.konec = true; uloz(); novy();
    E(obsah, 'p', 'napis', ZAVERECNY_NAPIS);
    E(obsah, 'button', 'btn', 'Vrátit se k naší ose').onclick = osa;
    E(obsah, 'button', 'btn', 'Ohňostroj znovu').onclick = finalniShow;
    E(obsah, 'button', 'btn', 'Zpět do hry').onclick = zavri;
  }
  function finalniShow() { novy(); faze = 'ohen'; t0 = performance.now(); dalsi = 0; }
  function dopis() {
    novy();
    const p = E(obsah, 'article', 'pergamen');
    for (const [nadpis, text] of DOPIS) { E(p, 'h3', '', nadpis); E(p, 'div', '', text); }
    E(obsah, 'button', 'btn', 'Schovat dopis').onclick = () => { obsah.style.opacity = 0; setTimeout(() => { obsah.style.opacity = 1; finalniShow(); }, 1500); };
  }
  function osa() {
    faze = 'klid'; novy();
    E(obsah, 'h2', '', 'Naše společná cesta časem');
    const info = E(obsah, 'p'), rada = E(obsah, 'div', 'osa');
    let truhla;
    const obnov = () => {
      const hotovo = OSA.every((_, i) => stav.otocene.includes(i));
      info.textContent = hotovo ? 'Truhla se odemkla. Otevři ji! →' : `Otoč všechny fotky (${stav.otocene.length}/${OSA.length}) a posuň se po ose →`;
      truhla.classList.toggle('odemcena', hotovo); truhla.querySelector('.zamek').textContent = hotovo ? '🔓' : '🔒';
    };
    OSA.forEach((u, i) => {
      const b = E(rada, 'div', 'bod'); b.style.animationDelay = i * .6 + 's';
      E(b, 'div', 'tecka', '✦'); E(b, 'b', '', u.datum); E(b, 'div', '', u.nazev);
      const k = E(b, 'button', 'fkarta'), v = E(k, 'div', 'vnitrek'), pred = E(v, 'div', 'strana'), zad = E(v, 'div', 'strana rub');
      const img = E(pred, 'img'); img.alt = u.nazev; img.src = u.fotka; img.onerror = () => { img.remove(); pred.textContent = '♥ ' + u.fotka; };
      u.duvody.forEach(d => E(zad, 'div', '', '♥ ' + d));
      k.onclick = () => { k.classList.toggle('ot'); if (!stav.otocene.includes(i)) { stav.otocene.push(i); uloz(); obnov(); } };
    });
    truhla = E(rada, 'button', 'truhla'); truhla.setAttribute('aria-label', 'Truhla');
    E(truhla, 'div', 'viko'); E(truhla, 'div', 'telo'); E(truhla, 'div', 'zamek');
    truhla.onclick = () => {
      if (!truhla.classList.contains('odemcena')) { truhla.animate([{ translate:'-8px' }, { translate:'8px' }, { translate:'0' }], 350); return; }
      if (truhla.classList.contains('otevrena')) return;
      truhla.classList.add('otevrena'); truhla.querySelector('.zamek').remove(); stav.truhla = true; uloz(); info.textContent = 'Chyť dopis!';
      setTimeout(() => { if (!truhla.isConnected) return; const d = E(obsah, 'button', 'dopisek', '💌'); d.setAttribute('aria-label', 'Chytit dopis'); d.onclick = dopis; }, 900);
    };
    if (stav.konec) E(obsah, 'button', 'btn', 'Na souhvězdí J + J').onclick = konec;
    E(obsah, 'button', 'btn', 'Zpět do hry').onclick = zavri;
    obnov();
  }
  window.zaver = () => {
    if (zv) return;
    stav.start = true; uloz();
    zv = E(document.body, 'div'); zv.id = 'zv'; cv = E(zv, 'canvas'); obsah = E(zv, 'div', 'obsah'); x = cv.getContext('2d');
    const rozmer = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    rozmer(); addEventListener('resize', rozmer);
    stav.konec ? konec() : osa(); raf = requestAnimationFrame(kresli);
  };
  addEventListener('keydown', e => { if (zv && (e.code === 'KeyM' || e.code === 'Escape')) e.stopImmediatePropagation(); }, true);
  if (nahled) zaver();
})();
