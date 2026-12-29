// ---------- NOČNÍ NEBE, MĚSTO A OHŇOSTROJ ----------
const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
let W, H, stars, houses, sparks = [], rockets = [];
const rnd = (a, b) => a + Math.random()*(b-a);
function resize() {
  W = canvas.width = innerWidth; H = canvas.height = innerHeight;
  stars = Array.from({length:180}, () => ({ x:rnd(0,W), y:rnd(0,H*.8), r:rnd(.3,1.6), f:rnd(0,6) }));
  houses = [];
  for (let x = 0; x < W; ) {
    const w = rnd(35,80), h = rnd(40,H*.17), lights = [];
    for (let i = 8; i < w-10; i += 14)
      for (let j = 10; j < h-8; j += 18) if (Math.random() < .3) lights.push([x+i, H-h+j]);
    houses.push({ x, w, h, lights, roof:rnd(8,24) });
    x += w;
  }
}
resize();
addEventListener('resize', resize);

function burst(x, y) {
  const color = `hsl(${[40,330,210,275,170][Math.floor(rnd(0,5))]} 100% 75%)`;
  const heart = Math.random() < .25;  // občas srdíčko
  for (let i = 0; i < 90; i++) {
    const a = i/90*Math.PI*2, v = rnd(1,4.5);
    const vx = heart ? Math.pow(Math.sin(a),3)*3.5 : Math.cos(a)*v;
    const vy = heart ? -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/4.5 : Math.sin(a)*v;
    sparks.push({ x, y, vx, vy, life:1, color });
  }
}
function dot(x, y, r, color, alpha) {
  ctx.globalAlpha = alpha; ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(t) {
  ctx.globalAlpha = 1;
  const sky = ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#070a24'); sky.addColorStop(.55,'#271a55'); sky.addColorStop(1,'#a4486f');
  ctx.fillStyle = sky; ctx.fillRect(0,0,W,H);
  stars.forEach(s => dot(s.x, s.y, s.r, '#fff', calm ? .7 : .55 + .45*Math.sin(t/700 + s.f)));
  ctx.shadowColor = '#ffe9c2'; ctx.shadowBlur = 40;
  dot(W*.84, H*.11, Math.min(34, W*.07), '#fff1d0', 1);
  ctx.shadowBlur = 0;

  if (!calm && Math.random() < .022) rockets.push({ x:rnd(W*.08,W*.92), y:H, to:rnd(H*.08,H*.5) });
  rockets = rockets.filter(r => {
    r.y -= 7;
    for (let i = 0; i < 8; i++) dot(r.x, r.y + i*6, 2, '#ffd58a', 1 - i/8);
    if (r.y > r.to) return true;
    burst(r.x, r.y); return false;
  });
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .98; p.vy *= .98; p.life -= .011;
    const a = Math.max(0, p.life);
    dot(p.x, p.y, 5, p.color, a*.18);
    dot(p.x, p.y, 1.8, p.color, a);
  }
  ctx.globalAlpha = 1;
  for (const h of houses) {
    ctx.fillStyle = '#0a0820';
    ctx.fillRect(h.x, H-h.h, h.w+1, h.h);
    ctx.beginPath(); ctx.moveTo(h.x, H-h.h); ctx.lineTo(h.x+h.w/2, H-h.h-h.roof);
    ctx.lineTo(h.x+h.w, H-h.h); ctx.fill();
    ctx.fillStyle = '#ffd58acc';
    h.lights.forEach(([x,y]) => ctx.fillRect(x, y, 5, 8));
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
