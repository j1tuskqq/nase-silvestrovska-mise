// ---------- JEZERO, MĚSTO, OHŇOSTROJ A MY DVA ----------
const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const fx = document.createElement('canvas'), f = fx.getContext('2d');      // ohňostroj
const land = document.createElement('canvas'), l = land.getContext('2d');  // krajina
let W, H, hz, dpr, stars, sparks = [], rockets = [], flash = { x:0, y:0, hue:40, a:0 };
const foto = new Image();   // vaše fotka (my.png)
const rnd = (a, b) => a + Math.random()*(b-a);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; hz = H*.72;
  for (const c of [canvas, fx, land]) { c.width = W*dpr; c.height = H*dpr; c.getContext('2d').setTransform(dpr,0,0,dpr,0,0); }
  stars = Array.from({length:320}, () => ({ x:rnd(0,W), y:rnd(0,hz), r:Math.random()**3*1.6+.2, p:rnd(0,6) }));
  // hory
  l.fillStyle = '#0c1730'; l.beginPath(); l.moveTo(0,hz);
  for (let x = 0; x <= W+20; x += 20) l.lineTo(x, hz - H*.09 - Math.sin(x/170)*H*.035 - Math.sin(x/47)*H*.008);
  l.lineTo(W,hz); l.fill();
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
    const vys = H*.2, sir = vys * foto.width / foto.height;
    l.drawImage(foto, W*.5 - sir/2, H*.94 - vys, sir, vys);
  } else couple(W*.5, H*.935, Math.min(W/400, H/720, 1.5));
}
// silueta zezadu: on ji objímá, ona si o něj opírá hlavu
function couple(x, y, s) {
  l.save(); l.translate(x,y); l.scale(s,s);
  l.lineWidth = 2; l.strokeStyle = 'rgba(255,190,110,.75)';          // zlatý odlesk po obrysu
  const tvar = d => { const p = new Path2D(d); l.stroke(p); l.fillStyle = '#03050c'; l.fill(p); };
  // on
  tvar('M-62 0C-61-24-60-50-50-61C-44-67-34-67-31-72L-31-80C-35-83-36-88-36-92C-39-93-39-98-35-98C-37-112-22-117-14-111C-7-107-7-101-9-97C-5-97-6-90-10-91C-11-86-12-83-14-81L-14-73C-10-68 2-66 8-60C16-48 10-22 10 0Z');
  // ona s dlouhými vlasy
  tvar('M-4 0C-2-20-1-42 7-54C2-58-7-65-10-76C-14-91-3-101 9-99C22-99 29-88 29-76C30-64 40-56 37-43C35-34 45-29 42-18C47-12 42-5 46 0Z');
  // jeho paže kolem ní
  l.lineCap = 'round';
  const paze = () => { l.beginPath(); l.moveTo(2,-50); l.bezierCurveTo(16,-36,30,-24,47,-17); l.stroke(); };
  l.lineWidth = 11; paze();
  l.lineWidth = 8.5; l.strokeStyle = '#03050c'; paze();
  l.restore();
}
resize();
addEventListener('resize', resize);
foto.onload = resize;
foto.src = 'my.png';

function burst(x, y) {
  const hue = [40,40,350,205,280,150][Math.floor(rnd(0,6))];
  const heart = Math.random() < .2, size = Math.min(1.2, W/700+.4);
  flash = { x, y, hue, a:.45 };
  for (let i = 0; i < 170; i++) {
    const a = i/170*Math.PI*2, v = Math.sqrt(Math.random())*5.5*size;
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
  ctx.drawImage(luna, x-r, y-r, r*2, r*2);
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
  for (let y = 0; y < H-hz; y += 3) {
    const wave = Math.sin(y*.35 + t/350) * (1 + y*.05);
    ctx.globalAlpha = .55*(1 - y/(H-hz));
    for (const img of [fx, land]) ctx.drawImage(img, 0, (hz-y*1.6-3)*dpr, W*dpr, 3*dpr, wave, hz+y, W, 3);
  }
  ctx.globalAlpha = 1;
  ctx.drawImage(fx,0,0,W,H);
  ctx.drawImage(land,0,0,W,H);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
