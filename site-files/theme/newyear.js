/* newyear.js
 * "Happy New Year" banner, falling confetti and occasional fireworks. Clicks pass straight through.
 * Motion is skipped for visitors who turn it off on their device.
 */
(function () {
  'use strict';
  var banner = document.createElement('div');
  banner.className = 'ny-banner';
  banner.textContent = '\u2726 Happy New Year 2027 \u2726';
  document.body.appendChild(banner);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  c.className = 'ny-confetti';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, bits = [], sparks = [], last = null, next = 0.8;
  var colors = ['#f2cc66', '#d9a93e', '#c9cfe6', '#9b7fe6'];

  function pick() { return colors[Math.floor(Math.random() * colors.length)]; }

  function size() {
    W = c.width = window.innerWidth;
    H = c.height = window.innerHeight;
    var n = Math.min(60, Math.round(W / 22));
    bits = [];
    for (var i = 0; i < n; i++) {
      bits.push({ x: Math.random() * W, y: Math.random() * H, w: 4 + Math.random() * 4,
        v: 25 + Math.random() * 40, p: Math.random() * 6.28, c: pick() });
    }
  }

  function burst() {
    var x = W * (0.1 + Math.random() * 0.8), y = H * (0.12 + Math.random() * 0.3), col = pick();
    for (var i = 0; i < 36; i++) {
      var a = i / 36 * 6.283, s = 60 + Math.random() * 70;
      sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1.3, c: col });
    }
  }

  function frame(t) {
    var dt = last === null ? 0 : Math.min(0.05, (t - last) / 1000);
    last = t;
    ctx.clearRect(0, 0, W, H);
    bits.forEach(function (b) {
      b.y += b.v * dt;
      b.x += Math.sin(t / 900 + b.p) * 20 * dt;
      if (b.y > H + 8) { b.y = -8; b.x = Math.random() * W; }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(t / 700 + b.p);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2);
      ctx.restore();
    });
    next -= dt;
    if (next <= 0) { burst(); next = 2.5 + Math.random() * 3; }
    sparks = sparks.filter(function (s) { return (s.life -= dt) > 0; });
    sparks.forEach(function (s) {
      s.vy += 45 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      ctx.globalAlpha = Math.min(1, s.life);
      ctx.fillStyle = s.c;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2, 0, 6.29);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  size();
  window.addEventListener('resize', function () { if (window.innerWidth !== W) size(); });
  requestAnimationFrame(frame);
})();
