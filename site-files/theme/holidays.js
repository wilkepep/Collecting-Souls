/* holidays.js
 * Shows the right holiday theme for today's date and the normal look the rest of the year.
 * The dates and switches are in holiday-settings.js, the colors in holidays.css.
 * To preview one on any day, add ?holiday=halloween (or another id) to a page address.
 */
(function () {
  'use strict';
  var DAY = 86400000;
  var LOOKS = {
    'new-year': { banner: function (y) { return 'Happy New Year ' + y; }, shape: 'confetti', colors: ['#f2cc66', '#d9a93e', '#c9cfe6', '#9b7fe6'], fireworks: true },
    'valentines': { banner: 'Happy Valentine\u2019s Day', shape: 'heart', colors: ['#e0527f', '#ff9dbb', '#c93a68'] },
    'st-patricks': { banner: 'Happy St. Patrick\u2019s Day', shape: 'clover', colors: ['#2f9e52', '#4fbf6a', '#1f7d3d'] },
    'easter': { banner: 'Happy Easter', shape: 'petal', colors: ['#f7b6d2', '#d3b8ff', '#ffe08a', '#a9e2c4'] },
    'memorial-day': { banner: 'Memorial Day: honor and remember' },
    'independence-day': { banner: 'Happy Fourth of July', shape: 'star', colors: ['#e0404c', '#8fb0f5', '#dfe7fa'], fireworks: true },
    'labor-day': { banner: 'Happy Labor Day' },
    'halloween': { banner: 'Happy Halloween', shape: 'bat', colors: ['#7a4aa8', '#e07a1f', '#4a2a68'] },
    'thanksgiving': { banner: 'Happy Thanksgiving', shape: 'leaf', colors: ['#c8642a', '#d98f35', '#a3441a', '#b9822e'] },
    'christmas': { banner: 'Merry Christmas', shape: 'snow', colors: ['#e8f2ff'], lights: true }
  };

  /** Easter Sunday (Gregorian calendar). */
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    var l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  }

  function holidayDate(rule, y) {
    if (rule.easter) return easter(y);
    if (rule.day) return Date.UTC(y, rule.month - 1, rule.day);
    if (rule.nth < 0) {
      var end = new Date(Date.UTC(y, rule.month, 0));
      return end.getTime() - ((end.getUTCDay() - rule.weekday + 7) % 7) * DAY;
    }
    var first = new Date(Date.UTC(y, rule.month - 1, 1));
    return first.getTime() + (((rule.weekday - first.getUTCDay() + 7) % 7) + 7 * (rule.nth - 1)) * DAY;
  }

  /** The holiday showing on a day. If two overlap, the one whose own date is nearest wins. */
  function pick(settings, today) {
    var best = null, year = new Date(today).getUTCFullYear();
    settings.holidays.forEach(function (h) {
      if (!h.on || !LOOKS[h.id]) return;
      [year - 1, year, year + 1].forEach(function (y) {
        var date = holidayDate(h.date, y), gap = Math.abs(today - date);
        if (today < date - h.daysBefore * DAY || today > date + h.daysAfter * DAY) return;
        if (!best || gap < best.gap) best = { id: h.id, year: y, gap: gap };
      });
    });
    return best;
  }

  function todayIn(timeZone) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: timeZone, year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = Number(x.value); });
    return Date.UTC(p.year, p.month - 1, p.day);
  }

  var settings = window.HOLIDAY_SETTINGS;
  if (!settings) return;
  var today = todayIn(settings.timeZone);
  var asked = new URLSearchParams(window.location.search).get('holiday');
  var current = pick(settings, today);
  if (asked && Object.prototype.hasOwnProperty.call(LOOKS, asked)) {
    var rule = settings.holidays.filter(function (h) { return h.id === asked; })[0];
    var year = new Date(today).getUTCFullYear();
    if (rule && holidayDate(rule.date, year) + rule.daysAfter * DAY < today) year += 1;
    current = { id: asked, year: year };
  }
  if (!current) return;

  // Set before the page is drawn, so visitors never see the normal colors flash first.
  document.documentElement.setAttribute('data-holiday', current.id);
  var look = LOOKS[current.id];

  document.addEventListener('DOMContentLoaded', function () {
    var banner = document.createElement('div');
    banner.className = 'holiday-banner';
    banner.textContent = typeof look.banner === 'function' ? look.banner(current.year) : look.banner;
    document.body.appendChild(banner);
    if (look.lights) hangLights();
    if (look.shape && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) fall();
  });

  function hangLights() {
    var row = document.createElement('div');
    row.className = 'holiday-lights';
    row.setAttribute('aria-hidden', 'true');
    document.body.appendChild(row);
    function hang() {
      var n = Math.ceil(window.innerWidth / 46);
      while (row.children.length < n) row.appendChild(document.createElement('i'));
      while (row.children.length > n) row.removeChild(row.lastChild);
    }
    hang();
    window.addEventListener('resize', hang);
  }

  // Each shape is drawn around 0,0 and is about 2 units wide.
  var SHAPES = {
    snow: function (g) { g.arc(0, 0, 0.5, 0, 6.29); },
    confetti: function (g) { g.rect(-0.7, -0.35, 1.4, 0.7); },
    petal: function (g) { g.ellipse(0, 0, 1, 0.55, 0, 0, 6.29); },
    heart: function (g) {
      g.moveTo(0, 1);
      g.bezierCurveTo(-1.6, -0.1, -0.8, -1.2, 0, -0.4);
      g.bezierCurveTo(0.8, -1.2, 1.6, -0.1, 0, 1);
    },
    clover: function (g) {
      [[0, -0.5], [-0.5, 0.15], [0.5, 0.15]].forEach(function (p) { g.moveTo(p[0] + 0.48, p[1]); g.arc(p[0], p[1], 0.48, 0, 6.29); });
      g.rect(-0.08, 0.2, 0.16, 0.9);
    },
    leaf: function (g) {
      g.moveTo(0, -1.1);
      g.quadraticCurveTo(1, -0.2, 0, 0.9);
      g.quadraticCurveTo(-1, -0.2, 0, -1.1);
      g.rect(-0.06, 0.7, 0.12, 0.6);
    },
    star: function (g) {
      for (var i = 0; i < 10; i++) {
        var r = i % 2 ? 0.42 : 1, a = i * Math.PI / 5 - Math.PI / 2;
        g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
    },
    bat: function (g) {
      g.moveTo(0, -0.3);
      g.lineTo(0.2, -0.55); g.lineTo(0.3, -0.2);
      g.quadraticCurveTo(0.9, -0.7, 1.6, -0.3);
      g.quadraticCurveTo(1.1, -0.1, 1, 0.3);
      g.quadraticCurveTo(0.6, 0, 0, 0.55);
      g.quadraticCurveTo(-0.6, 0, -1, 0.3);
      g.quadraticCurveTo(-1.1, -0.1, -1.6, -0.3);
      g.quadraticCurveTo(-0.9, -0.7, -0.3, -0.2);
      g.lineTo(-0.2, -0.55);
    }
  };

  function fall() {
    var c = document.createElement('canvas');
    c.className = 'holiday-fall';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var g = c.getContext('2d'), W, H, bits = [], sparks = [], last = null, next = 0.8;
    var snow = look.shape === 'snow', upright = snow || look.shape === 'bat';

    function color() { return look.colors[Math.floor(Math.random() * look.colors.length)]; }

    function size() {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
      var n = snow || look.shape === 'confetti' ? Math.min(70, Math.round(W / 18)) : Math.min(26, Math.round(W / 42));
      bits = [];
      for (var i = 0; i < n; i++) {
        bits.push({ x: Math.random() * W, y: Math.random() * H, r: snow ? 2 + Math.random() * 4 : 4 + Math.random() * 4,
          v: 20 + Math.random() * 35, p: Math.random() * 6.28, c: color() });
      }
    }

    function burst() {
      var x = W * (0.1 + Math.random() * 0.8), y = H * (0.12 + Math.random() * 0.3), col = color();
      for (var i = 0; i < 36; i++) {
        var a = i / 36 * 6.283, s = 60 + Math.random() * 70;
        sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1.3, c: col });
      }
    }

    function frame(t) {
      var dt = last === null ? 0 : Math.min(0.05, (t - last) / 1000);
      last = t;
      g.clearRect(0, 0, W, H);
      bits.forEach(function (b) {
        b.y += b.v * dt;
        b.x += Math.sin(t / 1100 + b.p) * 18 * dt;
        if (b.y > H + 12) { b.y = -12; b.x = Math.random() * W; }
        g.save();
        g.translate(b.x, b.y);
        g.rotate(upright ? Math.sin(t / 900 + b.p) * 0.2 : t / 1300 + b.p);
        g.scale(b.r, b.r);
        g.beginPath();
        SHAPES[look.shape](g);
        g.globalAlpha = 0.85;
        g.fillStyle = b.c;
        g.fill();
        if (snow) { g.strokeStyle = 'rgba(120, 150, 185, 0.45)'; g.lineWidth = 1 / b.r; g.stroke(); }
        g.restore();
      });
      if (look.fireworks) {
        next -= dt;
        if (next <= 0) { burst(); next = 2.5 + Math.random() * 3; }
        sparks = sparks.filter(function (s) { return (s.life -= dt) > 0; });
        sparks.forEach(function (s) {
          s.vy += 45 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          g.globalAlpha = Math.min(1, s.life);
          g.fillStyle = s.c;
          g.beginPath();
          g.arc(s.x, s.y, 2, 0, 6.29);
          g.fill();
        });
        g.globalAlpha = 1;
      }
      requestAnimationFrame(frame);
    }

    size();
    window.addEventListener('resize', function () { if (window.innerWidth !== W) size(); });
    requestAnimationFrame(frame);
  }
})();
