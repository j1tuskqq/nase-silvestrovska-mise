// ========== ZÁVĚREČNÁ KAPITOLA ==========
// Texty a fotky se upravují v zaver-nastaveni.js, dopis v script.js (DOPIS).
// Zkouška bez ukládání postupu: otevři index.html#zaver
(() => {
  const KLIC = 'zaver3';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const E = (rodic, tag, cls = '', text = '') => {
    const e = document.createElement(tag); e.className = cls; e.textContent = text;
    if (tag === 'button') e.type = 'button';
    rodic.append(e); return e;
  };
  const nacti = () => {
    const s = { zacato:false, otocene:[], truhla:false, dopis:false, konec:false };
    try { Object.assign(s, JSON.parse(localStorage.getItem(KLIC))); } catch {}
    return s;
  };
  const klid = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let stav, zkouska = false, zv = null, scena, obsah, raf, casovace = [], pozorovatele = [];
  let W, H, dpr, faze = 'klid', cas = 0, minule = 0, minuleSvitek = 0, rozvrh = [], letic = null, vznikle = [], padaji = [], slab = 1;
  let nebe, n, ohen, o, zem, z, hvezdy, pozadiNebe, jiskry = [], rakety = [], lupinky = [], padajici = null, zar = 0;
  const par = new Image(); par.src = 'my.png';

  const uloz = () => { if (!zkouska) try { localStorage.setItem(KLIC, JSON.stringify(stav)); } catch {} };
  const za = (ms, f) => { const id = setTimeout(f, ms); casovace.push(id); return id; };
  const uklid = () => {
    casovace.forEach(clearTimeout); casovace = [];
    pozorovatele.forEach(p => p.disconnect()); pozorovatele = [];
    letic = null; zv?.classList.remove('z-leti');
    if (zv) zv.querySelectorAll('.z-svitek,.z-napoveda,.z-vrstva,.z-oznam').forEach(e => e.remove());
  };
  const stranka = () => {   // nová "stránka" uvnitř kapitoly
    uklid(); scena.innerHTML = ''; scena.scrollTop = 0; scena.classList.remove('z-pryc', 'z-odlet');
    obsah = E(scena, 'div', 'z-obsah'); return obsah;
  };

  // ------------------------------------------------ úvod kapitoly
  function uvod() {
    faze = 'klid'; stranka();
    const radky = [E(obsah, 'div', 'z-ozdoba', '✦ ♥ ✦'), E(obsah, 'h2', '', 'Poslední kapitola'),
      E(obsah, 'p', '', 'Všechny dveře se otevřely. Zbývá ten nejkrásnější příběh ze všech – ten náš.')];
    const b = E(obsah, 'button', 'z-zmacek'); b.setAttribute('aria-label', 'Zmuchlaný dopis'); radky.push(b);
    const rada = E(obsah, 'p', '', 'Poslední zmuchlaný dopis. Klepni na něj a rozbal ho.'); radky.push(rada);
    radky.forEach((e, i) => e.style.animationDelay = 1.2 + i * .7 + 's');
    let krok = 0;
    b.onclick = () => {
      if (krok >= 3) return;
      b.dataset.k = ++krok; const r = b.getBoundingClientRect(); trpyt(r.left + r.width / 2, r.top + r.height / 2, 30);
      if (krok < 3) return;
      b.textContent = 'Náš příběh začal 25. 8. 2026…\n\nJdeme na časovou osu našich vzpomínek ✨'; rada.textContent = '';
      stav.zacato = true; uloz(); za(3500, () => plynule(osa));
    };
  }
  function plynule(dalsi) { uklid(); scena.classList.add('z-pryc'); za(800, dalsi); }

  // ------------------------------------------------ časová osa a truhla
  const klic = u => u.fotka + '|' + u.nazev;
  const hotovo = () => ZAVER_OSA.every(u => stav.otocene.includes(klic(u)));

  function osa() {
    faze = 'klid'; zv.classList.remove('z-final', 'z-show'); stranka();
    E(obsah, 'h2', '', 'Naše cesta časem');
    const info = E(obsah, 'p', 'z-hlavicka-mala'), srdicka = E(obsah, 'div', 'z-srdicka');
    const obal = E(obsah, 'div', 'z-osaobal'), pas = E(obal, 'div', 'z-osa');
    let truhla, poradi = 0, volno = performance.now() + 500, odemceno = false;

    const oznam = text => {
      zv.querySelector('.z-oznam')?.remove();
      if (!text) return;
      const b = E(zv, 'button', 'z-btn z-oznam', text);
      b.onclick = () => { b.remove(); truhla.scrollIntoView({ behavior:'smooth', inline:'center', block:'nearest' }); };
    };
    const videtTruhlu = () => { const r = truhla.getBoundingClientRect(); return r.left >= -20 && r.right <= innerWidth + 20; };
    const odemkni = () => {   // zámek se zachvěje a spadne
      if (odemceno || !hotovo() || !videtTruhlu()) return;
      odemceno = true; oznam('');
      truhla.classList.add('z-odemcena', 'z-odemykam');
      za(1800, () => { truhla.classList.remove('z-odemykam'); const r = truhla.getBoundingClientRect(); trpyt(r.left + r.width / 2, r.top + r.height * .55, 60); });
    };
    const obnov = () => {
      const kolik = ZAVER_OSA.filter(u => stav.otocene.includes(klic(u))).length;
      srdicka.innerHTML = ''; ZAVER_OSA.forEach((_, i) => E(srdicka, 'i', i < kolik ? 'z-ma' : '', '♥'));
      srdicka.setAttribute('aria-label', `Otočeno ${kolik} z ${ZAVER_OSA.length} fotek`);
      info.textContent = hotovo() ? 'Truhla na konci naší cesty se odemkla.' : `Otoč všechny fotky a odemkni truhlu (${kolik} z ${ZAVER_OSA.length})`;
    };

    const pozor = new IntersectionObserver(zaznamy => {
      for (const x of zaznamy) {
        if (!x.isIntersecting || x.target.dataset.v) continue;
        x.target.dataset.v = 1;
        const ted = performance.now(); volno = Math.max(volno + (poradi++ ? 550 : 0), ted);
        za(volno - ted, () => x.target.classList.add('z-vidim'));
      }
    }, { root:pas, threshold:.3 });
    pozorovatele.push(pozor);

    ZAVER_OSA.forEach((u, i) => {
      const bod = E(pas, 'div', 'z-bod');
      E(bod, 'div', 'z-cara'); E(bod, 'div', 'z-uzel', '♥');
      const telo = E(bod, 'div', 'z-telo-bodu');
      E(telo, 'div', 'z-datum', u.datum || '✦ ✦ ✦'); E(telo, 'div', 'z-nazev', u.nazev);
      const k = E(telo, 'button', 'z-kartaf'), v = E(k, 'span', 'z-vnitrek');
      const lic = E(v, 'span', 'z-strana z-lic'), okno = E(lic, 'span', 'z-okno');
      E(lic, 'span', 'z-popisek', u.popisek || '');
      const rub = E(v, 'span', 'z-strana z-rub');
      E(rub, 'span', 'z-rubnadpis', 'Proč tě miluju');
      u.duvody.forEach(d => E(rub, 'span', 'z-duvod', d));
      const img = E(okno, 'img'); img.alt = u.nazev;
      img.onerror = () => { img.remove(); E(E(okno, 'span', 'z-chybi', '♥'), 'small', '', u.fotka); };
      img.src = u.fotka;
      const popis = () => {
        const ot = k.classList.contains('z-ot');
        k.setAttribute('aria-pressed', ot);
        k.setAttribute('aria-label', ot ? `${u.nazev}: ${u.duvody.join(' ')}` : `${u.nazev} – otočit fotku`);
        lic.setAttribute('aria-hidden', ot); rub.setAttribute('aria-hidden', !ot);
      };
      popis();
      if (stav.otocene.includes(klic(u))) k.classList.add('z-hotovo');
      k.onclick = () => {
        k.classList.toggle('z-ot'); popis();
        bod.scrollIntoView({ behavior:'smooth', inline:'center', block:'nearest' });
        const r = k.getBoundingClientRect(); trpyt(r.left + r.width / 2, r.top + r.height / 2, 24);
        if (stav.otocene.includes(klic(u))) return;
        stav.otocene.push(klic(u)); uloz(); k.classList.add('z-hotovo'); obnov();
        if (hotovo()) { if (videtTruhlu()) za(900, odemkni); else za(900, () => oznam('✨ Truhla se odemkla – jít k ní')); }
      };
      pozor.observe(bod);
    });

    const konecOsy = E(pas, 'div', 'z-bod z-konec');
    E(konecOsy, 'div', 'z-cara'); E(konecOsy, 'div', 'z-uzel', '★');
    const telo = E(konecOsy, 'div', 'z-telo-bodu');
    E(telo, 'div', 'z-datum', 'A na konci…'); E(telo, 'div', 'z-nazev', 'něco jen pro tebe');
    truhla = E(telo, 'button', 'z-truhla'); truhla.innerHTML = TRUHLA; truhla.setAttribute('aria-label', 'Pohádková truhla');
    pozor.observe(konecOsy);
    truhla.onclick = () => {
      if (!hotovo()) {
        truhla.classList.remove('z-ne'); void truhla.offsetWidth; truhla.classList.add('z-ne');
        info.textContent = 'Truhla je zamčená. Nejdřív otoč všechny fotky.';
        oznamKratce('Nejdřív otoč všechny fotky 🔒');
        return;
      }
      if (!odemceno) return odemkni();
      if (truhla.classList.contains('z-odemykam')) return;
      if (truhla.classList.contains('z-otevrena')) { if (!letic && !zv.querySelector('.z-svitek,.z-vrstva')) vypust(truhla); return; }
      truhla.classList.add('z-otevrena'); stav.truhla = true; uloz();
      const r = truhla.getBoundingClientRect(); trpyt(r.left + r.width / 2, r.top + r.height * .4, 90);
      za(1700, () => vypust(truhla));
    };
    const oznamKratce = text => {
      zv.querySelector('.z-oznam')?.remove();
      const b = E(zv, 'button', 'z-btn z-tichy z-oznam', text);
      za(2200, () => b.remove());
    };

    const sipka = (cls, znak, smer, popis) => {
      const b = E(obal, 'button', 'z-sipka ' + cls, znak); b.setAttribute('aria-label', popis);
      b.onclick = () => pas.scrollBy({ left: smer * pas.querySelector('.z-bod').offsetWidth, behavior:'smooth' });
    };
    sipka('z-l', '‹', -1, 'Dřívější vzpomínka'); sipka('z-p', '›', 1, 'Další vzpomínka');
    pas.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.target.closest('.z-rub')) { e.preventDefault(); pas.scrollLeft += e.deltaY; }
    }, { passive:false });
    pas.addEventListener('scroll', () => odemkni(), { passive:true });

    const tl = E(obsah, 'div', 'z-tlacitka');
    if (stav.konec) E(tl, 'button', 'z-btn', 'Na naše souhvězdí').onclick = () => plynule(final);
    E(tl, 'button', 'z-btn z-tichy', 'Zpět do hry').onclick = zavri;
    obnov();

    // návrat po obnovení stránky
    if (hotovo()) {
      if (stav.truhla) {
        odemceno = true; truhla.classList.add('z-odemcena', 'z-otevrena');
        za(100, () => truhla.scrollIntoView({ inline:'center', block:'nearest' }));
        if (!stav.dopis) za(1800, () => vypust(truhla));
      } else za(1500, () => { odemkni(); if (!odemceno) oznam('✨ Truhla se odemkla – jít k ní'); });
    }
  }

  // ------------------------------------------------ svitek letí z truhly
  function vypust(truhla) {
    if (!truhla.isConnected || zv.querySelector('.z-svitek,.z-vrstva')) return;
    zv.querySelector('.z-oznam')?.remove();
    zv.classList.add('z-leti');
    const napoveda = E(zv, 'div', 'z-napoveda', 'Chyť můj dopis!');
    const s = E(zv, 'button', 'z-svitek'); s.innerHTML = SVITEK; s.setAttribute('aria-label', 'Chytit dopis');
    const r = truhla.getBoundingClientRect();
    letic = { el:s, t:0, faze:0, x0:r.left + r.width / 2, y0:r.top + r.height / 2, x:0, y:0 };
    let chycen = false;
    const chyt = e => {
      e?.preventDefault();
      if (chycen) return; chycen = true;
      const { x, y } = letic; letic = null; napoveda.textContent = 'Máš ho ♥';
      trpyt(x, y, 110);
      s.animate([{ transform:s.style.transform }, { transform:`translate(${W / 2 - 75}px,${H / 2 - 48}px) rotate(0deg) scale(${Math.min(2.2, W / 190)})` }],
        { duration:900, easing:'cubic-bezier(.3,.8,.3,1)', fill:'forwards' });
      za(1400, () => { s.remove(); napoveda.remove(); zv.classList.remove('z-leti'); dopis(); });
    };
    s.onpointerdown = chyt; s.onclick = chyt;
  }
  function pohybSvitku(dt) {
    const L = letic; if (!L) return;
    L.t += dt;
    L.faze += dt * (L.t < 9 ? 1 : L.t < 18 ? .5 : .22);   // časem se unaví, aby šel chytit
    const rx = Math.max(0, W / 2 - 90), ry = Math.min(H * .26, H / 2 - 70);
    const cx = W / 2 + Math.sin(L.faze * .9) * rx, cy = H / 2 + Math.sin(L.faze * 1.5 + .6) * ry;
    const k = Math.min(1, L.t / 2.2), p = k * k * (3 - 2 * k);
    L.x = L.x0 + (cx - L.x0) * p;
    L.y = L.y0 + (cy - L.y0) * p - Math.sin(p * Math.PI) * H * .18;
    L.el.style.transform = `translate(${L.x - 75}px,${L.y - 48}px) rotate(${Math.sin(L.faze * 2.1) * 13}deg) scale(${.25 + .75 * p})`;
    if (Math.random() < .5) jiskry.push(castice(L.x + rnd(-50, 50), L.y + rnd(-20, 30), rnd(-15, 15), rnd(5, 35), rnd(.5, 1.1), 1, rnd(.6, 1.6), { g:20 }));
  }

  // ------------------------------------------------ dopis na pergamenu
  function dopis() {
    const vrstva = E(zv, 'div', 'z-vrstva'), perg = E(vrstva, 'div', 'z-pergamen');
    E(perg, 'div', 'z-valec'); const text = E(perg, 'div', 'z-text'); E(perg, 'div', 'z-valec');
    text.tabIndex = 0;
    for (const [nadpis, obsahTextu, fotky] of DOPIS) {
      E(text, 'h3', '', nadpis);
      const [telo, podpis] = obsahTextu.split('\n\nTvoje Jituš');
      E(text, 'div', '', telo);
      if (podpis !== undefined) E(text, 'div', 'z-podpis', 'Tvoje Jituš' + podpis);
      const k = E(text, 'div', 'z-fotky');
      for (const c of fotky || []) { const im = E(k, 'img'); im.alt = 'naše fotka'; im.onerror = () => im.remove(); im.src = `${c}.jpg`; }
    }
    const b = E(vrstva, 'button', 'z-btn', 'Schovat dopis');
    b.onclick = () => {
      b.disabled = true; vrstva.classList.add('z-pryc');
      const prechod = faze !== 'final';
      if (prechod) {   // dopis vzlétne, osa se rozplyne, z dopisu zbudou jiskry
        scena.classList.add('z-odlet');
        za(700, () => trpyt(W / 2, H * .3, 140));
        za(1200, () => trpyt(W / 2, H * .3, 60));
      }
      za(prechod ? 1800 : 1200, () => {
        vrstva.remove();
        if (faze === 'final') return;   // jen si ho četl znovu
        stav.dopis = true; uloz(); show();
      });
    };
  }

  // ------------------------------------------------ ohňostroj
  const BARVY = ['#ffd36b', '#fff0bd', '#ffb52e', '#ffc25c', '#ffdf9a', '#ffffff'];
  const ZARE = BARVY.map(b => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff'); g.addColorStop(.12, b); g.addColorStop(.4, b + '44'); g.addColorStop(1, b + '00');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c;
  });
  const castice = (x, y, vx, vy, zivot, b, r, dalsi) => Object.assign({ x, y, px:x, py:y, vx, vy, t:0, zivot, b, r, g:80, odpor:1.2 }, dalsi);
  const mer = () => Math.max(.5, Math.min(1.35, Math.min(W, H) / 650));
  const pocet = n => Math.round(n * (klid ? .45 : W < 700 ? .7 : 1));
  function trpyt(x, y, kolik) {
    for (let i = 0; i < pocet(kolik); i++) {
      const a = rnd(0, 6.283), v = rnd(30, 210);
      jiskry.push(castice(x, y, Math.cos(a) * v, Math.sin(a) * v - 30, rnd(.6, 1.5), Math.random() < .2 ? 4 : Math.random() * 3 | 0, rnd(.8, 2.2), { odpor:2.2, g:60, blik:1 }));
    }
  }
  // rozptyl po povrchu koule, ať výbuch vypadá prostorově
  const koule = () => { const u = rnd(-1, 1), a = rnd(0, 6.283), r = Math.sqrt(1 - u * u); return [Math.cos(a) * r, u]; };
  function vybuch(x, y, typ, vel = 1) {
    const s = mer() * vel, R = 250 * s, b = Math.random() * 3 | 0;
    const pridej = (vx, vy, zivot, barva, r, dalsi) => { if (jiskry.length < 4200) jiskry.push(castice(x, y, vx, vy, zivot, barva, r, dalsi)); };
    zar = Math.min(1, zar + .32 * vel);
    jiskry.push(castice(x, y, 0, 0, .35, 1, 55 * s, { zablesk:1, g:0 }));
    if (typ === 'pivonka' || typ === 'chryzantema') {
      const chr = typ === 'chryzantema';
      for (let i = 0; i < pocet(170); i++) { const [a, c] = koule(), v = R * 1.8 * rnd(.93, 1.05);
        pridej(a * v, c * v, rnd(1.5, 2.2), b, rnd(1.4, 2.4), { odpor:1.8, g:55, sype:chr ? .06 : 0, blik:!chr }); }
      for (let i = 0; i < pocet(60); i++) { const [a, c] = koule(), v = R * .8;
        pridej(a * v, c * v, rnd(1.1, 1.6), chr ? 4 : 1, 1.6, { odpor:1.8, g:45 }); }
    }
    if (typ === 'vrba') for (let i = 0; i < pocet(130); i++) { const [a, c] = koule(), v = R * 1.35 * rnd(.6, 1.05);
      pridej(a * v, c * v - 40 * s, rnd(3, 4.2), i % 4 ? 0 : 2, rnd(.9, 1.6), { odpor:1.35, g:75, sype:.11 }); }
    if (typ === 'palma') for (let j = 0; j < 9; j++) { const u = j / 9 * 6.283 + rnd(-.15, .15);
      for (let i = 0; i < pocet(9); i++) { const v = R * 1.7 * (.55 + i * .06);
        pridej(Math.cos(u) * v, Math.sin(u) * v * .75 - 90 * s, rnd(1.8, 2.5), 2, 2.8 - i * .1, { odpor:1.5, g:130, sype:.18 }); } }
    if (typ === 'prstenec') for (const [sklon, barva] of [[rnd(.2, .7), 0], [-rnd(.6, 1.2), 4]])
      for (let i = 0; i < pocet(80); i++) { const u = i / pocet(80) * 6.283, a = Math.cos(u), c = Math.sin(u) * .36, v = R * 1.8 * rnd(.9, 1.08);
        pridej((a * Math.cos(sklon) - c * Math.sin(sklon)) * v, (a * Math.sin(sklon) + c * Math.cos(sklon)) * v, rnd(1.5, 1.8), barva, 2.1, { odpor:1.9, g:35 }); }
    if (typ === 'srdce') for (const [mira, barva] of [[1, 4], [.72, 0]])
      for (let i = 0; i < pocet(120 * mira); i++) { const u = i / pocet(120 * mira) * 6.283, v = R * 1.9 * mira / 16;
        pridej(16 * Math.sin(u) ** 3 * v, -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * v, rnd(2.2, 2.6), barva, 2.4, { odpor:1.9, g:16, blik:1 }); }
    if (typ === 'kriz') for (let i = 0; i < pocet(34); i++) { const [a, c] = koule(), v = R * 1.6;
      pridej(a * v, c * v, rnd(.65, .85), 1, 2.4, { odpor:1.5, g:40, rozdel:1 }); }
    if (typ === 'praskani') for (let i = 0; i < pocet(150); i++) { const [a, c] = koule(), v = R * 1.6 * rnd(.3, 1.05);
      pridej(a * v, c * v, rnd(.8, 1.7), i % 3 ? 1 : 5, 1.3, { odpor:1.8, g:45, praska:1 }); }
  }
  const raketa = (x, y, typ, vel = 1) => rakety.push({ x0:W / 2 + (x * W - W / 2) * .55, x1:x * W, y1:y * H, t:0, d:rnd(1, 1.25), typ, vel, x:0, y:H * .86 });

  // scénář: [sekunda, x (0–1), výška (0 = nahoře), druh, velikost]
  function scenar() {
    const s = [[.15, .5, .3, 'pivonka', .9], [2.8, .24, .34, 'chryzantema', .85], [3.3, .76, .34, 'chryzantema', .85], [5.4, .5, .22, 'prstenec', 1.1]];
    const typy = ['pivonka', 'chryzantema', 'prstenec'];
    for (let i = 0; i < 7; i++) s.push([7.4 + i * .75, [.2, .74, .42, .84, .16, .62, .36][i], rnd(.16, .42), typy[i % 3], rnd(.7, .95)]);
    s.push([13.4, .5, .3, 'srdce', 1.15], [15.8, .2, .36, 'palma', 1], [16.2, .8, .36, 'palma', 1], [17.6, .5, .2, 'palma', 1.15],
      [19.4, .3, .24, 'vrba', 1], [20.6, .7, .2, 'vrba', 1], [22, .5, .16, 'vrba', 1.15],
      [24.4, .25, .3, 'kriz', .9], [24.9, .75, .28, 'kriz', .9], [25.6, .5, .18, 'praskani', 1],
      [27, .24, .32, 'srdce', .65], [27.4, .76, .32, 'srdce', .65]);
    const smes = ['pivonka', 'chryzantema', 'kriz', 'praskani', 'prstenec', 'palma'];
    for (let i = 0; i < 18; i++) s.push([29 + i * .26, rnd(.1, .9), rnd(.1, .46), smes[i % smes.length], rnd(.6, .9)]);
    s.push([34.4, .2, .22, 'vrba', 1.1], [34.5, .8, .22, 'vrba', 1.1], [34.7, .5, .12, 'vrba', 1.35], [35.6, .5, .32, 'srdce', 1.4]);
    return s;
  }
  function show() {
    stranka(); vznikle = []; slab = 1; faze = 'show'; cas = 0; zar = 0; rozvrh = scenar(); lupinky = [];
    zv.classList.remove('z-final'); zv.classList.add('z-show');
  }

  function pohybJisker(dt) {
    o.globalCompositeOperation = 'destination-out';
    o.fillStyle = `rgba(0,0,0,${1 - Math.pow(.8, dt * 60)})`; o.fillRect(0, 0, W, H);
    o.globalCompositeOperation = 'lighter'; o.lineCap = 'round';
    rakety = rakety.filter(r => {
      r.t += dt; const k = Math.min(1, r.t / r.d), p = 1 - (1 - k) ** 2.2, px = r.x, py = r.y;
      r.x = r.x0 + (r.x1 - r.x0) * p + Math.sin(r.t * 14) * (1 - k) * 2; r.y = H * .86 + (r.y1 - H * .86) * p;
      if (px) { o.strokeStyle = '#ffe3a0'; o.lineWidth = 2.2; o.beginPath(); o.moveTo(px, py); o.lineTo(r.x, r.y); o.stroke(); }
      o.drawImage(ZARE[1], r.x - 8, r.y - 8, 16, 16);
      if (Math.random() < .8) jiskry.push(castice(r.x, r.y, rnd(-22, 22), rnd(10, 70), rnd(.3, .7), 2, .9, { blik:1 }));
      if (k < 1) return true;
      vybuch(r.x, r.y, r.typ, r.vel); return false;
    });
    const nove = [];
    jiskry = jiskry.filter(p => {
      p.t += dt; const k = p.t / p.zivot;
      if (k >= 1) {
        if (p.rozdel) for (let i = 0; i < 4; i++) { const a = i * 1.571 + .6, v = 150 * mer();
          nove.push(castice(p.x, p.y, Math.cos(a) * v, Math.sin(a) * v, rnd(.6, .9), 0, 1.8, { odpor:2, g:50, blik:1 })); }
        return false;
      }
      if (p.zablesk) { o.globalAlpha = (1 - k) * .8; o.drawImage(ZARE[p.b], p.x - p.r * 2, p.y - p.r * 2, p.r * 4, p.r * 4); o.globalAlpha = 1; return true; }
      const brzda = Math.exp(-p.odpor * dt);
      if (faze === 'show' && cas > 29 && k > .6 && vznikle.length < 170 && Math.random() < .006) vznikle.push({ x:p.x, y:p.y, t:0, r:rnd(.8, 1.8) });
      p.px = p.x; p.py = p.y; (p.h ||= []).push(p.x, p.y); if (p.h.length > (p.sype ? 26 : 16)) p.h.splice(0, 2); p.vx *= brzda; p.vy = p.vy * brzda + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      let a = k < .6 ? 1 : (1 - k) / .4;
      if (p.blik && k > .55 && Math.random() < .35) a *= .15;
      if (p.praska && k > .65) {
        if (Math.random() < .12) { o.globalAlpha = 1; o.drawImage(ZARE[5], p.x - 7, p.y - 7, 14, 14); }
        a *= .2;
      }
      o.strokeStyle = BARVY[p.b];
      if (p.r > 1.2) { o.globalAlpha = a * .24; o.lineWidth = p.r * .75; o.beginPath(); for (let i = 0; i < p.h.length; i += 2) o.lineTo(p.h[i], p.h[i + 1]); o.lineTo(p.x, p.y); o.stroke(); }   // dlouhý ohon
      o.globalAlpha = a; o.lineWidth = p.r; o.beginPath(); o.moveTo(p.px, p.py); o.lineTo(p.x, p.y); o.stroke();
      const g = p.r * 4.2; o.globalAlpha = a * .85; o.drawImage(ZARE[p.b], p.x - g / 2, p.y - g / 2, g, g);
      o.globalAlpha = 1;
      if (p.sype && Math.random() < p.sype * dt * 60 && jiskry.length < 4200)
        nove.push(castice(p.x, p.y, rnd(-9, 9), rnd(0, 24), rnd(.4, 1), 1, .7, { g:30, blik:1 }));
      return true;
    });
    jiskry.push(...nove);
  }

  // ------------------------------------------------ noční obloha
  function hvezda(x, sx, sy, r, a) {
    x.globalAlpha = a; x.drawImage(ZARE[1], sx - r * 4, sy - r * 4, r * 8, r * 8);
    x.strokeStyle = '#fff6d8'; x.lineWidth = .8; x.beginPath();
    x.moveTo(sx - r * 4.5, sy); x.lineTo(sx + r * 4.5, sy); x.moveTo(sx, sy - r * 4.5); x.lineTo(sx, sy + r * 4.5); x.stroke(); x.globalAlpha = 1;
  }
  const SOUHVEZDI = [
    [[.05,.1],[.11,.07],[.16,.11],[.22,.1],[.24,.17],[.32,.18],[.31,.11],[.22,.1]],          // vůz
    [[.72,.07],[.77,.14],[.83,.09],[.89,.16],[.95,.11]],                                     // Kasiopeja
    [[.86,.6],[.9,.54],[.95,.57],[.93,.66],[.86,.74],[.79,.66],[.77,.57],[.82,.54],[.86,.6]], // srdce
    [[.06,.55],[.1,.64],[.05,.73],[.13,.8],[.2,.74]]
  ];
  function rozmer() {
    W = innerWidth; H = innerHeight; dpr = SLABY ? 1.25 : Math.min(devicePixelRatio || 1, W * H > 1500000 ? 1.5 : 2);
    for (const [c, x] of [[nebe, n], [ohen, o], [zem, z]]) { c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    pozadiNebe = document.createElement('canvas'); pozadiNebe.width = W * dpr; pozadiNebe.height = H * dpr;
    const p = pozadiNebe.getContext('2d'); p.scale(dpr, dpr);
    for (let i = 0; i < 70; i++) {   // mléčná dráha
      const k = i / 70, x = W * k * 1.2 - W * .1, y = H * (.75 - k * .6) + rnd(-50, 50), r = rnd(40, 110);
      const g = p.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 3 ? '#6f86e012' : '#b47fd010'); g.addColorStop(1, '#0000');
      p.fillStyle = g; p.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const kolik = Math.min(1100, W * H / 900);
    for (let i = 0; i < kolik; i++) {
      p.fillStyle = `rgba(${i % 5 ? '215,228,255' : '255,232,190'},${rnd(.15, .8)})`;
      const r = Math.random() ** 3 * 1.3 + .3; p.fillRect(rnd(0, W), i % 2 ? rnd(0, H) : H * (.75 - rnd(0, 1) * .6) + rnd(-60, 60), r, r);
    }
    hvezdy = Array.from({ length:Math.round(Math.min(130, W * H / 7000)) }, () => ({ x:rnd(0, W), y:rnd(0, H * .85), r:rnd(.6, 2), f:rnd(0, 6.3), v:rnd(.7, 2.2) }));
  }
  function kresliNebe(t) {
    n.clearRect(0, 0, W, H); n.drawImage(pozadiNebe, 0, 0, W, H);
    if (faze === 'show' || zar > .01) {   // obloha se rozzáří do zlata
      const sila = Math.min(1, cas / 6) * .1 + zar * .2;
      const g = n.createRadialGradient(W / 2, H * .3, 0, W / 2, H * .3, Math.max(W, H) * .8);
      g.addColorStop(0, `rgba(255,190,90,${sila})`); g.addColorStop(.6, `rgba(190,90,120,${sila * .5})`); g.addColorStop(1, 'rgba(255,190,90,0)');
      n.fillStyle = g; n.fillRect(0, 0, W, H);
    }
    for (const s of hvezdy) {
      const a = .35 + .65 * Math.abs(Math.sin(t / 1000 * s.v + s.f));
      if (s.r > 1.6) hvezda(n, s.x, s.y, s.r, a); else { n.globalAlpha = a; n.fillStyle = '#fff4d8'; n.fillRect(s.x, s.y, s.r, s.r); n.globalAlpha = 1; }
    }
    for (const s of vznikle) { s.t += SLABY ? 1 / 30 : 1 / 60; hvezda(n, s.x, s.y, s.r, Math.min(1, s.t / 2.5) * (.6 + .4 * Math.sin(t / 700 + s.x))); }
    n.save(); slab = faze === 'final' ? Math.max(0, slab - (SLABY ? .012 : .006)) : 1;
    for (const body of slab ? SOUHVEZDI : []) {
      n.globalAlpha = slab;
      n.strokeStyle = '#9db8ff33'; n.lineWidth = 1; n.beginPath(); body.forEach(([a, b]) => n.lineTo(a * W, b * H)); n.stroke();
      body.forEach(([a, b], i) => hvezda(n, a * W, b * H, 1.5, slab * (.5 + .35 * Math.sin(t / 900 + i))));
    }
    n.restore();
    if (!klid && padaji.length < 7 && Math.random() < .03) padaji.push({ x:rnd(W * .2, W * 1.3), y:rnd(0, H * .55), t:0 });
    padaji = padaji.filter(p => p.t < 1);
    for (const p of padaji) { p.t += 1 / 60; const x = p.x - p.t * 420, y = p.y + p.t * 180;
      const g = n.createLinearGradient(x, y, x + 110, y - 47); g.addColorStop(0, `rgba(255,245,210,${1 - p.t})`); g.addColorStop(1, '#0000');
      n.strokeStyle = g; n.lineWidth = 1.6; n.beginPath(); n.moveTo(x, y); n.lineTo(x + 110, y - 47); n.stroke();
    }
  }
  function kresliZem(t) {   // jezero s odrazem a my dva
    z.clearRect(0, 0, W, H);
    const hz = H * .86, v = H - hz;
    z.fillStyle = '#050b1f'; z.beginPath(); z.moveTo(0, hz);
    for (let x = 0; x <= W + 16; x += 16) z.lineTo(x, hz - 14 - Math.sin(x / 130) * 9 - Math.sin(x / 41) * 3);
    z.lineTo(W, hz); z.fill();
    const g = z.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#121c44'); g.addColorStop(1, '#02040e');
    z.fillStyle = g; z.fillRect(0, hz, W, v);
    for (let y = 0; y < v; y += 3) {
      z.globalAlpha = .5 * (1 - y / v);
      z.drawImage(ohen, 0, Math.max(0, hz - y * 4 - 3) * dpr, W * dpr, 3 * dpr, Math.sin(y * .4 + t / 320) * (1 + y * .06), hz + y, W, 3);
    }
    z.globalAlpha = 1;
    z.fillStyle = '#02040c'; z.beginPath(); z.moveTo(W / 2 - 90, H - 14); z.lineTo(W / 2 + 90, H - 14); z.lineTo(W / 2 + 150, H); z.lineTo(W / 2 - 150, H); z.fill();
    if (par.naturalWidth) {
      const vys = Math.min(H * (faze === 'final' ? .15 : .24), W * .55), sir = vys * par.naturalWidth / par.naturalHeight;
      z.save(); z.shadowColor = `rgba(255,205,120,${.5 + zar * .5})`; z.shadowBlur = 14;
      z.drawImage(par, W / 2 - sir / 2, H - 8 - vys, sir, vys); z.restore();
    }
  }
  function kresliLupinky(dt) {   // plovoucí srdíčka a lampionky během ohňostroje
    if (faze === 'show' && !klid && lupinky.length < 34 && Math.random() < dt * 3)
      lupinky.push({ x:rnd(0, W), y:H * .9, v:rnd(18, 46), f:rnd(0, 6), r:rnd(5, 11), lamp:Math.random() < .3 });
    lupinky = lupinky.filter(l => {
      l.y -= l.v * dt; l.f += dt; const x = l.x + Math.sin(l.f) * 18, a = Math.min(.85, (l.y - H * .08) / (H * .3));
      if (a <= 0) return false;
      o.globalCompositeOperation = 'source-over'; o.globalAlpha = a * .5;
      if (l.lamp) { o.drawImage(ZARE[2], x - l.r * 2, l.y - l.r * 2, l.r * 4, l.r * 4); o.fillStyle = '#ffd58a'; o.fillRect(x - l.r / 3, l.y - l.r / 2, l.r / 1.5, l.r); }
      else { o.fillStyle = '#ff8fb4'; o.font = `${l.r * 1.6}px serif`; o.textAlign = 'center'; o.fillText('♥', x, l.y); }
      o.globalAlpha = 1; o.globalCompositeOperation = 'lighter';
      return true;
    });
  }

  // ------------------------------------------------ souhvězdí J + J
  const J = { body:[[.12,0],[.56,0],[1,0],[.66,.46],[.66,.94],[.53,1.27],[.27,1.36],[.02,1.12]], cary:[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7]] };
  const PLUS = { body:[[0,.5],[.5,.5],[1,.5],[.5,0],[.5,1]], cary:[[0,1],[1,2],[3,1],[1,4]] };
  function kresliJJ(t) {
    const misto = obsah.querySelector('.z-misto'); if (!misto) return;
    const r = misto.getBoundingClientRect();
    const v = Math.min(r.height * .72, r.width * .9 / 2.25);   // výška písmene
    const sj = v / 1.36, sp = v * .24, mez = v * .2, celkem = sj * 2 + sp + mez * 2;
    const x0 = r.left + (r.width - celkem) / 2, y0 = r.top + (r.height - v) / 2;
    const casti = [[J, x0, y0, sj], [PLUS, x0 + sj + mez, y0 + v / 2 - sp / 2, sp], [J, x0 + sj + sp + mez * 2, y0, sj]];
    let i = 0;
    for (const [tvar, ox, oy, s] of casti) {
      const zacatek = i, P = tvar.body.map(([a, b]) => [ox + a * s, oy + b * s]);
      const stupen = k => Math.max(0, Math.min(1, (cas - 3 - (zacatek + k) * .3) / .8));
      for (const [a, b] of tvar.cary) {
        const k = stupen(Math.max(a, b)); if (!k) continue;
        const [ax, ay] = P[a], [bx, by] = P[b];
        for (const [sirka, barva] of [[6, '#ffd46822'], [1.6, '#ffe9aacc']]) {
          n.strokeStyle = barva; n.lineWidth = sirka; n.beginPath(); n.moveTo(ax, ay); n.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k); n.stroke();
        }
      }
      P.forEach(([x, y], k) => { const s2 = stupen(k); if (s2) hvezda(n, x, y, Math.max(2, v * .019) * (s2 + Math.sin(s2 * Math.PI)) * (1 + .12 * Math.sin(t / 500 + i + k)), s2); });
      i += tvar.body.length;
    }
  }

  function final() {
    stranka(); faze = 'final'; cas = 0; stav.konec = true; stav.dopis = true; uloz();
    zv.classList.remove('z-show'); zv.classList.add('z-final');
    E(obsah, 'div', 'z-misto').setAttribute('aria-label', 'Souhvězdí J plus J');
    const napis = E(obsah, 'div', 'z-napis');
    E(napis, 'strong', '', ZAVER_NAPIS); E(napis, 'small', '', ZAVER_PODNAPIS);
    const tl = E(obsah, 'div', 'z-tlacitka z-znovu');
    E(tl, 'button', 'z-btn z-tichy', 'Zahrát si náš příběh znovu').onclick = () => {
      if (!confirm('Opravdu začít znovu? Smaže se celý postup.')) return;
      if (!zkouska) try { ['mise3', KLIC, 'rozbaleno3', 'zacali3', 'prani'].forEach(k => localStorage.removeItem(k)); } catch {}
      location.reload();
    };
  }

  // ------------------------------------------------ hlavní smyčka
  function smycka(t) {
    raf = requestAnimationFrame(smycka);
    pohybSvitku(Math.min(.05, (t - (minuleSvitek || t)) / 1000)); minuleSvitek = t;   // letící dopis zůstává plynulý
    if (SLABY && minule && t - minule < 30) return;
    const dt = Math.min(.05, (t - (minule || t)) / 1000); minule = t;
    cas += dt; zar *= Math.pow(.35, dt);
    if (faze === 'show') {
      while (rozvrh.length && rozvrh[0][0] <= cas) raketa(...rozvrh.shift().slice(1));
    }
    pohybJisker(dt);
    kresliLupinky(dt);
    kresliNebe(t);
    if (faze !== 'klid') kresliZem(t);
    if (faze === 'final') kresliJJ(t);
    if (faze === 'show' && cas > 37 && !rozvrh.length && !rakety.length) final();   // jiskry dál doznívají
  }

  // ------------------------------------------------ otevření a zavření
  function otevri(volby = {}) {
    if (zv) return;
    zkouska = !!volby.zkouska;
    stav = zkouska ? { zacato:false, otocene:[], truhla:false, dopis:false, konec:false } : nacti();
    zv = E(document.body, 'div'); zv.id = 'zv'; zv.setAttribute('role', 'dialog'); zv.setAttribute('aria-label', 'Závěrečná kapitola');
    nebe = E(zv, 'canvas'); ohen = E(zv, 'canvas'); zem = E(zv, 'canvas', 'z-zem');
    n = nebe.getContext('2d'); o = ohen.getContext('2d'); z = zem.getContext('2d');
    scena = E(zv, 'div', 'z-scena');
    jiskry = []; rakety = []; lupinky = []; padaji = []; vznikle = []; slab = 1; zar = 0; cas = 0; minule = 0; minuleSvitek = 0;
    rozmer(); addEventListener('resize', rozmer);
    raf = requestAnimationFrame(smycka);
    if (stav.konec) final();
    else if (stav.dopis && hotovo()) show();
    else if (stav.zacato) osa();
    else uvod();
  }
  function zavri() {
    uklid(); cancelAnimationFrame(raf); removeEventListener('resize', rozmer);
    zv.remove(); zv = null; faze = 'klid'; tlacitko();
  }

  // do finále se chodí jen přes hru (poslední místo na mapě), tlačítko na úvodní stránce není
  function tlacitko() {}

  // dokud je kapitola otevřená, klávesy M a Esc neovládají mapu a pozadí hry se nekreslí
  addEventListener('keydown', e => { if (zv && (e.code === 'KeyM' || e.code === 'Escape')) e.stopImmediatePropagation(); }, true);
  const pozadi = window.draw;
  window.draw = t => zv ? requestAnimationFrame(window.draw) : pozadi(t);

  // ------------------------------------------------ kresby
  const nyty = xs => xs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff0b8" stroke="#7a4e10"/>`).join('');
  const TRUHLA = `<svg viewBox="0 0 240 210" aria-hidden="true">
<defs>
<linearGradient id="zg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".35" stop-color="#d6a03c"/><stop offset=".6" stop-color="#ffe6a0"/><stop offset="1" stop-color="#8a5a14"/></linearGradient>
<linearGradient id="zd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3d24"/><stop offset=".5" stop-color="#5c2114"/><stop offset="1" stop-color="#2e0d0a"/></linearGradient>
<linearGradient id="zl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd468" stop-opacity="0"/></linearGradient>
</defs>
<path class="z-svetlo" d="M38 108L-6 -20H246L202 108Z" fill="url(#zl)"/>
<g class="z-vikoopen"><path d="M30 106V66Q30 34 120 34Q210 34 210 66V106Z" fill="#4b0d2a" stroke="url(#zg)" stroke-width="8"/><path d="M46 98V68Q48 50 120 50Q192 50 194 68V98Z" fill="#6d1740" stroke="#d9a43c" stroke-dasharray="2 5"/><path d="M120 88C96 74 100 58 111 60Q118 61 120 68Q122 61 129 60C140 58 144 74 120 88Z" fill="url(#zg)"/></g>
<ellipse class="z-svetlo" cx="120" cy="108" rx="88" ry="13" fill="#fff6c4"/>
<g><path d="M28 108H212V188Q212 198 202 198H38Q28 198 28 188Z" fill="url(#zd)" stroke="url(#zg)" stroke-width="5"/>
<path d="M30 138H210M30 168H210" stroke="#1d0705" stroke-width="2"/>
<path d="M58 108V198M182 108V198" stroke="url(#zg)" stroke-width="13"/><path d="M28 108H212" stroke="url(#zg)" stroke-width="9"/>
${nyty([[58,122],[58,153],[58,184],[182,122],[182,153],[182,184]])}
<path d="M28 182Q48 182 48 198H28ZM212 182Q192 182 192 198H212Z" fill="url(#zg)"/>
<path d="M36 198h24l-4 10H40ZM180 198h24l-4 10h-16Z" fill="url(#zg)"/>
<path d="M96 108h48v30q-24 22-48 0Z" fill="url(#zg)" stroke="#6e4310"/>
<circle cx="120" cy="124" r="5" fill="#2e0d0a"/><path d="M117 126h6l3 13h-12Z" fill="#2e0d0a"/>
<path d="M76 154l8 9-8 9-8-9ZM164 154l8 9-8 9-8-9Z" fill="#e0557e" stroke="url(#zg)" stroke-width="2.5"/></g>
<g class="z-viko"><path d="M28 108V84Q28 46 120 46Q212 46 212 84V108Z" fill="url(#zd)" stroke="url(#zg)" stroke-width="5"/>
<path d="M32 78Q120 60 208 78M30 94Q120 82 210 94" fill="none" stroke="#1d0705" stroke-width="2"/>
<path d="M58 108V60M182 108V60" stroke="url(#zg)" stroke-width="13"/><path d="M28 106H212" stroke="url(#zg)" stroke-width="7"/>
${nyty([[58,72],[58,92],[182,72],[182,92]])}
<circle cx="120" cy="76" r="13" fill="#24306a" stroke="url(#zg)" stroke-width="4"/><path d="M120 67l2.6 6.4 6.9.5-5.3 4.400 1.700 6.700-5.9-3.700-5.900 3.700 1.700-6.700-5.3-4.4 6.900-.5Z" fill="#fff0b8"/></g>
<g class="z-zamek"><path d="M108 120v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#e9c478" stroke-width="6"/><rect x="101" y="118" width="38" height="32" rx="8" fill="url(#zg)" stroke="#5a3404" stroke-width="2"/><circle cx="120" cy="131" r="4.500" fill="#3a1c02"/><path d="M118 133h4l2 10h-8Z" fill="#3a1c02"/></g>
</svg>`;
  const SVITEK = `<svg viewBox="0 0 150 96" aria-hidden="true">
<path d="M18 18H132V78H18Z" fill="#f6e3b4" stroke="#a9772c"/>
<path d="M18 30H132M18 66H132" stroke="#c9a46a" stroke-dasharray="3 4"/>
<rect x="6" y="10" width="20" height="76" rx="10" fill="#dcb978" stroke="#8a5a1e" stroke-width="2"/><rect x="124" y="10" width="20" height="76" rx="10" fill="#dcb978" stroke="#8a5a1e" stroke-width="2"/>
<path d="M66 18h18v60H66Z" fill="#8a1f36"/><path d="M70 56L60 92l12-7 6 9 4-36M80 56l10 36-12-7" fill="#a92a46"/>
<circle cx="75" cy="48" r="17" fill="#a5203c" stroke="#640a1a" stroke-width="3"/><path d="M75 58C62 50 64 40 70 41q4 0 5 5 1-5 5-5c6-1 8 9-5 17Z" fill="#ffd9a8"/></svg>`;

  // admin: 0 = od začátku, 1 = časová osa, 2 = fotky otočené, 3 = dopis, 4 = ohňostroj, 5 = souhvězdí
  window.zaverNastav = f => {
    try {
      if (!f) localStorage.removeItem(KLIC);
      else localStorage.setItem(KLIC, JSON.stringify({ zacato:true, otocene:f >= 2 ? ZAVER_OSA.map(klic) : [], truhla:f >= 3, dopis:f >= 4, konec:f >= 5 }));
    } catch {}
    tlacitko();
  };
  window.zaver = otevri;
  window.zaverTlacitko = tlacitko;
  tlacitko();
  if (location.hash === '#zaver') otevri({ zkouska:true });
})();
