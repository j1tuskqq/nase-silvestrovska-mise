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
const HESLO = 'silvestr';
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

// ---------- MISE A MAPA ----------
(() => {
const css = document.createElement('style');
css.textContent = `
#mapBtn{position:fixed;right:12px;bottom:12px;z-index:20;padding:10px 16px}
.ov{position:fixed;inset:0;z-index:30;background:#000a;display:none;place-items:center;padding:12px}
.ov.on{display:grid}
.paper{width:min(560px,100%);max-height:92vh;overflow:auto;padding:20px 16px;color:#46301a;border-radius:8px;
 background:radial-gradient(circle,#f6e7bf 55%,#c9a468);box-shadow:inset 0 0 40px #7a521f99,0 10px 30px #000;animation:roll .7s ease-out}
@keyframes roll{from{transform:scaleY(.05)}}
.paper h2{font-family:Cinzel,serif;margin-bottom:10px}
.paper p{text-shadow:none;margin:8px auto;font-size:1.15rem}
.row{display:flex;gap:10px;align-items:center;text-align:left;padding:10px 0;border-top:2px dashed #8a6a3a}
.row>div{flex:1}
.row img,.big{width:64px;height:64px;object-fit:cover;border:4px solid #fff;box-shadow:0 2px 6px #0006;transform:rotate(-4deg)}
.big{width:min(240px,70vw);height:auto}
.paper button{font-size:.95rem;padding:8px 14px;margin:4px}
.paper button:disabled{opacity:.5}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.grid button{margin:0;padding:0;height:62px;font-size:1.7rem}
.area{position:relative;height:300px}
.area button{position:absolute;background:none;border:0;box-shadow:none;font-size:2.2rem;padding:0;margin:0;transition:left .8s,top .8s}
.paper input{display:block;width:100%;margin:6px 0;padding:8px;font:1.1rem serif}`;
document.head.append(css);

const add = (parent, tag, text = '', cls = '') => {
  const e = document.createElement(tag);
  e.textContent = text; e.className = cls; parent.append(e); return e;
};
const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
let done = [];
try { done = JSON.parse(localStorage.getItem('mise')) || []; } catch {}
let admin = false;
let timers = [];
const stop = () => { timers.forEach(clearInterval); timers = []; };

// ----- hry -----
function pexeso(box, win) {
  const g = add(box, 'div', '', 'grid');
  let first, lock, found = 0;
  mix([...'🥂🎆❤️🍀🌙💋'.match(/\p{Emoji_Presentation}|❤️/gu).flatMap(x => [x, x])]).forEach(s => {
    const b = add(g, 'button', '?');
    b.onclick = () => {
      if (lock || b.textContent !== '?') return;
      b.textContent = s;
      if (!first) { first = b; return; }
      if (first.textContent === s) { first = null; if (++found === 6) win(); return; }
      lock = true;
      setTimeout(() => { b.textContent = first.textContent = '?'; first = null; lock = false; }, 700);
    };
  });
}
// klikni na všechny (volitelně se hýbou)
const tap = (from, to, n, moving) => (box, win) => {
  const a = add(box, 'div', '', 'area');
  let left = n;
  for (let i = 0; i < n; i++) {
    const b = add(a, 'button', from);
    const place = () => { b.style.left = Math.random() * 85 + '%'; b.style.top = Math.random() * 82 + '%'; };
    place();
    if (moving) timers.push(setInterval(place, 1200));
    b.onclick = () => {
      if (b.dataset.hit) return;
      b.dataset.hit = 1; b.textContent = to;
      if (!--left) win();
    };
  }
};
const hold = (icon, sec) => (box, win) => {
  const b = add(box, 'button', icon + ' drž');
  const info = add(box, 'p', `Drž ${sec} vteřin.`);
  let t, n = 0;
  const end = () => { clearInterval(t); n = 0; info.textContent = `Drž ${sec} vteřin.`; };
  b.style.touchAction = 'none';
  b.oncontextmenu = e => e.preventDefault();
  b.onpointerdown = () => {
    end();
    t = setInterval(() => { info.textContent = '✨'.repeat(++n); if (n >= sec) { clearInterval(t); win(); } }, 1000);
    timers.push(t);
  };
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (n < sec) end(); };
};
// klikej ve správném pořadí
const order = items => (box, win) => {
  let i = 0;
  const out = add(box, 'p', '…');
  mix(items.map((s, k) => [s, k])).forEach(([s]) => {
    const b = add(box, 'button', s);
    b.onclick = () => {
      if (s !== items[i]) return;
      b.disabled = true; out.textContent = items.slice(0, ++i).join(' ');
      if (i === items.length) win();
    };
  });
};
function clover(box, win) {
  const g = add(box, 'div', '', 'grid');
  mix([...Array(23).fill('☘️'), '🍀']).forEach(s => add(g, 'button', s).onclick = () => { if (s === '🍀') win(); });
}
function memory(box, win) {
  const icons = ['❤️', '⭐', '🥂', '🎆'];
  const seq = Array.from({ length: 5 }, () => icons[Math.random() * 4 | 0]);
  const out = add(box, 'p', 'Zapamatuj si pořadí.');
  let i = 0, ready = false;
  const show = () => {
    ready = false; i = 0; out.textContent = seq.join(' ');
    setTimeout(() => { out.textContent = 'Teď ty!'; ready = true; }, 3500);
  };
  add(box, 'button', 'Ukaž').onclick = show;
  icons.forEach(s => add(box, 'button', s).onclick = () => {
    if (!ready) return;
    if (s !== seq[i]) { ready = false; out.textContent = 'Skoro! Dej znovu Ukaž.'; return; }
    if (++i === seq.length) win();
  });
}
function wishes(box, win) {
  const inputs = [1, 2, 3].map(n => { const e = add(box, 'input'); e.placeholder = `${n}. přání pro nás`; return e; });
  add(box, 'button', 'Zapečetit přání').onclick = () => {
    if (!inputs.every(e => e.value.trim())) return;
    if (!admin) try { localStorage.setItem('prani', JSON.stringify(inputs.map(e => e.value))); } catch {}
    win();
  };
}

const MISE = [
  ['Pexeso', 'Najdi všechny dvojice.', pexeso],
  ['Prskavky', 'Zapal všechny prskavky.', tap('🕯️', '🎇', 8)],
  ['Lov na srdíčka', 'Chyť všechna srdíčka.', tap('💗', '✅', 7, true)],
  ['Lití olova', 'Roztav olovo a zjisti, co nás čeká: srdce, tedy rok plný lásky.', hold('🔥', 5)],
  ['Tajné slovo', 'Poskládej slovo po písmenkách.', order([...'POLIBEK'])],
  ['Čtyřlístek', 'Najdi ten jeden pro štěstí.', clover],
  ['Ohňostroj', 'Odpal všechny rakety.', tap('🚀', '🎆', 10)],
  ['Přípitek', 'Popraskej bublinky.', tap('🫧', '🥂', 12, true)],
  ['Paměť lásky', 'Zopakuj pořadí.', memory],
  ['Tři přání', 'Napiš, co si přeješ pro nás dva.', wishes],
  ['Souhvězdí', 'Seřaď hvězdy od 1 do 8.', order(['⭐1','⭐2','⭐3','⭐4','⭐5','⭐6','⭐7','⭐8'])],
  ['Poslední pusa', 'Drž srdce a přijď si pro pusu.', hold('❤️', 10)]
];

// ----- mapa -----
const ov = add(document.body, 'div', '', 'ov');
const paper = add(ov, 'div', '', 'paper');
const opens = i => new Date(START.getTime() + i * 3600000);
let waiting = [];

function photo(parent, i, cls) {
  const img = add(parent, 'img', '', cls);
  img.alt = 'naše fotka';
  img.onerror = () => img.remove();
  img.src = `fotky/${i + 1}.jpg`;
}
function header(title) {
  stop(); waiting = []; paper.innerHTML = '';
  add(paper, 'h2', title);
}
function map() {
  header('🗺️ Mapa naší mise');
  MISE.forEach(([name], i) => {
    const row = add(paper, 'div', '', 'row');
    const info = add(row, 'div');
    add(info, 'b', `${done.includes(i) ? '✅' : '📍'} ${i + 1}. ${name}`);
    const when = add(info, 'div');
    if (done.includes(i)) photo(row, i);
    const b = add(row, 'button', done.includes(i) ? 'Psaníčko' : 'Hrát');
    b.onclick = () => done.includes(i) ? reward(i) : play(i);
    waiting.push({ i, b, when });
  });
  add(paper, 'button', 'Zavřít').onclick = close;
  add(paper, 'button', admin ? 'Vypnout admin' : '🔑 Admin').onclick = () => {
    if (admin) { location.reload(); return; }
    if (prompt('Heslo:') === HESLO) { admin = true; map(); }
  };
  update();
}
function update() {
  waiting.forEach(({ i, b, when }) => {
    const s = Math.ceil((opens(i) - Date.now()) / 1000);
    const locked = !admin && s > 0 && !done.includes(i);
    b.disabled = locked;
    when.textContent = done.includes(i) ? 'splněno' : !locked ? 'otevřeno!' :
      `🔒 za ${Math.floor(s / 3600)} h ${Math.floor(s / 60) % 60} min ${s % 60} s`;
  });
}
function play(i) {
  const [name, text, game] = MISE[i];
  header(name); add(paper, 'p', text);
  let won = false;
  game(add(paper, 'div'), () => {
    if (won) return;
    won = true;
    done.push(i);
    if (!admin) try { localStorage.setItem('mise', JSON.stringify(done)); } catch {}
    if (typeof burst === 'function') burst(innerWidth / 2, innerHeight / 3);
    setTimeout(() => reward(i), 500);
  });
  add(paper, 'button', 'Zpět na mapu').onclick = map;
}
function reward(i) {
  header('💌 Psaníčko');
  photo(paper, i, 'big');
  add(paper, 'p', PSANICKA_MISI[i]);
  add(paper, 'button', 'Zpět na mapu').onclick = map;
}
const close = () => { stop(); ov.classList.remove('on'); };
const open = () => { map(); ov.classList.add('on'); };

const btn = add(document.body, 'button', '🗺️ Mapa (M)');
btn.id = 'mapBtn'; btn.onclick = open;
document.getElementById('start').addEventListener('click', () => { if (admin || Date.now() >= START) open(); });
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'KeyM') ov.classList.contains('on') ? close() : open();
  if (e.code === 'Escape') close();
});
setInterval(update, 1000);
})();
