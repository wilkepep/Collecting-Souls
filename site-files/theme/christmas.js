/* christmas.js
 * String lights across the top and light snowfall. Clicks pass straight through.
 * Snow is skipped for visitors who turn off motion on their device.
 */
(function () {
  'use strict';
  var lights = document.createElement('div');
  lights.className = 'xmas-lights';
  lights.setAttribute('aria-hidden', 'true');
  document.body.appendChild(lights);

  function hang() {
    var n = Math.ceil(window.innerWidth / 46);
    while (lights.children.length < n) lights.appendChild(document.createElement('i'));
    while (lights.children.length > n) lights.removeChild(lights.lastChild);
  }
  hang();
  window.addEventListener('resize', hang);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  c.className = 'xmas-snow';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, flakes = [], last = null;

  function size() {
    W = c.width = window.innerWidth;
    H = c.height = window.innerHeight;
    var n = Math.min(90, Math.round(W / 14));
    flakes = [];
    for (var i = 0; i < n; i++) {
      flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.2,
        v: 18 + Math.random() * 32, p: Math.random() * 6.28 });
    }
  }

  function frame(t) {
    var dt = last === null ? 0 : Math.min(0.05, (t - last) / 1000);
    last = t;
    ctx.clearRect(0, 0, W, H);
    // pale blue-white with a soft edge, so flakes show on light and dark sections
    ctx.fillStyle = 'rgba(232, 242, 255, 0.85)';
    ctx.strokeStyle = 'rgba(120, 150, 185, 0.45)';
    flakes.forEach(function (f) {
      f.y += f.v * dt;
      f.x += Math.sin(t / 1400 + f.p) * 12 * dt;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.29);
      ctx.fill();
      ctx.stroke();
    });
    requestAnimationFrame(frame);
  }

  size();
  window.addEventListener('resize', function () { if (window.innerWidth !== W) size(); });
  requestAnimationFrame(frame);
})();
