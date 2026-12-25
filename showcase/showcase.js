(function () {
  'use strict';
  var M = window.MEMBERS;
  var LIME = getComputedStyle(document.documentElement).getPropertyValue('--lime').trim() || '#63b8ff';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s) { return document.querySelector(s); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function face(m) {
    if (m.nophoto) return el('span', 'face initials', m.name.split(' ').map(function (w) { return w[0]; }).join(''));
    var i = el('img', 'face');
    i.src = 'showcase/faces/' + m.id + '.jpg';
    i.alt = m.name;
    return i;
  }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(v) { v = clamp(v); return v * v * (3 - 2 * v); }

  var bizCount = M.reduce(function (n, m) { return n + m.biz.length; }, 0);
  $('#count-members').textContent = M.length;
  $('#count-biz').textContent = bizCount;

  /* ---------- 1. Opening: light -> FOR THE BOLD -> faces ---------- */
  var hero = $('#hero'), canvas = $('#light'), ctx = canvas.getContext('2d');
  var faceLayer = $('#faces'), W = 0, H = 0, dpr = 1, parts = [], spots = [], start = null, visible = true;

  var faceEls = M.map(function (m) {
    var w = el('figure', 'hero-face');
    w.appendChild(face(m));
    w.appendChild(el('figcaption', '', m.name));
    faceLayer.appendChild(w);
    return w;
  });

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = $('#stage').clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Face positions: centred rows under the headline.
    var cols = W < 620 ? 3 : W < 1000 ? 4 : 5;
    var rows = Math.ceil(M.length / cols);
    var top = H * (W < 620 ? 0.24 : 0.27), bottom = H * 0.94;
    var cw = Math.min(W * 0.94, 1000) / cols, rh = (bottom - top) / rows;
    var size = Math.floor(Math.min(cw * 0.66, rh - 30, 128));
    spots = M.map(function (m, i) {
      var r = Math.floor(i / cols), inRow = Math.min(cols, M.length - r * cols);
      return { x: W / 2 + (i % cols - (inRow - 1) / 2) * cw, y: top + rh * r + size / 2, s: size };
    });
    faceEls.forEach(function (f, i) {
      f.style.width = spots[i].s + 'px';
      f.style.left = spots[i].x - spots[i].s / 2 + 'px';
      f.style.top = spots[i].y - spots[i].s / 2 + 'px';
    });

    // Sample the headline into points.
    var off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    var o = off.getContext('2d');
    var lines = W < 760 ? ['FOR THE', 'BOLD'] : ['FOR THE BOLD'];
    var fs = 200;
    o.font = '900 ' + fs + 'px Montserrat, sans-serif';
    var widest = Math.max.apply(null, lines.map(function (l) { return o.measureText(l).width; }));
    fs = Math.min(fs * (W * 0.88) / widest, H * 0.26);
    o.font = '900 ' + fs + 'px Montserrat, sans-serif';
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    o.fillStyle = '#fff';
    lines.forEach(function (l, i) { o.fillText(l, W / 2, H * 0.45 + (i - (lines.length - 1) / 2) * fs); });
    var data = o.getImageData(0, 0, W, H).data, pts = [];
    var step = Math.max(3, Math.round(fs / 34));
    for (var y = 0; y < H; y += step) {
      for (var x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    }
    parts = pts.map(function (p, i) {
      var k = i % M.length, a = Math.random() * Math.PI * 2;
      return {
        tx: p[0], ty: p[1], k: k, a: a, rr: 0.5 + Math.random() * 0.12,
        sx: Math.random() * W, sy: Math.random() * H, d: Math.random() * 0.35,
        c: Math.random() < 0.16 ? '#ffffff' : LIME, size: step * 0.62
      };
    });
  }

  function progress() {
    var r = hero.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - H));
  }

  function frame(t) {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (start === null) start = t;
    var time = (t - start) / 1000;
    var intro = reduce ? 1 : time / 2.6;
    var p = progress();
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    var burst = Math.sin(Math.PI * clamp((p - 0.12) / 0.6));
    for (var i = 0; i < parts.length; i++) {
      var q = parts[i];
      var a = ease((intro - q.d) / 0.65);          // drift in
      var b = ease((p - 0.12 - q.d * 0.3) / 0.45); // break apart into faces
      var x = q.sx + (q.tx - q.sx) * a, y = q.sy + (q.ty - q.sy) * a;
      var s = spots[q.k], ang = q.a + (reduce ? 0 : time * 0.5);
      var fx = s.x + Math.cos(ang) * s.s * q.rr, fy = s.y + Math.sin(ang) * s.s * q.rr;
      var swirl = reduce ? 0 : burst * 60;
      x += (fx - x) * b + Math.cos(q.a * 3 + time) * swirl;
      y += (fy - y) * b + Math.sin(q.a * 3 + time) * swirl;
      if (!reduce) { x += Math.sin(time * 2 + q.a * 7) * 0.7; y += Math.cos(time * 1.7 + q.a * 5) * 0.7; }
      ctx.globalAlpha = (0.35 + 0.65 * a) * (1 - 0.55 * b);
      ctx.fillStyle = q.c;
      var sz = q.size * (1 - 0.4 * b);
      ctx.fillRect(x, y, sz, sz);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    faceEls.forEach(function (f, i) {
      var v = ease((p - 0.5 - i * 0.012) / 0.18);
      f.style.opacity = v;
      f.style.transform = 'scale(' + (0.6 + 0.4 * v) + ')';
      f.style.pointerEvents = v > 0.9 ? 'auto' : 'none';
    });
    $('#hero-sub').style.opacity = Math.min(ease((intro - 0.9) / 0.4), 1 - ease((p - 0.04) / 0.16));
    $('#hero-after').style.opacity = ease((p - 0.6) / 0.2);
  }

  faceEls.forEach(function (f, i) {
    f.addEventListener('click', function () {
      select(M[i].id);
      $('#constellation').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // "Play it": scroll through the opening hands-free, for presenting.
  $('#play').addEventListener('click', function () {
    var from = window.scrollY, to = hero.offsetTop + hero.offsetHeight - H, t0 = null, stop = false;
    start = null;
    function cancel() { stop = true; }
    ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, cancel, { once: true, passive: true }); });
    window.scrollTo(0, hero.offsetTop);
    from = hero.offsetTop;
    function step(t) {
      if (stop) return;
      if (t0 === null) t0 = t;
      var v = clamp((t - t0 - 2800) / 4500);
      window.scrollTo(0, from + (to - from) * v);
      if (v < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  /* ---------- 2. Constellation ---------- */
  var sky = $('#sky'), lines = $('#sky-lines'), sctx = lines.getContext('2d');
  var nodes = [], selected = null, SW = 0, SH = 0, wide = true, skyVisible = false;
  var hub = el('div', 'hub');
  var logo = el('img');
  logo.src = 'showcase/logo.png';
  logo.alt = 'The Collective';
  hub.appendChild(logo);
  sky.appendChild(hub);

  M.forEach(function (m, i) {
    var btn = el('button', 'node');
    btn.type = 'button';
    btn.setAttribute('aria-label', m.name);
    btn.appendChild(face(m));
    btn.appendChild(el('span', 'node-name', m.name.split(' ')[0] + (m.id === 'scritchlow' || m.id === 'wilke' ? ' ' + m.name.split(' ')[1][0] + '.' : '')));
    btn.addEventListener('click', function () { select(selected === m.id ? null : m.id); });
    sky.appendChild(btn);
    var stars = m.biz.map(function (z) {
      var s = el('button', 'star');
      s.type = 'button';
      s.title = z.name;
      s.setAttribute('aria-label', z.name + ', ' + m.name);
      s.appendChild(el('span', '', z.name));
      s.addEventListener('click', function () { select(m.id); });
      sky.appendChild(s);
      return s;
    });
    nodes.push({ m: m, btn: btn, stars: stars, phase: i * 1.7 });
  });

  function skyLayout() {
    SW = sky.clientWidth;
    wide = SW >= 800;
    var cols = SW < 560 ? 3 : 4, rows = Math.ceil(M.length / cols);
    SH = wide ? Math.max(580, Math.min(800, window.innerHeight - 90)) : rows * 150 + 40;
    sky.style.height = SH + 'px';
    hub.style.display = wide ? '' : 'none';
    var d = Math.min(window.devicePixelRatio || 1, 2);
    lines.width = SW * d;
    lines.height = SH * d;
    sctx.setTransform(d, 0, 0, d, 0, 0);
    nodes.forEach(function (n, i) {
      if (wide) {
        // one ring around the Collective
        var a = -Math.PI / 2 + i / M.length * Math.PI * 2;
        n.x = SW / 2 + Math.cos(a) * (SW / 2 - 95);
        n.y = SH / 2 + Math.sin(a) * (SH / 2 - 95);
        n.orbit = 66;
      } else {
        var r = Math.floor(i / cols), inRow = Math.min(cols, M.length - r * cols), cw = SW / cols;
        n.x = SW / 2 + (i % cols - (inRow - 1) / 2) * cw;
        n.y = 20 + (SH - 40) / rows * (r + 0.5) + ((i % cols) % 2 ? 14 : -14);
        n.orbit = Math.min(cw * 0.42, 66);
      }
    });
  }

  function select(id) {
    selected = id;
    var panel = $('#member-panel');
    panel.textContent = '';
    nodes.forEach(function (n) {
      var on = n.m.id === id;
      n.btn.classList.toggle('on', on);
      n.btn.classList.toggle('dim', !!id && !on);
      n.btn.setAttribute('aria-pressed', on);
      n.stars.forEach(function (s) { s.classList.toggle('on', on); s.classList.toggle('dim', !!id && !on); });
    });
    panel.classList.toggle('open', !!id);
    if (!id) return;
    var m = M.filter(function (x) { return x.id === id; })[0];
    var close = el('button', 'close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', function () { select(null); });
    panel.appendChild(close);
    var head = el('div', 'panel-head');
    head.appendChild(face(m));
    var t = el('div');
    t.appendChild(el('h3', '', m.name));
    t.appendChild(el('p', 'role', m.role));
    head.appendChild(t);
    panel.appendChild(head);
    if (!m.biz.length) panel.appendChild(el('p', '', 'Info coming soon.'));
    var ul = el('ul');
    m.biz.forEach(function (z) {
      var li = el('li'), name = el(z.url ? 'a' : 'b', 'biz', z.name);
      if (z.url) { name.href = z.url; name.target = '_blank'; name.rel = 'noopener'; }
      li.appendChild(name);
      li.appendChild(el('span', '', z.what));
      ul.appendChild(li);
    });
    panel.appendChild(ul);
  }

  function skyFrame(t) {
    requestAnimationFrame(skyFrame);
    if (!skyVisible) return;
    var time = reduce ? 0 : t / 1000;
    sctx.clearRect(0, 0, SW, SH);
    var cx = SW / 2, cy = SH / 2;
    nodes.forEach(function (n) {
      var on = n.m.id === selected, dim = selected && !on;
      var x = n.x + Math.sin(time * 0.6 + n.phase) * 7, y = n.y + Math.cos(time * 0.5 + n.phase) * 7;
      n.btn.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
      sctx.strokeStyle = LIME;
      sctx.lineWidth = 1;
      sctx.globalAlpha = on ? 0.55 : dim ? 0.03 : 0.11;
      if (wide) { sctx.beginPath(); sctx.moveTo(cx, cy); sctx.lineTo(x, y); sctx.stroke(); }
      n.stars.forEach(function (s, j) {
        var a = n.phase + j / n.stars.length * Math.PI * 2 + time * (on ? 0.12 : 0.25);
        var R = on ? n.orbit * 1.3 : n.orbit * 0.82;
        var px = Math.max(8, Math.min(SW - 8, x + Math.cos(a) * R)), py = y + Math.sin(a) * R * 0.9;
        s.style.transform = 'translate(' + px + 'px,' + py + 'px) translate(-50%,-50%)';
        sctx.globalAlpha = on ? 0.9 : dim ? 0.08 : 0.3;
        sctx.beginPath(); sctx.moveTo(x, y); sctx.lineTo(px, py); sctx.stroke();
      });
    });
    // travelling spark on each spoke
    sctx.fillStyle = LIME;
    nodes.forEach(function (n, i) {
      if (!wide || reduce || (selected && n.m.id !== selected)) return;
      var v = (time * 0.22 + i * 0.13) % 1;
      sctx.globalAlpha = Math.sin(v * Math.PI) * 0.8;
      sctx.beginPath(); sctx.arc(cx + (n.x - cx) * v, cy + (n.y - cy) * v, 2, 0, 7); sctx.fill();
    });
    sctx.globalAlpha = 1;
  }

  /* ---------- 3. Who can help me? ---------- */
  // Words people type -> tags on businesses. The first tag in each list counts most.
  var NEEDS = [
    [/logo|brand|design/, 'logo brand marketing advertising printing'],
    [/market|advertis|customers|social|promot|grow/, 'marketing advertising promotion'],
    [/web ?site|online|hosting|computer|\btech|\bai\b/, 'website hosting online'],
    [/video|commercial|film/, 'video'],
    [/photo|headshot|picture/, 'photography headshots'],
    [/print|flyer|sign|shirt|merch|business card/, 'printing'],
    [/restaurant|food truck|menu/, 'restaurant food marketing insurance'],
    [/wedding|bride|marry|marri/, 'wedding cake photography hair'],
    [/cater|food|eat|lunch|dinner|hungry/, 'catering food restaurant'],
    [/cake|bak|dessert|treat|birthday/, 'bakery cake dessert'],
    [/coffee|caffeine/, 'coffee cafe'],
    [/snow|plow|lawn|yard|landscap|grass|concrete/, 'snow landscaping lawn'],
    [/insur|financ|money|retire/, 'insurance financial'],
    [/hair|salon|beauty|spa|relax|massage/, 'hair salon spa beauty'],
    [/gym|fit|work ?out|healthy|exercise|shape/, 'fitness gym workout'],
    [/volleyball|sport|kid|athlet|team sport/, 'volleyball sports athletes'],
    [/nurse|home care|health|caregiv|cpr|staff|hir/, 'health nurse cpr staffing homecare'],
    [/ride|transport|appointment/, 'transport'],
    [/office|desk|work from|meeting|space|podcast|studio/, 'coworking office meeting studio'],
    [/coach|mentor|consult|sales|stuck|advice|strategy|plan/, 'consulting coaching strategy incubator'],
    [/book|writ|author|story/, 'author writing book'],
    [/event|team ?build|class|party/, 'events teambuilding classes'],
    [/shoe|sneaker/, 'shoes sneakers'],
    [/waste|product|science|manufactur/, 'science manufacturing waste product']
  ];

  function search(q) {
    var out = $('#results');
    out.textContent = '';
    q = q.trim().toLowerCase();
    if (!q) return;
    var want = {};
    NEEDS.forEach(function (n) {
      if (n[0].test(q)) n[1].split(' ').forEach(function (tag, i) { want[tag] = Math.max(want[tag] || 0, i ? 2 : 3); });
    });
    var words = q.split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3 && !/^(need|want|some|help|looking|have|with|for|opening|starting|business|someone)$/.test(w); });
    var hits = [];
    M.forEach(function (m) {
      m.biz.forEach(function (z) {
        var score = 0;
        z.tags.forEach(function (t) { score += want[t] || 0; });
        var hay = (z.name + ' ' + z.what + ' ' + m.name).toLowerCase();
        words.forEach(function (w) { if (hay.indexOf(w) > -1) score += 2; });
        if (score) hits.push({ m: m, z: z, score: score });
      });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    var byMember = {}, list = [];
    hits.forEach(function (h) {
      if (!byMember[h.m.id]) { byMember[h.m.id] = { m: h.m, biz: [] }; list.push(byMember[h.m.id]); }
      byMember[h.m.id].biz.push(h.z);
    });
    if (!list.length) {
      out.appendChild(el('p', 'none', 'No match yet. That is a good one to ask the room.'));
      return;
    }
    list.slice(0, 6).forEach(function (r, i) {
      var card = el('button', 'result');
      card.type = 'button';
      card.style.animationDelay = i * 70 + 'ms';
      card.appendChild(face(r.m));
      var t = el('span', 'result-text');
      t.appendChild(el('strong', '', r.m.name));
      r.biz.slice(0, 2).forEach(function (z) { t.appendChild(el('span', '', z.name + ' · ' + z.what)); });
      card.appendChild(t);
      card.addEventListener('click', function () {
        select(r.m.id);
        $('#constellation').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      });
      out.appendChild(card);
    });
  }

  var input = $('#need'), typing = null;
  input.addEventListener('input', function () { clearTimeout(typing); search(input.value); });
  $('#ask').addEventListener('submit', function (e) { e.preventDefault(); search(input.value); input.blur(); });
  ['I need a logo', 'I’m opening a restaurant', 'I’m getting married', 'My lot is full of snow', 'I need new headshots', 'I need somewhere to work'].forEach(function (s) {
    var c = el('button', 'chip', s);
    c.type = 'button';
    c.addEventListener('click', function () {
      clearTimeout(typing);
      var i = 0;
      input.value = '';
      (function type() {
        input.value = s.slice(0, ++i);
        if (i < s.length) typing = setTimeout(type, reduce ? 0 : 28);
        else search(s);
      })();
    });
    $('#chips').appendChild(c);
  });

  /* ---------- start ---------- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    new IntersectionObserver(function (e) { skyVisible = e[0].isIntersecting; }).observe(sky);
  } else skyVisible = true;

  var lastW = 0, lastH = 0;
  window.addEventListener('resize', function () {
    // Phone toolbars change the height while scrolling; only rebuild on real changes.
    if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
    lastW = window.innerWidth; lastH = window.innerHeight;
    layout(); skyLayout();
  });
  var fonts = document.fonts ? document.fonts.load('900 100px Montserrat').catch(function () {}) : Promise.resolve();
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
    lastW = window.innerWidth; lastH = window.innerHeight;
    layout(); skyLayout();
    requestAnimationFrame(frame);
    requestAnimationFrame(skyFrame);
  });
})();
