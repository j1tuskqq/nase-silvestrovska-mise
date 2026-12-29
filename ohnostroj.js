// ---------- JEZERO, MĚSTO, OHŇOSTROJ A MY DVA ----------
const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const fx = document.createElement('canvas'), f = fx.getContext('2d');      // ohňostroj
const land = document.createElement('canvas'), l = land.getContext('2d');  // krajina
let W, H, hz, dpr, stars, sparks = [], rockets = [], flash = { x:0, y:0, hue:40, a:0 };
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
  // město na druhém břehu
  for (let x = 0; x < W; ) {
    const w = rnd(10,30), h = rnd(8,H*.075);
    l.fillStyle = '#060c1c'; l.fillRect(x, hz-h, w, h);
    for (let i = 3; i < w-3; i += 6)
      for (let j = 4; j < h-3; j += 7)
        if (Math.random() < .35) { l.fillStyle = `hsla(${rnd(30,48)},100%,70%,${rnd(.4,1)})`; l.fillRect(x+i, hz-h+j, 2, 3); }
    x += w;
  }
  // molo
  l.fillStyle = '#03060e'; l.beginPath();
  l.moveTo(W*.5-W*.16, H*.93); l.lineTo(W*.5+W*.16, H*.93); l.lineTo(W*.5+W*.3, H); l.lineTo(W*.5-W*.3, H); l.fill();
  couple(W*.5, H*.935, Math.min(W/400, H/720, 1.5));
}
// silueta: on a ona, která se o něj opírá
function couple(x, y, s) {
  l.save(); l.translate(x,y); l.scale(s,s);
  l.fillStyle = '#02040a'; l.shadowColor = '#f5b45a'; l.shadowBlur = 7;
  const body = (cx, w, h) => { l.beginPath(); l.moveTo(cx-w,0);
    l.bezierCurveTo(cx-w,-h*.7, cx-w*.7,-h, cx,-h); l.bezierCurveTo(cx+w*.7,-h, cx+w,-h*.7, cx+w,0); l.fill(); };
  const oval = (cx, cy, rx, ry, a) => { l.beginPath(); l.ellipse(cx,cy,rx,ry,a,0,7); l.fill(); };
  body(-20, 30, 70); body(24, 23, 60);
  oval(-18,-84, 15,17, .08);                              // jeho hlava
  oval(8,-73, 13,15, -.4); oval(17,-60, 11,22, -.25);     // její hlava a vlasy
  l.restore();
}
resize();
addEventListener('resize', resize);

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
  const mx = W*.85, my = H*.1, mr = Math.min(26, W*.05);
  glow(mx, my, mr*5, 'rgba(255,235,200,.22)');
  ctx.fillStyle = '#fbeed2'; ctx.beginPath(); ctx.arc(mx,my,mr,0,7); ctx.fill();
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
