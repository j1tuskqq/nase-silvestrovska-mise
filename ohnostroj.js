// ---------- NOČNÍ MĚSTO, SVĚTLOMETY A OHŇOSTROJ ----------
const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
let W, H, stars, towers, sparks = [], rockets = [];
const rnd = (a, b) => a + Math.random()*(b-a);
function resize() {
  W = canvas.width = innerWidth; H = canvas.height = innerHeight;
  stars = Array.from({length:160}, () => ({ x:rnd(0,W), y:rnd(0,H*.7), r:rnd(.3,1.4), f:rnd(0,6) }));
  towers = [];
  for (let x = 0; x < W; ) {
    const w = rnd(30,70), h = rnd(H*.08,H*.24), lights = [];
    for (let i = 6; i < w-8; i += 11)
      for (let j = 8; j < h-6; j += 13) if (Math.random() < .3) lights.push([x+i, H*.9-h+j]);
    towers.push({ x, w, h, lights });
    x += w + 3;
  }
}
resize();
addEventListener('resize', resize);

function burst(x, y) {
  const hue = [190,25,45,265,140][Math.floor(rnd(0,5))];
  for (let i = 0; i < 140; i++) {
    const a = rnd(0, Math.PI*2), ring = i < 60;
    const v = ring ? 5.5 : rnd(.5,3.5);
    sparks.push({ x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:1,
                  color:`hsl(${ring ? hue : hue+30} 100% 65%)` });
  }
}
function line(x1, y1, x2, y2, color, width, alpha) {
  ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(t) {
  if (calm) t = 0;
  ctx.globalAlpha = 1;
  const sky = ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#02040d'); sky.addColorStop(.65,'#0a2350'); sky.addColorStop(.9,'#0e5a7a'); sky.addColorStop(.9,'#030712');
  ctx.fillStyle = sky; ctx.fillRect(0,0,W,H);
  ctx.fillStyle = '#fff';
  for (const s of stars) { ctx.globalAlpha = .55 + .45*Math.sin(t/600 + s.f); ctx.fillRect(s.x, s.y, s.r*1.6, s.r*1.6); }
  // světlomety
  ctx.globalAlpha = .09; ctx.fillStyle = '#7dd3fc';
  [.15,.85].forEach((p, i) => {
    const sway = Math.sin(t/1800 + i*3) * W*.3;
    ctx.beginPath(); ctx.moveTo(W*p, H*.9); ctx.lineTo(W*p+sway-60, 0); ctx.lineTo(W*p+sway+60, 0); ctx.fill();
  });
  // rakety a jiskry
  if (!calm && Math.random() < .03) rockets.push({ x:rnd(W*.08,W*.92), y:H*.9, to:rnd(H*.08,H*.45) });
  rockets = rockets.filter(r => {
    r.y -= 9;
    line(r.x, r.y, r.x, r.y+45, '#fdba74', 3, .9);
    if (r.y > r.to) return true;
    burst(r.x, r.y); return false;
  });
  ctx.globalCompositeOperation = 'lighter';
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += .03; p.vx *= .97; p.vy *= .97; p.life -= .014;
    line(p.x, p.y, p.x - p.vx*4, p.y - p.vy*4, p.color, 2.2, Math.max(0, p.life));
  }
  ctx.globalCompositeOperation = 'source-over';
  // mrakodrapy
  for (const b of towers) {
    ctx.globalAlpha = 1; ctx.fillStyle = '#050b1a'; ctx.fillRect(b.x, H*.9-b.h, b.w, b.h);
    line(b.x, H*.9-b.h, b.x+b.w, H*.9-b.h, '#22d3ee', 2, .7);
    ctx.globalAlpha = .85; ctx.fillStyle = '#fbbf24';
    b.lights.forEach(([x,y]) => ctx.fillRect(x, y, 4, 6));
  }
  // herní mřížka
  for (let i = -12; i <= 12; i++) line(W/2 + i*W*.04, H*.9, W/2 + i*W*.16, H, '#22d3ee', 1, .5);
  for (let k = 0; k < 5; k++) {
    const d = ((k + t/1000) % 5) / 5, y = H*.9 + d*d*H*.1;
    line(0, y, W, y, '#22d3ee', 1, .5);
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
