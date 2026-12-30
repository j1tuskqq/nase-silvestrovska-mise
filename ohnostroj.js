// ---------- JEZERO, MĚSTO, OHŇOSTROJ A MY DVA ----------
// telefon (dotykový displej): úspornější kreslení, ať se hra neseká
const SLABY = matchMedia('(pointer: coarse)').matches;
if (SLABY) {   // rozmazané stíny na canvasu jsou na telefonu nejdražší
  Object.defineProperty(CanvasRenderingContext2D.prototype, 'shadowBlur', { get:() => 0, set(){} });
  document.documentElement.classList.add('slaby');
}
const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const fx = document.createElement('canvas'), f = fx.getContext('2d');      // ohňostroj
const land = document.createElement('canvas'), l = land.getContext('2d');  // krajina
let W, H, hz, dpr, stars, sparks = [], rockets = [], flash = { x:0, y:0, hue:40, a:0 };
const foto = new Image();   // vaše fotka (my.png)
const mesicFoto = new Image(), les = new Image();   // mesic.png a les.png
const rnd = (a, b) => a + Math.random()*(b-a);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() {
  dpr = SLABY ? 1 : Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; hz = H*.72;
  for (const c of [canvas, fx, land]) { c.width = W*dpr; c.height = H*dpr; c.getContext('2d').setTransform(dpr,0,0,dpr,0,0); }
  stars = Array.from({length:SLABY ? 110 : 320}, () => ({ x:rnd(0,W), y:rnd(0,hz), r:Math.random()**3*1.6+.2, p:rnd(0,6) }));
  // hory
  l.fillStyle = '#0c1730'; l.beginPath(); l.moveTo(0,hz);
  for (let x = 0; x <= W+20; x += 20) l.lineTo(x, hz - H*.09 - Math.sin(x/170)*H*.035 - Math.sin(x/47)*H*.008);
  l.lineTo(W,hz); l.fill();
  if (les.width) {   // fotka lesa místo kreslených smrků
    const v = Math.min(H*.2, W*les.height/les.width*1.5);
    l.drawImage(les, 0, hz-v, W, v);
  } else {
  // stromy na kopcích: dvě řady smrků
  const kopec = x => hz - H*.09 - Math.sin(x/170)*H*.035 - Math.sin(x/47)*H*.008;
  for (const [barva, posun, krok] of [['#0c1730', 2, 7], ['#091226', H*.035, 9]]) {
    l.fillStyle = barva;
    for (let x = 0; x < W+10; x += rnd(krok*.4, krok)) {
      const y = kopec(x) + posun + rnd(-2,5), v = rnd(9,22), s = v*.28;
      l.beginPath(); l.moveTo(x, y-v);
      for (let i = 1; i <= 3; i++) { l.lineTo(x+s*(.5+i*.25), y-v+i*v/3); l.lineTo(x+s*.3, y-v+i*v/3-2); }
      for (let i = 3; i >= 1; i--) { l.lineTo(x-s*.3, y-v+i*v/3-2); l.lineTo(x-s*(.5+i*.25), y-v+i*v/3); }
      l.fill();
    }
    l.fillRect(0, hz-H*.02, W, H*.02);
  }
  }
  // město na druhém břehu: dvě řady paneláků
  const panelaky = (barva, maxH, svit) => {
    for (let x = rnd(-10,5); x < W; ) {
      const w = 8 + Math.floor(rnd(3,7))*6, h = 16 + Math.floor(rnd(1, maxH/7))*7, y = hz-h;
      l.fillStyle = barva; l.fillRect(x, y, w, h);
      l.fillRect(x+w*.2, y-4, w*.22, 4);                                 // strojovna výtahu
      if (Math.random() < .4) l.fillRect(x+w*.7, y-12, 1, 12);           // anténa
      l.fillStyle = 'rgba(150,180,230,.16)'; l.fillRect(x, y, w, 1); l.fillRect(x, y, 1, h);
      for (let j = 5; j < h-4; j += 7) {
        l.fillStyle = 'rgba(150,180,230,.08)'; l.fillRect(x, y+j+4, w, 1);  // balkony
        for (let i = 5; i < w-5; i += 6) {
          l.fillStyle = Math.random() < svit ? `hsl(${rnd(28,48)} 95% ${rnd(55,80)}%)` : '#121d38';
          l.fillRect(x+i, y+j, 3, 3);
        }
      }
      x += w + rnd(1,9);
    }
  };
  panelaky('#111c38', H*.12, .18);
  panelaky('#070d1f', H*.075, .32);
  // kostelní věž
  const vx = W*.18, vh = H*.13;
  l.fillStyle = '#070d1f'; l.fillRect(vx-7, hz-vh, 14, vh);
  l.beginPath(); l.moveTo(vx-9, hz-vh); l.quadraticCurveTo(vx-2, hz-vh-12, vx, hz-vh-34);
  l.quadraticCurveTo(vx+2, hz-vh-12, vx+9, hz-vh); l.fill();
  l.fillStyle = '#ffd58a'; l.beginPath(); l.arc(vx, hz-vh+10, 3, 0, 7); l.fill();
  // molo
  l.fillStyle = '#03060e'; l.beginPath();
  l.moveTo(W*.5-W*.16, H*.93); l.lineTo(W*.5+W*.16, H*.93); l.lineTo(W*.5+W*.3, H); l.lineTo(W*.5-W*.3, H); l.fill();
  if (foto.width) {
    const vys = H*.27, sir = vys * foto.width / foto.height;
    l.drawImage(foto, W*.5 - sir/2, H*.94 - vys, sir, vys);
  } else couple(W*.5, H*.935, Math.min(W/400, H/720, 1.5));
}
// silueta zezadu: sedí spolu, ona má hlavu na jeho rameni
function couple(x, y, s) {
  l.save(); l.translate(x,y); l.scale(s*1.15, s*1.15);
  l.lineWidth = .8; l.strokeStyle = 'rgba(160,185,235,.4)';   // jen jemný měsíční obrys
  const tvar = (d, barva) => { const p = new Path2D(d); l.fillStyle = barva; l.fill(p); l.stroke(p); };
  // on: tričko, krk, uši, hlava, vlasy
  tvar('M-46 0C-47-12-40-18-41-28C-43-42-53-50-51-60C-48-68-36-68-28-73L-16-73C-8-68 5-68 8-59C10-49-1-40-3-28C-4-18 3-12 2 0Z', '#0b1122');
  tvar('M-27-71L-27-83L-17-83L-17-71C-20-68-24-68-27-71Z', '#1c1618');
  tvar('M-33-94C-36-95-36-86-32-86ZM-11-94C-8-95-8-86-12-86Z', '#1c1618');
  tvar('M-33-91C-35-109-9-109-11-91C-11-84-15-79-22-79C-29-79-33-84-33-91Z', '#0d0a0c');
  // ona: svetr a dlouhé vlnité vlasy
  tvar('M0 0C-1-10 9-16 8-25C6-36-1-45 2-53C6-59 14-58 17-63L27-60C33-56 39-55 40-47C40-37 31-31 31-23C32-14 40-10 39 0Z', '#1a1020');
  tvar('M-2-72C-6-86 8-92 17-86C25-80 22-70 27-62C33-54 27-46 32-39C36-33 33-27 36-23C30-25 28-22 25-27C22-23 17-27 14-24C17-34 10-38 13-47C14-54 6-55 6-62C1-63-1-67-2-72Z', '#150c10');
  // jeho ruka kolem jejího pasu
  tvar('M-1-46C10-38 18-27 30-24C35-25 39-23 38-20C36-17 31-17 28-18C16-20 6-29-4-35Z', '#0b1122');
  l.restore();
}
resize();
addEventListener('resize', resize);
foto.onload = resize;
foto.src = 'my.png';
les.onload = resize;
les.src = 'les.png';
mesicFoto.src = 'mesic.png';

function burst(x, y) {
  const hue = [40,40,350,205,280,150][Math.floor(rnd(0,6))];
  const heart = Math.random() < .2, size = Math.min(1.2, W/700+.4);
  flash = { x, y, hue, a:.45 };
  for (let i = 0; i < (SLABY ? 70 : 170); i++) {
    const a = i/(SLABY ? 70 : 170)*Math.PI*2, v = Math.sqrt(Math.random())*5.5*size;
    const vx = heart ? Math.sin(a)**3*4*size : Math.cos(a)*v;
    const vy = heart ? -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/4*size : Math.sin(a)*v;
    sparks.push({ x, y, vx, vy, life:rnd(.8,1.2), hue:hue+rnd(-12,12) });
  }
}
function seg(p, color, width) {
  const ox = p.x, oy = p.y; p.x += p.vx; p.y += p.vy;
  f.strokeStyle = color; f.lineWidth = width;
  f.beginPath(); f.moveTo(ox,oy); f.lineTo(p.x,p.y); f.stroke();
}
// měsíc s krátery (nakreslí se jen jednou)
const luna = document.createElement('canvas'); luna.width = luna.height = 256;
(() => {
  const m = luna.getContext('2d');
  m.beginPath(); m.arc(128,128,126,0,7); m.clip();
  const g = m.createRadialGradient(95,90,10,128,128,135);
  g.addColorStop(0,'#fffdf4'); g.addColorStop(.7,'#eadfc4'); g.addColorStop(1,'#a99c86');
  m.fillStyle = g; m.fillRect(0,0,256,256);
  const skvrna = (x, y, r, barva) => { const s = m.createRadialGradient(x,y,0,x,y,r);
    s.addColorStop(0,barva); s.addColorStop(1,'transparent'); m.fillStyle = s; m.fillRect(x-r,y-r,r*2,r*2); };
  [[90,80,45],[150,70,32],[165,125,40],[80,150,30],[125,110,28]].forEach(([x,y,r]) => skvrna(x,y,r,'rgba(110,105,100,.45)'));
  for (let i = 0; i < 90; i++) {
    const x = rnd(10,246), y = rnd(10,246), r = rnd(2,9);
    skvrna(x, y, r, 'rgba(100,92,80,.35)'); skvrna(x+r*.4, y+r*.4, r*.7, 'rgba(255,255,245,.35)');
  }
})();
function mesic(x, y, r) {
  const z = ctx.createRadialGradient(x,y,r*.8,x,y,r*6);
  z.addColorStop(0,'rgba(255,232,190,.35)'); z.addColorStop(1,'transparent');
  ctx.fillStyle = z; ctx.fillRect(x-r*6,y-r*6,r*12,r*12);
  ctx.drawImage(mesicFoto.width ? mesicFoto : luna, x-r, y-r, r*2, r*2);
}
function draw(t) {
  // světelné stopy pomalu mizí
  f.globalCompositeOperation = 'destination-out'; f.fillStyle = 'rgba(0,0,0,.16)'; f.fillRect(0,0,W,H);
  f.globalCompositeOperation = 'lighter'; f.lineCap = 'round';
  if (!calm && Math.random() < .025) rockets.push({ x:rnd(W*.1,W*.9), y:hz, vx:rnd(-.4,.4), vy:-rnd(7,9), to:rnd(H*.1,H*.42) });
  rockets = rockets.filter(r => {
    seg(r, '#ffd9a0', 2); r.vy *= .992;
    if (r.y > r.to) return true;
    burst(r.x, r.y); return false;
  });
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.vx *= .965; p.vy = p.vy*.965 + .035; p.life -= .011;
    const light = p.life > .9 ? 92 : 65;
    if (p.life > .35 || Math.random() < .6) seg(p, `hsla(${p.hue},100%,${light}%,${Math.min(1,p.life)})`, 1.8);
    else { p.x += p.vx; p.y += p.vy; }
  }
  // obloha
  const sky = ctx.createLinearGradient(0,0,0,hz);
  sky.addColorStop(0,'#03061a'); sky.addColorStop(.7,'#14244c'); sky.addColorStop(1,'#5a3b58');
  ctx.fillStyle = sky; ctx.fillRect(0,0,W,hz);
  ctx.fillStyle = '#fff';
  for (const s of stars) { ctx.globalAlpha = .65 + .35*Math.sin(t/900+s.p); ctx.fillRect(s.x, s.y, s.r, s.r); }
  ctx.globalAlpha = 1;
  const glow = (x, y, r, color) => { const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,'transparent'); ctx.fillStyle = g; ctx.fillRect(x-r,y-r,r*2,r*2); };
  mesic(W*.83, H*.11, Math.min(36, W*.075));
  // voda
  const water = ctx.createLinearGradient(0,hz,0,H);
  water.addColorStop(0,'#27274a'); water.addColorStop(1,'#030713');
  ctx.fillStyle = water; ctx.fillRect(0,hz,W,H-hz);
  // záblesk po výbuchu
  if (flash.a > .01) { glow(flash.x, flash.y, H*.55, `hsla(${flash.hue},90%,60%,${flash.a})`); flash.a *= .93; }
  // odraz ve vlnkách
  for (let y = 0; y < H-hz; y += (SLABY ? 8 : 3)) {
    const wave = Math.sin(y*.35 + t/350) * (1 + y*.05);
    ctx.globalAlpha = .55*(1 - y/(H-hz));
    for (const img of [fx, land]) ctx.drawImage(img, 0, (hz-y*1.6-3)*dpr, W*dpr, 3*dpr, wave, hz+y, W, SLABY ? 8 : 3);
  }
  ctx.globalAlpha = 1;
  ctx.drawImage(fx,0,0,W,H);
  ctx.drawImage(land,0,0,W,H);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
