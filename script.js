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

