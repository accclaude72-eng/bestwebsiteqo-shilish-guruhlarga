// Best Academy — visual effects: interactive snow, intro, button ripple, sparks, flask mascot.
// Written for this site (inspired by the snow idea on movir.lol); no external libraries.
const FX = (() => {
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const isDark = () => document.documentElement.classList.contains('dark');

  // ======================================================================
  // SNOW: snow banks on buttons/logo that can be knocked off, plus light snowfall.
  // Knocked-off snow slowly builds up again after a pause.
  // ======================================================================
  const Snow = (() => {
    const CELL = 2;                 // width of one snow column (px)
    const REGROW_DELAY = 9000;      // ms after the last touch before snow starts building up again
    const REGROW_RATE = 0.9;        // px per second
    const MAX_PARTS = 400;
    const TARGETS = '.site-header .brand, .site-header .lang, .site-header .btn, .site-header .menu-btn, .site-header .icon-toggle, .hero .cta .btn, .proof, .final .btn, .tg-float';
    let canvas = null, ctx = null, vw = 0, vh = 0, dpr = 1, raf = null, last = 0, on = false;
    let ledges = []; const parts = []; const flakes = [];
    let ptr = null, prev = null;
    const rnd = (n) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

    function profile(n, seed) {
      const h = new Array(n);
      for (let i = 0; i < n; i++) {
        const t = n > 1 ? i / (n - 1) : 0.5; const px = i * CELL;
        const w = 0.55 + 0.22 * Math.sin(px * 0.05 + seed) + 0.14 * Math.sin(px * 0.12 + seed * 2.3) + 0.1 * (rnd(seed * 97 + i) - 0.5);
        const taper = Math.min(1, Math.min(t, 1 - t) / 0.07);
        h[i] = Math.max(1.5, Math.min(7.5, (2 + 5.2 * Math.max(0, Math.min(1, w))) * (0.3 + 0.7 * taper)));
      }
      for (let k = 0; k < 2; k++) for (let i = 1; i < n - 1; i++) h[i] = (h[i - 1] + h[i] * 2 + h[i + 1]) / 4;
      h[0] = Math.min(h[0], 1.5); h[n - 1] = Math.min(h[n - 1], 1.5);
      return h;
    }
    function refresh() {
      if (!on) return;
      const els = [...document.querySelectorAll(TARGETS)];
      ledges = els.map((el, idx) => ledges.find((l) => l.el === el) || { el, seed: 1.3 + idx * 3.7, base: null, heights: null, lastHit: 0 });
    }
    // top surface of a rounded box at column x
    function surface(l, x) {
      const r = l.rect; const lx = Math.max(0, Math.min(r.width, x - r.left)); const rad = l.radius;
      let dy = 0;
      if (lx < rad) { const d = rad - lx; dy = rad - Math.sqrt(Math.max(0, rad * rad - d * d)); }
      else if (lx > r.width - rad) { const d = lx - (r.width - rad); dy = rad - Math.sqrt(Math.max(0, rad * rad - d * d)); }
      return r.top + dy;
    }
    function measure() {
      for (const l of ledges) {
        const el = l.el; const r = el.getBoundingClientRect();
        l.visible = el.isConnected && r.width > 14 && r.height > 10 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden';
        if (!l.visible) continue;
        l.rect = r;
        const br = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        l.radius = Math.min(br, r.height / 2, r.width / 2);
        const inset = 2; const n = Math.max(0, Math.floor((r.width - inset * 2) / CELL));
        l.x0 = r.left + inset;
        if (!l.base || l.base.length !== n) { l.base = profile(n, l.seed); l.heights = l.heights && l.heights.length === n ? l.heights : l.base.slice(); }
      }
    }
    function spawn(x, y, vx, vy, chunk) {
      if (parts.length >= MAX_PARTS) return;
      parts.push({ x, y, vx, vy, s: chunk ? 2.4 + Math.random() * 2.6 : 1.4 + Math.random() * 1.6, chunk, g: chunk ? 260 + Math.random() * 140 : 90 + Math.random() * 80,
        sway: chunk ? 6 + Math.random() * 10 : 14 + Math.random() * 18, f: 2 + Math.random() * 3, ph: Math.random() * 6.28, a: Math.random() * 3, spin: chunk ? (Math.random() - 0.5) * 7 : 0, life: 0, max: 2.4 + Math.random() * 1.2 });
    }
    // knock snow off where the pointer passes over a bank
    function disturb(x0, y0, x1, y1, power) {
      const now = performance.now();
      const dist = Math.hypot(x1 - x0, y1 - y0); const steps = Math.max(1, Math.ceil(dist / 4));
      const vx = (x1 - x0) * 8;
      for (const l of ledges) {
        if (!l.visible || !l.heights) continue;
        const r = l.rect;
        for (let s = 0; s <= steps; s++) {
          const x = x0 + ((x1 - x0) * s) / steps; const y = y0 + ((y1 - y0) * s) / steps;
          if (x < r.left - 6 || x > r.right + 6 || y < r.top - 14 || y > r.top + Math.min(16, r.height * 0.6)) continue;
          const c = Math.round((x - l.x0) / CELL); const rad = power;
          for (let i = Math.max(0, c - rad); i <= Math.min(l.heights.length - 1, c + rad); i++) {
            const h = l.heights[i]; if (h < 0.6) continue;
            const take = h * (1 - Math.abs(i - c) / (rad + 1)) * 0.95;
            l.heights[i] = Math.max(0, h - take);
            const cx = l.x0 + i * CELL; const top = surface(l, cx) - h;
            if (take > 2.2 && Math.random() < 0.55) spawn(cx, top, vx * (0.3 + Math.random() * 0.6) + (Math.random() - 0.5) * 60, -40 - Math.random() * 110, true);
            if (Math.random() < 0.7) spawn(cx, top + Math.random() * h, vx * 0.25 + (Math.random() - 0.5) * 90, -20 - Math.random() * 70, false);
          }
          l.lastHit = now;
        }
      }
    }
    function onMove(e) {
      const p = { x: e.clientX, y: e.clientY };
      if (prev) disturb(prev.x, prev.y, p.x, p.y, e.pointerType === 'touch' ? 6 : 4);
      prev = p; ptr = p;
    }
    function onDown(e) { prev = { x: e.clientX, y: e.clientY }; disturb(e.clientX - 1, e.clientY, e.clientX + 1, e.clientY, 9); }
    function onLeave() { prev = null; ptr = null; }
    function resize() {
      vw = window.innerWidth; vh = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
      canvas.style.width = vw + 'px'; canvas.style.height = vh + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = reduced ? 0 : vw < 768 ? 22 : 46;
      while (flakes.length < want) flakes.push(newFlake(true));
      flakes.length = want;
    }
    function newFlake(anywhere) {
      return { x: Math.random() * vw, y: anywhere ? Math.random() * vh : -10, r: 0.9 + Math.random() * 1.9, vy: 16 + Math.random() * 30, vx: 0, ph: Math.random() * 6.28, f: 0.6 + Math.random() * 1.2, sw: 8 + Math.random() * 18 };
    }
    function step(ts) {
      raf = null; if (!on) return;
      if (document.hidden) { last = 0; return; }
      const rawDt = last ? (ts - last) / 1000 : 0.016; last = ts;
      const dt = Math.min(0.05, rawDt);   // physics step (kept small for smooth motion)
      const rdt = Math.min(1, rawDt);     // real time, so snow regrows on time even on slow devices
      measure();
      const now = performance.now();
      // regrow banks
      for (const l of ledges) {
        if (!l.visible || !l.heights || now - l.lastHit < REGROW_DELAY) continue;
        for (let i = 0; i < l.heights.length; i++) if (l.heights[i] < l.base[i]) {
          l.heights[i] = Math.min(l.base[i], l.heights[i] + REGROW_RATE * rdt * (0.6 + rnd(i + l.seed) * 0.8));
          if (!reduced && Math.random() < 0.004) spawn(l.x0 + i * CELL, surface(l, l.x0 + i * CELL) - 30 - Math.random() * 40, 0, 20, false);
        }
      }
      // falling pieces
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.life += dt;
        if (p.life > p.max || p.y > vh + 20) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt; p.vx *= Math.max(0, 1 - (p.chunk ? 1.1 : 2) * dt);
        p.x += p.vx * dt + Math.sin(p.life * p.f + p.ph) * p.sway * dt; p.y += p.vy * dt; p.a += p.spin * dt;
      }
      // ambient snowfall (pushed away by the pointer)
      for (const f of flakes) {
        f.ph += dt * f.f;
        if (ptr) { const dx = f.x - ptr.x, dy = f.y - ptr.y, d = Math.hypot(dx, dy); if (d < 90 && d > 0.1) { const k = (90 - d) / 90; f.vx += (dx / d) * k * 900 * dt; f.y += (dy / d) * k * 40 * dt; } }
        f.vx *= Math.max(0, 1 - 2.5 * dt);
        f.x += (Math.sin(f.ph) * f.sw + f.vx) * dt; f.y += f.vy * dt;
        if (f.y > vh + 10 || f.x < -20 || f.x > vw + 20) Object.assign(f, newFlake(false));
      }
      draw();
      raf = requestAnimationFrame(step);
    }
    function draw() {
      ctx.clearRect(0, 0, vw, vh);
      const dark = isDark();
      // banks
      for (const l of ledges) {
        if (!l.visible || !l.heights) continue;
        for (let i = 0; i < l.heights.length; i++) {
          const h = l.heights[i]; if (h < 0.5) continue;
          const x = l.x0 + i * CELL; const bottom = surface(l, x + 1) + 1.5; const top = bottom - h;
          if (!dark) { ctx.fillStyle = 'rgba(30,58,110,.28)'; ctx.fillRect(x, top - 1, CELL, 1); } // thin outline so snow shows on white
          ctx.fillStyle = dark ? 'rgba(0,0,0,.45)' : 'rgba(30,58,110,.18)'; ctx.fillRect(x, bottom, CELL, 1.2);
          ctx.fillStyle = '#ffffff'; ctx.fillRect(x, top, CELL, h);
          if (h > 3.5 && rnd(i * 7 + l.seed) > 0.7) { ctx.fillStyle = '#e3efff'; ctx.fillRect(x, top + 1 + Math.floor(rnd(i) * (h - 2)), 1, 1); }
          ctx.fillStyle = dark ? '#a9cdf5' : '#9cc0ea'; ctx.fillRect(x, bottom - 1.2, CELL, 1.2);
        }
      }
      // knocked-off pieces
      for (const p of parts) {
        const k = p.life / p.max; ctx.globalAlpha = k < 0.7 ? 1 : Math.max(0, 1 - (k - 0.7) / 0.3);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.fillStyle = dark ? 'rgba(0,0,0,.35)' : 'rgba(30,58,110,.3)'; ctx.fillRect(-p.s / 2 - 0.5, -p.s / 2 + 0.8, p.s + 1, p.s + 0.5);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
        if (p.chunk) { ctx.fillStyle = '#b4d3f6'; ctx.fillRect(-p.s / 2, p.s / 2 - 1, p.s, 1); }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      // snowflakes: white with a soft blue edge so they are clear on light pages too
      for (const f of flakes) {
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        if (dark) { ctx.shadowColor = 'rgba(255,255,255,.75)'; ctx.shadowBlur = 5; ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill(); }
        else { ctx.shadowColor = 'rgba(30,70,140,.55)'; ctx.shadowBlur = 3; ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 0.7; ctx.strokeStyle = 'rgba(60,110,180,.55)'; ctx.stroke(); }
        ctx.shadowBlur = 0;
      }
    }
    const loop = () => { if (!raf && on) raf = requestAnimationFrame(step); };
    function start() {
      if (on) return refresh();
      on = true;
      canvas = document.createElement('canvas'); canvas.className = 'snow-canvas'; canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas); ctx = canvas.getContext('2d');
      resize(); refresh();
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      document.addEventListener('visibilitychange', loop);
      loop();
    }
    function stop() {
      on = false; if (raf) cancelAnimationFrame(raf); raf = null;
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', loop);
      canvas && canvas.remove(); canvas = null; ledges = []; parts.length = 0;
    }
    return { start, stop, refresh, get on() { return on; } };
  })();

  // ======================================================================
  // INTRO: logo with a shine, once per visit
  // ======================================================================
  function intro() {
    if (reduced || sessionStorage.getItem('ba-intro-seen')) return;
    sessionStorage.setItem('ba-intro-seen', '1');
    const o = document.createElement('div'); o.className = 'intro'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = `<div class="intro-orbit"><span></span><span></span><span></span></div><div class="intro-logo">${brandHtml()}<i class="intro-shine"></i></div>`;
    document.body.appendChild(o);
    setTimeout(() => o.classList.add('out'), 1400);
    setTimeout(() => o.remove(), 2100);
  }

  // ======================================================================
  // RIPPLE on buttons
  // ======================================================================
  function ripples() {
    document.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('.btn, .chip, .mob-bar a'); if (!b || reduced) return;
      const r = b.getBoundingClientRect(); const s = Math.max(r.width, r.height) * 2;
      const sp = document.createElement('span'); sp.className = 'ripple';
      sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      b.appendChild(sp); setTimeout(() => sp.remove(), 650);
    });
  }

  // ======================================================================
  // SPARKS: chemistry-coloured burst (used after an application is sent)
  // ======================================================================
  function sparks(el, n = 28) {
    if (reduced || !el) return;
    const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2; const cy = r.top + r.height / 2;
    const cs = getComputedStyle(document.documentElement);
    const colors = [cs.getPropertyValue('--accent'), cs.getPropertyValue('--cyan'), cs.getPropertyValue('--mint'), '#facc15', '#f472b6'].map((c) => c.trim()).filter(Boolean);
    for (let i = 0; i < n; i++) {
      const d = document.createElement('i'); d.className = 'spark';
      const size = 4 + Math.random() * 6; const ang = Math.random() * Math.PI * 2; const dist = 60 + Math.random() * 120;
      d.style.cssText = `left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;background:${colors[i % colors.length]};border-radius:${Math.random() < 0.5 ? '50%' : '2px'}`;
      document.body.appendChild(d);
      d.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist + 40}px)) scale(.3) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
        { duration: 800 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => d.remove();
    }
  }

  // ======================================================================
  // MASCOT: a little chemistry flask that floats, blinks, follows the cursor with its eyes,
  // waves on hover and talks when clicked.
  // ======================================================================
  const Mascot = (() => {
    let el = null, msgTimer = null, idleTimer = null, clicks = 0, clickReset = null, i = 0;
    const lines = () => [
      t('Salom! Kimyoni birga o\'rganamizmi? 🧪'),
      t('Bilasizmi? Suv molekulasi H₂O — 2 ta vodorod va 1 ta kislorod.'),
      t('Natijalar sahifasida o\'quvchilarimizning sertifikatlari bor! 🏆'),
      t('Birinchi qadam — ro\'yxatdan o\'tish. 1 daqiqa vaqt oladi!'),
      t('Oltin belgisi Au — lotincha «aurum» so\'zidan. ✨'),
      t('Savolingiz bormi? Telegram orqali yozing — ustoz javob beradi.'),
    ];
    function say(text, ms = 5200, withCta = false) {
      if (!el) return;
      const b = el.querySelector('.m-bubble');
      b.innerHTML = `${esc(text)}${withCta ? `<a href="/royxatdan-otish" class="m-cta">${esc(t('Yozilish'))} →</a>` : ''}`;
      el.classList.add('talking'); clearTimeout(msgTimer);
      msgTimer = setTimeout(() => el && el.classList.remove('talking'), ms);
      if (withCta && typeof bindLinks === 'function') bindLinks(b);
    }
    function lookAt(x, y) {
      if (!el) return;
      const r = el.querySelector('svg').getBoundingClientRect(); const cx = r.left + r.width / 2; const cy = r.top + r.height * 0.55;
      const a = Math.atan2(y - cy, x - cx); const d = Math.min(1, Math.hypot(x - cx, y - cy) / 300);
      el.querySelectorAll('.m-pupil').forEach((p) => p.setAttribute('transform', `translate(${Math.cos(a) * 3.2 * d} ${Math.sin(a) * 3.2 * d})`));
    }
    function start() {
      if (el || sessionStorage.getItem('ba-mascot-hidden') || window.innerWidth < 900) return;
      el = document.createElement('div'); el.className = 'mascot'; el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', 'Kolba maskot');
      el.innerHTML = `<div class="m-bubble" role="status"></div><button type="button" class="m-x" aria-label="Yopish">×</button>
        <svg viewBox="0 0 120 150" width="84" height="105" aria-hidden="true">
          <defs><linearGradient id="mLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--cyan)"/><stop offset="1" stop-color="var(--mint)"/></linearGradient>
          <clipPath id="mFlask"><path d="M47 20h26v34l29 56c6 12-2 24-15 24H33c-13 0-21-12-15-24l29-56z"/></clipPath></defs>
          <ellipse class="m-shadow" cx="60" cy="146" rx="30" ry="4"/>
          <g class="m-arm-l"><path d="M24 96c-10 0-16-8-18-15" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" fill="none"/></g>
          <g class="m-arm-r"><path d="M96 96c10 0 16-8 18-15" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" fill="none"/></g>
          <g clip-path="url(#mFlask)"><rect x="0" y="0" width="120" height="150" fill="rgba(255,255,255,.55)"/>
            <path class="m-liquid" d="M0 92q15-8 30 0t30 0t30 0t30 0t30 0V160H0z" fill="url(#mLiquid)"/>
            <circle class="m-b1" cx="45" cy="128" r="3.5" fill="#fff" opacity=".8"/><circle class="m-b2" cx="70" cy="132" r="2.5" fill="#fff" opacity=".8"/><circle class="m-b3" cx="58" cy="136" r="4" fill="#fff" opacity=".7"/></g>
          <path d="M47 20h26v34l29 56c6 12-2 24-15 24H33c-13 0-21-12-15-24l29-56z" fill="none" stroke="var(--navy)" stroke-width="4" stroke-linejoin="round"/>
          <rect x="42" y="12" width="36" height="10" rx="4" fill="var(--navy)"/>
          <g class="m-eyes"><g><ellipse cx="48" cy="104" rx="7.5" ry="8.5" fill="#fff" stroke="var(--navy)" stroke-width="2"/><circle class="m-pupil" cx="48" cy="105" r="3.6" fill="#0a192f"/></g>
          <g><ellipse cx="72" cy="104" rx="7.5" ry="8.5" fill="#fff" stroke="var(--navy)" stroke-width="2"/><circle class="m-pupil" cx="72" cy="105" r="3.6" fill="#0a192f"/></g></g>
          <path class="m-mouth" d="M53 119q7 6 14 0" stroke="#0a192f" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <circle cx="40" cy="116" r="3.5" fill="#f472b6" opacity=".55"/><circle cx="80" cy="116" r="3.5" fill="#f472b6" opacity=".55"/>
        </svg>`;
      document.body.appendChild(el);
      // appear only after the visitor scrolls a little, so the mascot never covers the first screen
      onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
      el.querySelector('.m-x').onclick = (e) => { e.stopPropagation(); sessionStorage.setItem('ba-mascot-hidden', '1'); stop(); };
      const poke = () => {
        el.classList.remove('poke'); void el.offsetWidth; el.classList.add('poke');
        clicks++; clearTimeout(clickReset); clickReset = setTimeout(() => (clicks = 0), 1500);
        if (clicks >= 5) { clicks = 0; sparks(el.querySelector('svg'), 40); say(t('Bum! 💥 Mana bu haqiqiy kimyoviy reaksiya!'), 3500); return; }
        const L = lines(); say(L[i++ % L.length], 5200, i % 3 === 0);
      };
      el.addEventListener('click', poke);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
      window.addEventListener('pointermove', onPtr, { passive: true });
      idleTimer = setInterval(() => { if (!document.hidden && el && !el.classList.contains('talking') && Math.random() < 0.5) { const L = lines(); say(L[1 + Math.floor(Math.random() * (L.length - 1))], 5000); } }, 28000);
    }
    const onPtr = (e) => lookAt(e.clientX, e.clientY);
    let greeted = false;
    function onScroll() {
      if (!el) return;
      const show = window.scrollY > Math.min(420, window.innerHeight * 0.5);
      el.classList.toggle('m-show', show);
      if (show && !greeted) { greeted = true; setTimeout(() => say(lines()[0], 6000, true), 900); }
    }
    function stop() { clearTimeout(msgTimer); clearInterval(idleTimer); window.removeEventListener('pointermove', onPtr); window.removeEventListener('scroll', onScroll); el && el.remove(); el = null; }
    return { start, stop };
  })();

  return { Snow, Mascot, intro, ripples, sparks, reduced };
})();
