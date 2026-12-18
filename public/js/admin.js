// Admin panel: /admin, /admin/arizalar, /admin/kurslar, /admin/guruhlar, /admin/ustozlar, /admin/natijalar, /admin/kontent
const NAVS = [
  { to: '/admin', label: 'Umumiy', icon: 'layout', exact: true },
  { to: '/admin/arizalar', label: 'Kelgan arizalar', icon: 'inbox' },
  { to: '/admin/kurslar', label: 'Kurslar', icon: 'book' },
  { to: '/admin/guruhlar', label: 'Guruhlar', icon: 'users' },
  { to: '/admin/ustozlar', label: 'Ustozlar', icon: 'grad' },
  { to: '/admin/natijalar', label: 'Natijalar', icon: 'award' },
  { to: '/admin/kontent', label: 'Kontent', icon: 'settings' },
];
const A = (url, opts = {}) => api(url, { ...opts, onUnauthorized: () => showLogin() });
let NEW_COUNT = 0; let LAST_TOTAL = null; let pollTimer = null;

// ---------------- login ----------------
function showLogin() {
  clearInterval(pollTimer);
  $('#root').innerHTML = `<div class="login-box"><div class="card">
    <span class="ic-box">${ic('lock', 'icon-lg')}</span>
    <h1 style="margin-top:1.25rem;font-size:1.5rem;font-weight:800">Administrator kirishi</h1>
    <p class="muted" style="margin-top:.5rem;font-size:.875rem">Bu bo'lim faqat administrator uchun ochiq. Davom etish uchun admin panel kirish kodini kiriting.</p>
    <form class="form" style="margin-top:1.5rem" id="lf"><div><label class="l" for="admin-code">Kirish kodi</label><input class="in mono" id="admin-code" type="password" autocomplete="off" placeholder="••••••" autofocus></div>
      <div id="lerr"></div><button class="btn btn-primary btn-block" style="height:3rem;border-radius:.85rem" type="submit" disabled>${ic('shield')}Kirish</button></form>
    <div style="display:flex;justify-content:space-between;margin-top:1.25rem;font-size:.75rem"><a href="/" style="color:var(--accent);font-weight:600">Saytga qaytish</a></div></div></div>`;
  const inp = $('#admin-code'); const btn = $('#lf button');
  inp.oninput = () => { btn.disabled = !inp.value.trim(); $('#lerr').innerHTML = ''; };
  $('#lf').onsubmit = async (e) => {
    e.preventDefault(); btn.disabled = true; btn.innerHTML = `${ic('loader', 'spin')}Kirish`;
    try {
      const r = await api('/api/admin/login', { method: 'POST', body: { code: inp.value.trim() }, allowError: true });
      if (r && r.ok) return boot();
      $('#lerr').innerHTML = `<div class="alert">${ic('alert')}<p>${r && r.reason === 'too_many' ? "Juda ko'p urinish. 15 daqiqadan so'ng qaytadan urinib ko'ring." : r && r.reason === 'not_configured' ? "Kirish kodi hali sozlanmagan. Serverdagi ADMIN_CODE sozlamasini kiriting." : "Kod noto'g'ri. Qaytadan urinib ko'ring."}</p></div>`;
    } catch { $('#lerr').innerHTML = `<div class="alert">${ic('alert')}<p>Tekshirishda xatolik yuz berdi. Qaytadan urinib ko'ring.</p></div>`; }
    btn.disabled = false; btn.innerHTML = `${ic('shield')}Kirish`;
  };
}

// ---------------- shell ----------------
function navHtml() {
  const p = location.pathname.replace(/\/$/, '');
  return NAVS.map((n) => { const on = n.exact ? p === n.to : p.startsWith(n.to);
    return `<a href="${n.to}" class="${on ? 'on' : ''}"><span>${ic(n.icon)}${n.label}</span>${n.to === '/admin/arizalar' && NEW_COUNT > 0 ? `<span class="cnt">${NEW_COUNT}</span>` : ''}</a>`; }).join('');
}
function shell() {
  $('#root').innerHTML = `<div class="admin">
    <aside class="side"><a href="/admin" style="padding:0 .5rem">${brandHtml()}</a><nav id="sideNav"></nav>
      <div class="bottom"><a href="/">Saytga qaytish</a><button type="button" data-logout>${ic('logout')}Chiqish</button></div></aside>
    <div class="admin-main"><header class="admin-top"><div style="display:flex;align-items:center;gap:.5rem">
      <button class="menu-btn mob-only" style="border-radius:.75rem" id="mBtn" aria-label="Menyu">${ic('menu', 'icon-lg')}</button>
      <p class="h" style="font-weight:700;font-size:.95rem">Boshqaruv paneli</p></div><span class="badge" id="newBadge"></span></header>
      <div class="admin-body" id="page"></div></div></div>
    <div id="msheet"><div class="sheet-backdrop" data-sc></div><aside class="sheet left dark"><p class="h" style="font-weight:800;padding:0 .5rem">Admin panel</p><nav id="mobNav"></nav>
      <div class="bottom" style="margin-top:1.5rem;border-top:1px solid rgba(255,255,255,.1);padding-top:1rem"><button type="button" data-logout style="color:rgba(255,255,255,.7)">${ic('logout')}Chiqish</button></div></aside></div>`;
  $('#mBtn').onclick = () => document.body.classList.add('sheet-open');
  $$('[data-sc]').forEach((x) => (x.onclick = () => document.body.classList.remove('sheet-open')));
  $$('[data-logout]').forEach((b) => (b.onclick = async () => { await api('/api/admin/logout', { method: 'POST', allowError: true }); showLogin(); }));
  updateNav();
}
function updateNav() {
  if (!$('#sideNav')) return;
  $('#sideNav').innerHTML = navHtml(); $('#mobNav').innerHTML = navHtml();
  const b = $('#newBadge'); b.textContent = `${NEW_COUNT} yangi ariza`;
  b.style.cssText = NEW_COUNT > 0 ? 'background:#e8f4ff;color:#0a6f86' : 'background:#f4f5f7;color:var(--muted)';
  $$('#sideNav a, #mobNav a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.body.classList.remove('sheet-open'); go(a.getAttribute('href')); }));
}
async function poll() {
  try {
    const r = await A('/api/admin/new-count');
    if (LAST_TOTAL != null && r.total > LAST_TOTAL) {
      toast('Yangi ariza keldi!');
      if (typeof onNewApplications === 'function') onNewApplications(r.total - LAST_TOTAL);
    }
    LAST_TOTAL = r.total; NEW_COUNT = r.count; updateNav();
  } catch {}
}
let onNewApplications = null;
const PAGES = { '/admin': pageDashboard, '/admin/arizalar': pageApplications, '/admin/kurslar': pageCourses, '/admin/guruhlar': pageGroups, '/admin/ustozlar': pageTeachers, '/admin/natijalar': pageResults, '/admin/kontent': pageContent };
function go(href) { history.pushState({}, '', href); route(); }
async function route() {
  onNewApplications = null;
  const p = location.pathname.replace(/\/$/, '');
  updateNav();
  const page = $('#page'); page.innerHTML = `<div class="skel" style="height:8rem"></div>`;
  try { await (PAGES[p] || pageDashboard)(page); } catch (e) { if (e.status !== 401) page.innerHTML = `<div class="alert">${ic('alert')}<p>Ma'lumotlarni yuklashda xatolik: ${esc(e.message)}</p></div>`; }
  window.scrollTo(0, 0);
}
window.addEventListener('popstate', route);

// ---------------- generic record dialog ----------------
function fieldHtml(f, v) {
  const id = `f-${f.name}`; const req = f.required ? ' <span class="req">*</span>' : '';
  const label = `<label class="l" for="${id}">${esc(f.label)}${req}</label>`;
  const hint = f.hint ? `<p class="hint">${esc(f.hint)}</p>` : '';
  if (f.type === 'textarea') return `<div>${label}<textarea class="in" id="${id}" name="${f.name}" rows="${f.rows || 3}" placeholder="${esc(f.placeholder || '')}">${esc(v ?? '')}</textarea>${hint}</div>`;
  if (f.type === 'select') return `<div>${label}<select class="in" id="${id}" name="${f.name}"><option value="">Tanlang</option>${f.options.map((o) => `<option value="${esc(o.value)}" ${String(o.value) === String(v ?? '') ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select>${hint}</div>`;
  if (f.type === 'switch') return `<div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;background:var(--tint-soft);border-radius:1rem;padding:.85rem 1rem"><div><p style="font-weight:600;font-size:.875rem">${esc(f.label)}</p>${hint}</div><label class="switch"><input type="checkbox" name="${f.name}" ${v ? 'checked' : ''}><span></span></label></div>`;
  if (f.type === 'file') return `<div>${label}<div class="photo-up"><div class="pv" data-pv="${f.name}">${v ? `<img src="${esc(v)}" alt="">` : ic('image', 'icon-lg')}</div><div style="flex:1"><input type="hidden" name="${f.name}" value="${esc(v || '')}"><input type="file" accept="image/*" data-file="${f.name}" class="in" style="padding:.55rem;height:auto;font-size:.8rem"><p class="hint" data-st="${f.name}">${v ? 'Rasm yuklangan. Almashtirish uchun yangisini tanlang.' : 'JPG yoki PNG'}</p></div></div>${hint}</div>`;
  return `<div>${label}<input class="in" id="${id}" name="${f.name}" type="${f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'}" ${f.type === 'number' ? 'step="any"' : ''} value="${esc(v ?? '')}" placeholder="${esc(f.placeholder || '')}">${hint}</div>`;
}
function recordDialog({ title, description, fields, initial = {}, onSubmit }) {
  const m = openModal(`<div style="padding:1.75rem"><button class="icon-btn x" data-close aria-label="Yopish">${ic('x')}</button>
    <h2 style="font-size:1.25rem;font-weight:800">${esc(title)}</h2>${description ? `<p class="muted" style="font-size:.85rem;margin-top:.3rem">${esc(description)}</p>` : ''}
    <form class="form" style="margin-top:1.25rem" novalidate>${fields.map((f) => fieldHtml(f, initial[f.name])).join('')}<div data-err></div>
    <div style="display:flex;justify-content:flex-end;gap:.5rem;margin-top:.5rem"><button type="button" class="btn btn-outline" data-close>Bekor qilish</button><button type="submit" class="btn btn-primary">${ic('save')}Saqlash</button></div></form></div>`);
  const form = $('form', m.el); let uploading = 0;
  $$('[data-file]', form).forEach((inp) => (inp.onchange = async () => {
    const file = inp.files[0]; if (!file) return; const name = inp.dataset.file; const st = $(`[data-st="${name}"]`, form);
    uploading++; st.textContent = 'Yuklanmoqda...';
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const r = await A('/api/admin/upload', { method: 'POST', body: { dataUrl } });
      $(`input[name="${name}"]`, form).value = r.url; $(`[data-pv="${name}"]`, form).innerHTML = `<img src="${r.url}" alt="">`; st.textContent = 'Rasm yuklandi ✓';
    } catch { st.textContent = "Rasmni yuklab bo'lmadi. Boshqa fayl tanlang."; }
    uploading--;
  }));
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (uploading) return toast('Rasm yuklanishini kuting...');
    const data = {};
    for (const f of fields) {
      const el = form.elements[f.name];
      data[f.name] = f.type === 'switch' ? el.checked : f.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value.trim();
      if (f.required && (data[f.name] === '' || data[f.name] == null)) { $('[data-err]', form).innerHTML = `<div class="alert">${ic('alert')}<p>«${esc(f.label)}» maydonini to'ldiring.</p></div>`; return; }
    }
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.innerHTML = `${ic('loader', 'spin')}Saqlanmoqda`;
    try { await onSubmit(data); m.close(); toast('Saqlandi'); } catch (err) { btn.disabled = false; btn.innerHTML = `${ic('save')}Saqlash`; $('[data-err]', form).innerHTML = `<div class="alert">${ic('alert')}<p>Saqlashda xatolik: ${esc(err.message)}</p></div>`; }
  };
}
function crudHandlers(entity, reload) {
  return {
    create: async (d) => { await A(`/api/admin/${entity}`, { method: 'POST', body: d }); reload(); },
    update: async (id, d) => { await A(`/api/admin/${entity}/${id}`, { method: 'PUT', body: d }); reload(); },
    remove: async (id, text) => { if (await confirmBox({ text })) { await A(`/api/admin/${entity}/${id}`, { method: 'DELETE' }); toast("O'chirildi"); reload(); } },
  };
}
const actBtns = (id) => `<div class="acts"><button class="icon-btn" data-edit="${id}" aria-label="Tahrirlash">${ic('pencil')}</button><button class="icon-btn danger" data-del="${id}" aria-label="O'chirish">${ic('trash')}</button></div>`;
const head = (title, sub, btn) => `<div class="page-title"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${btn || ''}</div>`;

// ---------------- dashboard ----------------
async function pageDashboard(page) {
  const [s, recent, sources] = await Promise.all([A('/api/admin/stats'), A('/api/admin/recent'), A('/api/admin/sources')]);
  const K = [['total', 'Jami arizalar', 'inbox', 'background:#e8f4ff;color:#0a6f86', '/admin/arizalar'], ['new', 'Yangi arizalar', 'clock', 'background:#fff6e5;color:#a5610a', '/admin/arizalar'], ['approved', 'Tasdiqlangan', 'checkc', 'background:#e8fbf3;color:#0a7d5a', '/admin/arizalar'], ['rejected', 'Rad etilgan', 'xc', 'background:#fdecec;color:#a12c2c', '/admin/arizalar'], ['students', "Ro'yxatdagi o'quvchilar", 'users', 'background:#eef2ff;color:#3a4a9f', '/admin/arizalar'], ['courses', 'Kurslar', 'book', 'background:var(--tint);color:var(--accent)', '/admin/kurslar'], ['groups', 'Faol guruhlar', 'users', 'background:#e8fbf3;color:#0a7d5a', '/admin/guruhlar']];
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5); const key = d.toISOString().slice(0, 10); return { label: `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}`, count: recent.filter((a) => String(a.created_date).slice(0, 10) === key).length }; });
  page.innerHTML = `${head("Umumiy ko'rinish", "Barcha ko'rsatkichlar bazadagi haqiqiy ma'lumotlardan olinadi.", `<a class="btn btn-primary btn-sm" href="/admin/arizalar" data-nav>Arizalarni ko'rish${ic('arrow')}</a>`)}
    <div class="kpis">${K.map(([k, l, i, st, to]) => `<a class="kpi" href="${to}" data-nav><div class="top"><span class="ic" style="${st}">${ic(i)}</span><span class="real">real ma'lumot</span></div><p class="v">${s[k] ?? 0}</p><p class="l">${l}</p></a>`).join('')}</div>
    <div class="dash-grid"><div class="panel"><h3>So'nggi 7 kundagi arizalar</h3><p class="muted" style="font-size:.8rem">Kunlar bo'yicha kelgan arizalar soni</p>${chartSvg(days)}</div>
      <div class="panel"><h3>So'nggi arizalar</h3><div style="margin-top:.75rem;display:grid;gap:.25rem">${recent.length ? recent.slice(0, 5).map((a) => `<a class="list-item" href="/admin/arizalar" data-nav><div style="min-width:0"><p style="font-weight:600;font-size:.9rem">${esc(a.full_name)}</p><p class="mono muted" style="font-size:11px">${esc(a.application_id)}</p><p class="muted" style="font-size:.75rem">${esc(a.course_name)} · ${esc(labelOf(KNOW, a.level) || '—')}</p><p class="muted" style="font-size:.72rem">${fmtDateTime(a.created_date)}</p></div><span class="badge st-${a.status}">${STATUS[a.status]}</span></a>`).join('') : `<div class="empty" style="padding:2rem">${ic('inbox', 'icon-lg')}<p class="muted" style="margin-top:.5rem;font-size:.875rem">Hozircha ariza kelmagan.</p></div>`}</div></div></div>
    <div class="panel" style="margin-top:1rem"><h3>Arizalar qayerdan kelyapti</h3><p class="muted" style="font-size:.8rem">«Qayerdan eshitdingiz?» javoblari va reklama havolalaridagi UTM belgilari bo'yicha</p>
      <div style="display:grid;gap:.6rem;margin-top:1rem">${sources.length ? (() => { const max = Math.max(...sources.map((x) => x.count)); const total = sources.reduce((a, x) => a + x.count, 0); return sources.map((x) => `<div style="display:grid;grid-template-columns:minmax(8rem,14rem) 1fr 4.5rem;gap:.75rem;align-items:center;font-size:.85rem"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(x.name)}">${esc(x.name)}</span><div class="pbar" style="margin:0"><div style="width:${Math.round((x.count / max) * 100)}%"></div></div><span class="mono muted" style="text-align:right">${x.count} · ${Math.round((x.count / total) * 100)}%</span></div>`).join(''); })() : '<p class="muted" style="font-size:.85rem">Hozircha ma\'lumot yo\'q.</p>'}</div></div>`;
  $$('[data-nav]', page).forEach((a) => (a.onclick = (e) => { e.preventDefault(); go(a.getAttribute('href')); }));
}
function chartSvg(days) {
  const W = 640, H = 240, L = 34, R = 12, T = 14, B = 30; const max = Math.max(2, ...days.map((d) => d.count));
  const x = (i) => L + (i * (W - L - R)) / (days.length - 1); const y = (v) => T + (H - T - B) * (1 - v / max);
  const pts = days.map((d, i) => [x(i), y(d.count)]);
  let path = `M${pts[0][0]},${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i]; const cx = (x0 + x1) / 2; path += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`; }
  const area = `${path} L${pts[pts.length - 1][0]},${H - B} L${pts[0][0]},${H - B} Z`;
  const ticks = [...new Set([0, Math.round(max / 2), max])];
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" style="margin-top:1rem"><defs><linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--cyan)" stop-opacity=".35"/><stop offset="100%" stop-color="var(--cyan)" stop-opacity=".02"/></linearGradient></defs>
    ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e2ecf5" stroke-dasharray="3 3"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${v}</text>`).join('')}
    <path d="${area}" fill="url(#af)"/><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    ${pts.map(([px, py], i) => `<circle cx="${px}" cy="${py}" r="3.5" fill="#fff" stroke="var(--accent)" stroke-width="2"><title>${days[i].label}: ${days[i].count} ariza</title></circle><text x="${px}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#64748b">${days[i].label}</text>`).join('')}</svg>`;
}

// ---------------- applications ----------------
const APP_F = { q: '', status: 'all', course_id: 'all', range: 'all', sort: '-created_date', limit: 100 };
async function pageApplications(page) {
  const [courses, groups] = await Promise.all([A('/api/admin/Course'), A('/api/admin/Group')]);
  let list = []; let fresh = 0; let debounce;
  page.innerHTML = `${head('Kelgan arizalar', "Har bir ariza bazada saqlanadi — sahifa yangilansa ham yo'qolmaydi.", `<div style="display:flex;gap:.5rem"><button class="btn btn-outline btn-sm" id="refresh">${ic('refresh')}Yangilash</button><button class="btn btn-primary btn-sm" id="csv">${ic('download')}CSV</button></div>`)}
    <div id="freshBar"></div>
    <div class="filters"><div class="search">${ic('search')}<input class="in sm" id="fq" placeholder="Ism, telefon yoki ariza raqami" value="${esc(APP_F.q)}"></div>
      <select class="in sm" id="fs"><option value="all">Barcha holatlar</option>${Object.entries(STATUS).map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <select class="in sm" id="fc"><option value="all">Barcha kurslar</option>${courses.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select>
      <select class="in sm" id="fr"><option value="all">Barcha vaqt</option><option value="1">Bugun</option><option value="7">So'nggi 7 kun</option><option value="30">So'nggi 30 kun</option></select>
      <select class="in sm" id="fo"><option value="-created_date">Eng yangi</option><option value="created_date">Eng eski</option></select></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;font-size:.8rem" class="muted"><p id="countLbl">Yuklanmoqda...</p><button class="hidden" style="color:var(--accent);font-weight:600" id="clr">Filtrlarni tozalash</button></div>
    <div class="panel" style="padding:0;overflow:hidden" id="listBox"></div><div id="more" style="text-align:center;margin-top:1rem"></div>`;
  $('#fs').value = APP_F.status; $('#fc').value = APP_F.course_id; $('#fr').value = APP_F.range; $('#fo').value = APP_F.sort;
  const filtered = () => APP_F.status !== 'all' || APP_F.course_id !== 'all' || APP_F.range !== 'all' || !!APP_F.q;
  async function load() {
    const qs = new URLSearchParams(APP_F).toString();
    list = await A(`/api/admin/applications?${qs}`);
    $('#countLbl').textContent = `${list.length} ta ariza ko'rsatilgan${filtered() ? ' (filtrlangan)' : ''}`;
    $('#clr').classList.toggle('hidden', !filtered());
    const box = $('#listBox');
    if (!list.length) { box.innerHTML = `<div style="text-align:center;padding:3rem 1rem"><span class="ic-box" style="margin:0 auto">${ic('inbox', 'icon-lg')}</span><p class="h" style="font-weight:700;margin-top:1rem">Ariza topilmadi</p><p class="muted" style="font-size:.85rem">Yangi ariza kelganda bu ro'yxat avtomatik yangilanadi.</p></div>`; $('#more').innerHTML = ''; return; }
    box.innerHTML = `<div class="desk-table table-wrap"><table class="t"><thead><tr><th>Ariza</th><th>O'quvchi</th><th>Kurs / guruh</th><th>Daraja</th><th>Sana</th><th>Holat</th><th></th></tr></thead><tbody>
      ${list.map((a) => `<tr class="click" data-open="${a.id}"><td class="mono" style="font-size:.75rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</td><td><p style="font-weight:600">${esc(a.full_name)}</p><p class="muted mono" style="font-size:.75rem">${esc(a.phone)}</p></td><td><p>${esc(a.course_name)}</p><p class="muted" style="font-size:.75rem">${esc(a.group_name || '')}</p></td><td class="muted">${esc(labelOf(KNOW, a.level) || '—')}</td><td class="muted" style="white-space:nowrap;font-size:.8rem">${fmtDateTime(a.created_date)}</td><td><span class="badge st-${a.status}">${STATUS[a.status]}</span></td><td><button class="icon-btn danger" data-delapp="${a.id}" aria-label="Arizani o'chirish">${ic('trash')}</button></td></tr>`).join('')}</tbody></table></div>
      <div class="mobile-cards" style="padding:.75rem">${list.map((a) => `<button class="m-card" data-open="${a.id}"><div style="display:flex;justify-content:space-between;gap:.5rem"><span class="mono" style="font-size:.75rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</span><span class="badge st-${a.status}">${STATUS[a.status]}</span></div><p style="font-weight:600;margin-top:.5rem">${esc(a.full_name)}</p><p class="muted mono" style="font-size:.75rem">${esc(a.phone)}</p><p class="muted" style="font-size:.8rem">${esc(a.course_name)} · ${esc(a.group_name || '')}</p><p class="muted" style="font-size:.72rem">${fmtDateTime(a.created_date)}</p></button>`).join('')}</div>`;
    $$('[data-open]', box).forEach((el) => (el.onclick = () => openApplication(list.find((x) => x.id === el.dataset.open))));
    $$('[data-delapp]', box).forEach((b) => (b.onclick = async (e) => { e.stopPropagation(); const a = list.find((x) => x.id === b.dataset.delapp); if (await confirmBox({ title: "Arizani o'chirish", text: `${a.full_name} (${a.application_id}) arizasi butunlay o'chiriladi.` })) { await A(`/api/admin/Application/${a.id}`, { method: 'DELETE' }); toast("Ariza o'chirildi"); refresh(); } }));
    $('#more').innerHTML = list.length === APP_F.limit ? `<button class="btn btn-outline btn-sm">Ko'proq yuklash</button>` : '';
    if ($('#more button')) $('#more button').onclick = () => { APP_F.limit += 100; load(); };
  }
  const refresh = () => { fresh = 0; $('#freshBar').innerHTML = ''; load(); poll(); };
  onNewApplications = (n) => { fresh += n; $('#freshBar').innerHTML = `<div class="newbar"><p>${fresh} ta yangi ariza keldi</p><button class="btn btn-primary btn-sm">Ko'rsatish</button></div>`; $('#freshBar button').onclick = refresh; };
  $('#fq').oninput = (e) => { clearTimeout(debounce); debounce = setTimeout(() => { APP_F.q = e.target.value.trim(); load(); }, 350); };
  [['#fs', 'status'], ['#fc', 'course_id'], ['#fr', 'range'], ['#fo', 'sort']].forEach(([s, k]) => ($(s).onchange = (e) => { APP_F[k] = e.target.value; load(); }));
  $('#clr').onclick = () => { Object.assign(APP_F, { q: '', status: 'all', course_id: 'all', range: 'all' }); $('#fq').value = ''; ['#fs', '#fc', '#fr'].forEach((s) => ($(s).value = 'all')); load(); };
  $('#refresh').onclick = refresh;
  $('#csv').onclick = () => {
    if (!list.length) return toast("Yuklash uchun ariza yo'q");
    downloadCsv(`arizalar-${new Date().toISOString().slice(0, 10)}.csv`, [['Ariza raqami', 'Ism va familiya', 'Telefon', 'Kurs', 'Guruh', 'Bilim darajasi', 'Yosh', 'Maktab/universitet', 'Izoh', 'Manba', 'Holat', "To'lov", 'Sana'], ...list.map((a) => [a.application_id, a.full_name, a.phone, a.course_name, a.group_name, labelOf(KNOW, a.level) || a.level, a.age ?? '', a.school, a.comment, a.source || '', STATUS[a.status], PAY[a.payment_status] || '', fmtDateTime(a.created_date)])]);
  };
  function openApplication(a) {
    let editing = false; let cur = { ...a };
    const m = openModal('<div id="appDlg"></div>');
    const draw = () => {
      const g = groups.filter((x) => x.course_id === cur.course_id);
      $('#appDlg', m.el).innerHTML = `<div style="padding:1.75rem"><button class="icon-btn x" data-x aria-label="Yopish">${ic('x')}</button>
        <div style="display:flex;flex-wrap:wrap;gap:.4rem;align-items:center"><span class="mono" style="font-size:.8rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</span><span class="badge st-${a.status}">${STATUS[a.status]}</span><span class="badge pay-${a.payment_status}">${PAY[a.payment_status] || ''}</span></div>
        <h2 style="font-size:1.4rem;font-weight:800;margin-top:.5rem">${esc(a.full_name)}</h2><p class="muted" style="font-size:.8rem">Ariza yuborilgan vaqt: ${fmtDateTime(a.created_date)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:1rem">${Object.entries(STATUS).map(([v, l]) => `<button class="btn btn-sm ${a.status === v ? 'btn-primary' : 'btn-outline'}" data-st="${v}">${v === 'approved' ? ic('check') : v === 'rejected' ? ic('x') : v === 'review' ? ic('rotate') : ''}${l}</button>`).join('')}</div>
        <div style="margin-top:1.25rem">${editing ? `<div class="form">
          <div class="row2"><div><label class="l">Ism va familiya</label><input class="in" data-k="full_name" value="${esc(cur.full_name)}"></div><div><label class="l">Telefon</label><input class="in" data-k="phone" value="${esc(cur.phone)}"></div></div>
          <div class="row2"><div><label class="l">Yosh</label><input class="in" data-k="age" inputmode="numeric" value="${esc(cur.age ?? '')}"></div><div><label class="l">Bilim darajasi</label><select class="in" data-k="level">${KNOW.map((k) => `<option value="${k.value}" ${k.value === cur.level ? 'selected' : ''}>${k.label}</option>`).join('')}</select></div></div>
          <div class="row2"><div><label class="l">Kurs</label><select class="in" data-k="course_id">${courses.map((c) => `<option value="${c.id}" ${c.id === cur.course_id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</select></div><div><label class="l">Guruh</label><select class="in" data-k="group_id"><option value="">—</option>${g.map((x) => `<option value="${x.id}" ${x.id === cur.group_id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div></div>
          <div class="row2"><div><label class="l">To'lov holati</label><select class="in" data-k="payment_status">${Object.entries(PAY).map(([v, l]) => `<option value="${v}" ${v === (cur.payment_status || 'unpaid') ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div><label class="l">Maktab / universitet</label><input class="in" data-k="school" value="${esc(cur.school || '')}"></div></div>
          <div><label class="l">Qo'shimcha izoh</label><textarea class="in" rows="3" data-k="comment">${esc(cur.comment || '')}</textarea></div>
          <div><label class="l">Admin izohi <span class="opt">(o'quvchi kabinetida ko'rinadi)</span></label><textarea class="in" rows="2" data-k="admin_note">${esc(cur.admin_note || '')}</textarea></div></div>`
        : `<div class="info-grid">${[['Telefon', `<a href="tel:${esc(String(a.phone).replace(/\s/g, ''))}" class="mono">${esc(a.phone)}</a>`], ['Yosh', esc(a.age ?? '—')], ['Kurs', esc(a.course_name || '—')], ['Guruh', esc(a.group_name || '—')], ['Bilim darajasi', esc(labelOf(KNOW, a.level) || '—')], ['Maktab / universitet', esc(a.school || '—')], ['Manba (qayerdan eshitgan)', esc(a.source || '—')]].map(([k, v]) => `<div class="info"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('')}</div>
          <div class="info" style="margin-top:.75rem"><div class="k">Qo'shimcha izoh</div><div class="v" style="font-weight:400">${esc(a.comment || '—')}</div></div>
          ${a.admin_note ? `<div class="info" style="margin-top:.75rem;background:#fff9ec;border-color:#ffe0a8"><div class="k" style="color:#a5610a">Admin izohi</div><div class="v" style="font-weight:400">${esc(a.admin_note)}</div></div>` : ''}
          <div style="display:flex;gap:.5rem;margin-top:.75rem;flex-wrap:wrap">${Object.entries(PAY).map(([v, l]) => `<button class="btn btn-sm ${a.payment_status === v ? 'btn-primary' : 'btn-outline'}" data-pay="${v}">${l}</button>`).join('')}</div>`}</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;margin-top:1.5rem;border-top:1px solid var(--border);padding-top:1rem">
          <button class="btn btn-ghost btn-danger btn-sm" data-del>${ic('trash')}Arizani o'chirish</button>
          <div style="display:flex;gap:.5rem">${editing ? `<button class="btn btn-outline btn-sm" data-cancel>Bekor qilish</button><button class="btn btn-primary btn-sm" data-save>${ic('save')}Saqlash</button>` : `<button class="btn btn-primary btn-sm" data-editapp>${ic('pencil')}Tahrirlash</button>`}</div></div></div>`;
      const d = $('#appDlg', m.el);
      $('[data-x]', d).onclick = m.close;
      const upd = async (patch) => { a = await A(`/api/admin/Application/${a.id}`, { method: 'PUT', body: patch }); cur = { ...a }; draw(); load(); poll(); };
      $$('[data-st]', d).forEach((b) => (b.onclick = async () => { if (b.dataset.st !== a.status) { await upd({ status: b.dataset.st }); toast(`Holat: ${STATUS[a.status]}`); } }));
      $$('[data-pay]', d).forEach((b) => (b.onclick = () => upd({ payment_status: b.dataset.pay })));
      $$('[data-k]', d).forEach((el) => (el.oninput = el.onchange = () => { cur[el.dataset.k] = el.value; if (el.dataset.k === 'course_id') { cur.group_id = ''; draw(); } }));
      if ($('[data-editapp]', d)) $('[data-editapp]', d).onclick = () => { editing = true; draw(); };
      if ($('[data-cancel]', d)) $('[data-cancel]', d).onclick = () => { editing = false; cur = { ...a }; draw(); };
      if ($('[data-save]', d)) $('[data-save]', d).onclick = async () => { await upd({ full_name: cur.full_name, phone: cur.phone, age: cur.age === '' ? null : cur.age, level: cur.level, course_id: cur.course_id, group_id: cur.group_id, payment_status: cur.payment_status, school: cur.school, comment: cur.comment, admin_note: cur.admin_note }); editing = false; draw(); toast('Saqlandi'); };
      $('[data-del]', d).onclick = async () => { if (await confirmBox({ title: "Arizani o'chirish", text: `${a.full_name} (${a.application_id}) arizasi butunlay o'chiriladi. Bu amalni ortga qaytarib bo'lmaydi.` })) { await A(`/api/admin/Application/${a.id}`, { method: 'DELETE' }); m.close(); toast("Ariza o'chirildi"); load(); poll(); } };
    };
    draw();
  }
  load();
}

// ---------------- courses ----------------
const COURSE_FIELDS = [
  { name: 'title', label: 'Kurs nomi', type: 'text', required: true, placeholder: "Kimyo — boshlang'ich daraja" }, { name: 'level', label: 'Daraja', type: 'select', required: true, options: LEVELS },
  { name: 'short_description', label: 'Qisqa tavsif', type: 'text', required: true }, { name: 'description', label: "To'liq tavsif", type: 'textarea', rows: 4 },
  { name: 'teacher_name', label: "O'qituvchi", type: 'text' }, { name: 'duration', label: 'Davomiyligi', type: 'text', placeholder: '3 oy' },
  { name: 'schedule', label: 'Haftalik jadval', type: 'text', placeholder: 'Haftada 3 kun · 60 daqiqa' }, { name: 'price_monthly', label: "Oylik narx (so'm)", type: 'number' },
  { name: 'seats_available', label: "Bo'sh joylar", type: 'number' }, { name: 'enrollment_status', label: 'Qabul holati', type: 'select', options: ENROLL }, { name: 'order', label: 'Tartib raqami', type: 'number' },
];
async function pageCourses(page) {
  const items = await A('/api/admin/Course'); const h = crudHandlers('Course', () => pageCourses(page));
  page.innerHTML = `${head('Kurslar', 'Narx, tavsif va qabul holatini shu yerdan boshqaring.', `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Yangi kurs</button>`)}
    <div class="panel" style="padding:0;overflow:hidden">${items.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Kurs</th><th>Daraja</th><th>Narx</th><th>Joylar</th><th>Qabul</th><th></th></tr></thead><tbody>${items.map((c) => `<tr><td><p style="font-weight:600">${esc(c.title)}</p><p class="muted" style="font-size:.75rem">${esc(c.schedule || '')}</p></td><td>${esc(labelOf(LEVELS, c.level) || c.level || '—')}</td><td class="mono" style="white-space:nowrap">${money(c.price_monthly)}</td><td>${c.seats_available ?? 0}</td><td><span class="badge s-${c.enrollment_status || 'closed'}">${esc(labelOf(ENROLL, c.enrollment_status) || '—')}</span></td><td>${actBtns(c.id)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted" style="padding:2rem;text-align:center">Hozircha kurs qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => recordDialog({ title: 'Yangi kurs', fields: COURSE_FIELDS, initial: { order: items.length + 1, enrollment_status: 'open', level: 'boshlangich' }, onSubmit: h.create });
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const c = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Kursni tahrirlash', fields: COURSE_FIELDS, initial: c, onSubmit: (d) => h.update(c.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const c = items.find((x) => x.id === b.dataset.del); h.remove(c.id, `«${c.title}» kursi o'chiriladi.`); }));
}

// ---------------- groups ----------------
async function pageGroups(page) {
  const [items, courses, teachers] = await Promise.all([A('/api/admin/Group'), A('/api/admin/Course'), A('/api/admin/Teacher')]);
  const h = crudHandlers('Group', () => pageGroups(page));
  const F = [{ name: 'name', label: 'Guruh nomi', type: 'text', required: true, placeholder: 'K-101 — ertalabki guruh' }, { name: 'course_id', label: 'Kurs', type: 'select', required: true, options: courses.map((c) => ({ value: c.id, label: c.title })) },
    { name: 'teacher_id', label: "O'qituvchi", type: 'select', options: teachers.map((x) => ({ value: x.id, label: x.full_name })) }, { name: 'schedule', label: 'Dars jadvali', type: 'text', placeholder: 'Du · Cho · Ju, 09:00' },
    { name: 'seats_total', label: 'Jami joylar', type: 'number' }, { name: 'seats_taken', label: 'Band joylar', type: 'number', hint: 'Ariza «Tasdiqlangan» bo\'lganda avtomatik oshadi.' },
    { name: 'status', label: 'Holat', type: 'select', options: GROUP_STATUS }, { name: 'order', label: 'Tartib raqami', type: 'number' }];
  const stCls = { open: 's-open', full: 's-limited', closed: 's-closed' };
  page.innerHTML = `${head('Guruhlar', "Jadval, o'qituvchi va joylar sonini boshqaring.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Yangi guruh</button>`)}
    <div class="cards c3">${items.map((g) => { const free = Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0); return `<div class="rec"><div style="display:flex;justify-content:space-between;gap:.5rem"><div><p class="h" style="font-weight:700">${esc(g.name)}</p><p style="color:var(--accent);font-size:.8rem;font-weight:600">${esc(g.course_name || '')}</p></div>${actBtns(g.id)}</div>
      <p class="muted" style="font-size:.85rem;margin-top:.75rem;display:flex;gap:.4rem;align-items:center">${ic('cal')}${esc(g.schedule || 'Jadval kiritilmagan')}</p><p class="muted" style="font-size:.85rem;display:flex;gap:.4rem;align-items:center;margin-top:.25rem">${ic('user')}${esc(g.teacher_name || "O'qituvchi belgilanmagan")}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem"><span class="seats">${free} / ${g.seats_total || 0} joy</span><span class="badge ${stCls[g.status] || 's-closed'}">${esc(labelOf(GROUP_STATUS, g.status) || g.status || '')}</span></div></div>`; }).join('') || `<p class="muted">Hozircha guruh qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => { if (!courses.length) return toast("Avval kurs qo'shing", 'err'); recordDialog({ title: 'Yangi guruh', fields: F, initial: { order: items.length + 1, status: 'open', seats_total: 12, seats_taken: 0 }, onSubmit: h.create }); };
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const g = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Guruhni tahrirlash', fields: F, initial: g, onSubmit: (d) => h.update(g.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const g = items.find((x) => x.id === b.dataset.del); h.remove(g.id, `«${g.name}» guruhi o'chiriladi.`); }));
}

// ---------------- teachers ----------------
const TEACHER_FIELDS = [{ name: 'full_name', label: 'Ism va familiya', type: 'text', required: true }, { name: 'title', label: 'Lavozim', type: 'text', placeholder: "Kimyo fani o'qituvchisi" },
  { name: 'specialization', label: 'Mutaxassislik', type: 'text', placeholder: 'Umumiy va organik kimyo' }, { name: 'experience', label: 'Tajriba', type: 'text', placeholder: 'Masalan: 8 yil' },
  { name: 'bio', label: 'Qisqa tarjimai hol', type: 'textarea', rows: 4 }, { name: 'courses', label: 'Dars beradigan kurslar', type: 'text' }, { name: 'photo_url', label: 'Surat', type: 'file' },
  { name: 'telegram_url', label: 'Telegram havolasi', type: 'text', placeholder: 'https://t.me/...' }, { name: 'instagram_url', label: 'Instagram havolasi', type: 'text', placeholder: 'https://www.instagram.com/...' }, { name: 'order', label: 'Tartib raqami', type: 'number' }];
async function pageTeachers(page) {
  const items = await A('/api/admin/Teacher'); const h = crudHandlers('Teacher', () => pageTeachers(page));
  page.innerHTML = `${head('Ustozlar', 'Surat, tarjimai hol va ijtimoiy tarmoq havolalarini boshqaring.', `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Ustoz qo'shish</button>`)}
    <div class="cards c3">${items.map((x) => `<div class="rec"><div class="rec-img">${x.photo_url ? `<img src="${esc(x.photo_url)}" alt="${esc(x.full_name)}">` : ic('grad', 'icon-lg')}${actBtns(x.id)}</div>
      <p class="h" style="font-weight:700;margin-top:1rem">${esc(x.full_name)}</p><p style="color:var(--accent);font-size:.8rem;font-weight:600">${esc(x.title || '')}</p><p class="muted" style="font-size:.85rem;margin-top:.5rem">${esc(x.bio || '')}</p>
      <div style="display:flex;gap:1rem;margin-top:.75rem;font-size:.8rem;font-weight:600;color:var(--accent)">${x.telegram_url ? `<a href="${esc(x.telegram_url)}" target="_blank" rel="noopener" style="display:flex;gap:.3rem;align-items:center">${ic('send')} Telegram</a>` : ''}${x.instagram_url ? `<a href="${esc(x.instagram_url)}" target="_blank" rel="noopener" style="display:flex;gap:.3rem;align-items:center">${ic('instagram')} Instagram</a>` : ''}</div></div>`).join('') || `<p class="muted">Hozircha ustoz qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => recordDialog({ title: 'Yangi ustoz', description: "Surat saytda ochiq ko'rinadi.", fields: TEACHER_FIELDS, initial: { order: items.length + 1 }, onSubmit: h.create });
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.edit); recordDialog({ title: 'Ustozni tahrirlash', description: "Surat saytda ochiq ko'rinadi.", fields: TEACHER_FIELDS, initial: x, onSubmit: (d) => h.update(x.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.del); h.remove(x.id, `${x.full_name} profili o'chiriladi.`); }));
}

// ---------------- results ----------------
const RESULT_FIELDS = [{ name: 'student_name', label: "O'quvchi ismi", type: 'text', required: true, placeholder: 'Ali Valiyev' },
  { name: 'image_url', label: 'Natija rasmi', type: 'file', required: true, hint: "Sertifikat natijasining rasmini yuklang (JPG yoki PNG). Rasm saytdagi «Natijalar» bo'limida ko'rinadi." },
  { name: 'exam_type', label: 'Imtihon turi', type: 'select', options: EXAM }, { name: 'exam_date', label: 'Imtihon sanasi', type: 'date' },
  { name: 'score', label: 'Ball', type: 'number', placeholder: '87' }, { name: 'max_score', label: 'Maksimal ball', type: 'number', placeholder: '100' },
  { name: 'grade', label: 'Daraja', type: 'select', options: ['A+', 'A', 'B+', 'B', 'C+', 'C'].map((v) => ({ value: v, label: v })) },
  { name: 'course_name', label: 'Kurs', type: 'text', placeholder: 'Milliy sertifikatga tayyorgarlik' }, { name: 'note', label: 'Izoh', type: 'textarea', rows: 2 }];
let RES_Q = '';
async function pageResults(page) {
  const items = await A('/api/admin/ExamResult'); const h = crudHandlers('ExamResult', () => pageResults(page));
  page.innerHTML = `${head('Sertifikat natijalari', "O'quvchilarning milliy sertifikatdan erishgan natijalarini rasm sifatida yuklang. Rasmlar saytdagi «Natijalar» bo'limida ko'rinadi.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Natija qo'shish</button>`)}
    <div class="search" style="max-width:22rem;margin-bottom:1rem">${ic('search')}<input class="in sm" id="rq" placeholder="O'quvchi ismi yoki kurs" value="${esc(RES_Q)}"></div><div class="cards c3" id="rgrid"></div>
    <div class="panel" style="margin-top:1.25rem;display:flex;gap:.75rem;align-items:center"><span class="ic-box">${ic('award', 'icon-lg')}</span><p class="muted" style="font-size:.85rem">Natijalar saytda foiz bo'yicha avtomatik saralanadi. Jami: ${items.length} ta natija.</p></div>`;
  const draw = () => {
    const q = RES_Q.toLowerCase(); const list = items.filter((r) => !q || [r.student_name, r.course_name].some((x) => String(x || '').toLowerCase().includes(q)));
    $('#rgrid').innerHTML = list.map((r) => `<div class="rec"><div class="rec-img cert" ${r.image_url ? `data-view="${r.id}"` : ''}>${r.image_url ? `<img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)}" loading="lazy">` : ic('award', 'icon-lg')}${actBtns(r.id)}</div>
      <p class="h" style="font-weight:700;margin-top:1rem">${esc(r.student_name)}</p><p class="muted" style="font-size:.8rem">${esc(labelOf(EXAM, r.exam_type) || '—')} · ${fmtDate(r.exam_date)}</p>
      <div style="display:flex;gap:.4rem;margin-top:.6rem">${r.score != null ? `<span class="badge lvl" style="font-size:11px">${r.score}${r.max_score ? ' / ' + r.max_score : ''}</span>` : ''}${r.percent != null ? `<span class="badge st-new">${r.percent}%</span>` : ''}${r.grade ? `<span class="badge st-approved">${esc(r.grade)}</span>` : ''}</div></div>`).join('') || `<div class="empty" style="grid-column:1/-1">Hozircha natija yuklanmagan.</div>`;
    const withImg = list.filter((r) => r.image_url);
    $$('[data-view]', page).forEach((el) => (el.onclick = (e) => { if (e.target.closest('.acts')) return; openLightbox(withImg.map((r) => ({ src: r.image_url, title: r.student_name, sub: [r.score != null ? `${r.score}/${r.max_score}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || ''].filter(Boolean).join(' · ') })), withImg.findIndex((r) => r.id === el.dataset.view)); }));
    $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const r = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Natijani tahrirlash', fields: RESULT_FIELDS, initial: r, onSubmit: (d) => h.update(r.id, { ...d, max_score: d.max_score || 100 }) }); }));
    $$('[data-del]', page).forEach((b) => (b.onclick = () => { const r = items.find((x) => x.id === b.dataset.del); h.remove(r.id, `${r.student_name} natijasi o'chiriladi.`); }));
  };
  $('#rq').oninput = (e) => { RES_Q = e.target.value; draw(); };
  $('#add').onclick = () => recordDialog({ title: 'Yangi natija', description: "Natija rasmini yuklang — u saytdagi «Natijalar» bo'limida chiqadi.", fields: RESULT_FIELDS, initial: { exam_type: 'milliy_sertifikat', max_score: 75, course_name: 'Milliy sertifikat' }, onSubmit: (d) => h.create({ ...d, max_score: d.max_score || 100 }) });
  draw();
}

// ---------------- content ----------------
let TAB = 'faq';
async function pageContent(page) {
  page.innerHTML = `${head('Kontent boshqaruvi', "Sayt matnlari, savollar, fikrlar va aloqa ma'lumotlari.")}<div class="tabs">${[['faq', 'Savollar'], ['reviews', 'Fikrlar'], ['news', "E'lonlar"], ['ads', 'Reklama'], ['contact', 'Aloqa']].map(([k, l]) => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="tabBody"></div>`;
  $$('[data-tab]', page).forEach((b) => (b.onclick = () => { TAB = b.dataset.tab; pageContent(page); }));
  const body = $('#tabBody'); const reload = () => pageContent(page);
  if (TAB === 'contact') return contactTab(body);
  if (TAB === 'ads') return adsTab(body);
  const cfg = {
    faq: { entity: 'Faq', note: "Savol-javoblar saytning «Savollar» bo'limida ko'rinadi.", btn: "Savol qo'shish", title: ['Yangi savol', 'Savolni tahrirlash'], empty: "Hozircha savollar qo'shilmagan.", del: 'Savol saytdan olib tashlanadi.',
      fields: [{ name: 'question', label: 'Savol', type: 'text', required: true, placeholder: "Darslar qanday o'tkaziladi?" }, { name: 'answer', label: 'Javob', type: 'textarea', required: true, rows: 4 }, { name: 'order', label: 'Tartib raqami', type: 'number', hint: "Kichik raqam yuqorida ko'rinadi" }],
      card: (x) => `<p style="font-weight:600">${esc(x.question)}</p><p class="muted" style="font-size:.85rem;margin-top:.25rem;white-space:pre-line">${esc(x.answer)}</p>` },
    reviews: { entity: 'Testimonial', note: "Haqiqiy o'quvchi fikrlarini qo'shing — soxta fikr qo'shmang.", btn: "Fikr qo'shish", title: ['Yangi fikr', 'Fikrni tahrirlash'], empty: "Hozircha fikrlar qo'shilmagan.", del: 'Fikr saytdan olib tashlanadi.',
      fields: [{ name: 'student_name', label: "O'quvchi ismi", type: 'text', required: true, placeholder: 'Ism Familiya' }, { name: 'course_name', label: 'Kurs nomi', type: 'text', placeholder: "Kimyo — boshlang'ich daraja" }, { name: 'text', label: 'Fikr matni', type: 'textarea', required: true, rows: 4 }, { name: 'photo_url', label: "O'quvchi surati (ixtiyoriy)", type: 'file' }, { name: 'is_sample', label: 'Namuna sifatida belgilash', type: 'switch', hint: "Yoqilgan bo'lsa, saytda «Namuna» belgisi ko'rinadi" }, { name: 'order', label: 'Tartib raqami', type: 'number' }],
      card: (x) => `<div style="display:flex;gap:.5rem;align-items:center"><p style="font-weight:600">${esc(x.student_name)}</p>${x.is_sample ? '<span class="badge lvl">namuna</span>' : ''}</div><p style="color:var(--accent);font-size:.8rem">${esc(x.course_name || '')}</p><p class="muted" style="font-size:.85rem;margin-top:.25rem">${esc(x.text)}</p>` },
    news: { entity: 'Announcement', note: "E'lonlar o'quvchilarning shaxsiy kabinetida ko'rinadi.", btn: "E'lon qo'shish", title: ["Yangi e'lon", "E'lonni tahrirlash"], empty: "Hozircha e'lonlar yo'q.", del: "E'lon butunlay o'chiriladi.",
      fields: [{ name: 'title', label: 'Sarlavha', type: 'text', required: true }, { name: 'body', label: 'Matn', type: 'textarea', required: true, rows: 4 }, { name: 'published', label: "E'lon qilish", type: 'switch', hint: "Yoqilgan bo'lsa o'quvchi kabinetida ko'rinadi" }],
      card: (x) => `<div style="display:flex;gap:.5rem;align-items:center"><p style="font-weight:600">${esc(x.title)}</p><span class="badge ${x.published ? 's-open' : 's-closed'}">${x.published ? "e'lon qilingan" : 'qoralama'}</span></div><p class="muted" style="font-size:.85rem;margin-top:.25rem;white-space:pre-line">${esc(x.body)}</p><p class="mono muted" style="font-size:10px;margin-top:.4rem">${fmtDateTime(x.created_date)}</p>` },
  }[TAB];
  const items = await A(`/api/admin/${cfg.entity}`); const h = crudHandlers(cfg.entity, reload);
  body.innerHTML = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.75rem;margin-bottom:1rem"><p class="muted" style="font-size:.875rem">${cfg.note}</p><button class="btn btn-primary btn-sm" id="addc">${ic('plus')}${cfg.btn}</button></div>
    <div style="display:grid;gap:.75rem">${items.map((x) => `<div class="rec" style="display:flex;justify-content:space-between;gap:1rem"><div style="min-width:0">${cfg.card(x)}</div>${actBtns(x.id)}</div>`).join('') || `<p class="muted panel">${cfg.empty}</p>`}</div>`;
  $('#addc').onclick = () => recordDialog({ title: cfg.title[0], fields: cfg.fields, initial: TAB === 'news' ? { published: true } : { order: items.length + 1 }, onSubmit: h.create });
  $$('[data-edit]', body).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.edit); recordDialog({ title: cfg.title[1], fields: cfg.fields, initial: x, onSubmit: (d) => h.update(x.id, d) }); }));
  $$('[data-del]', body).forEach((b) => (b.onclick = () => h.remove(b.dataset.del, cfg.del)));
}
async function contactTab(body) {
  const s = await A('/api/admin/settings');
  const F = [['academy_name', 'Akademiya nomi'], ['tagline', 'Qisqa shior'], ['phone', 'Telefon raqam', '+998 90 123 45 67'], ['address', 'Manzil', "Shahar, tuman, ko'cha"], ['telegram_url', 'Telegram havolasi'], ['instagram_url', 'Instagram havolasi'], ['instagram_teacher_url', 'Ustoz Instagram havolasi'], ['footer_note', 'Footer tavsifi', '', true]];
  body.innerHTML = `<div class="panel"><p class="muted" style="font-size:.875rem">Bu ma'lumotlar saytning aloqa bo'limida, footerda va tugmalarda ishlatiladi.</p>
    <div class="row2" style="margin-top:1.25rem">${F.map(([k, l, ph, ta]) => `<div style="${ta ? 'grid-column:1/-1' : ''}"><label class="l" for="s-${k}">${l}</label>${ta ? `<textarea class="in" id="s-${k}" rows="2">${esc(s[k] || '')}</textarea>` : `<input class="in" id="s-${k}" value="${esc(s[k] || '')}" placeholder="${esc(ph || '')}">`}</div>`).join('')}</div>
    <div style="display:flex;justify-content:flex-end;margin-top:1.25rem"><button class="btn btn-primary" id="saveS">${ic('save')}Saqlash</button></div></div>`;
  $('#saveS').onclick = async () => {
    const b = {}; F.forEach(([k]) => (b[k] = $(`#s-${k}`).value));
    try { await A('/api/admin/settings', { method: 'PUT', body: b }); toast("Aloqa ma'lumotlari saqlandi"); } catch { toast('Saqlashda xatolik yuz berdi', 'err'); }
  };
}

// ---------------- boot ----------------
async function boot() {
  const me = await api('/api/admin/me', { allowError: true });
  if (!me || !me.ok) return showLogin();
  shell(); await poll(); route();
  clearInterval(pollTimer); pollTimer = setInterval(poll, 15000);
}
boot();

// ---------------- marketing (Kontent → Reklama) ----------------
async function adsTab(body) {
  const m = await A('/api/admin/marketing');
  const dl = m.mk_promo_deadline ? new Date(m.mk_promo_deadline) : null;
  const dlLocal = dl && !isNaN(dl) ? new Date(dl.getTime() - dl.getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : '';
  const site = location.origin;
  body.innerHTML = `<div style="display:grid;gap:1rem">
    <div class="panel"><div style="display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap"><div><h3>Aksiya banneri</h3><p class="muted" style="font-size:.8rem">Saytning eng tepasida chiqadigan e'lon (masalan: «Yangi guruhga qabul! Birinchi dars bepul»).</p></div>
      <label style="display:flex;gap:.6rem;align-items:center;font-weight:600;font-size:.875rem">Yoqilgan <span class="switch"><input type="checkbox" id="mk-on" ${m.mk_promo_on === '1' ? 'checked' : ''}><span></span></span></label></div>
      <div class="row2" style="margin-top:1rem">
        <div style="grid-column:1/-1"><label class="l" for="mk-text">Banner matni</label><input class="in" id="mk-text" maxlength="200" value="${esc(m.mk_promo_text)}" placeholder="Yangi guruhga qabul boshlandi! Birinchi dars — bepul"></div>
        <div><label class="l" for="mk-cta">Tugma matni <span class="opt">(ixtiyoriy)</span></label><input class="in" id="mk-cta" maxlength="40" value="${esc(m.mk_promo_cta)}" placeholder="Joy band qilish"></div>
        <div><label class="l" for="mk-link">Tugma havolasi</label><input class="in" id="mk-link" value="${esc(m.mk_promo_link || '/royxatdan-otish')}" placeholder="/royxatdan-otish"></div>
        <div><label class="l" for="mk-dl">Taymer: aksiya tugash vaqti <span class="opt">(ixtiyoriy)</span></label><input class="in" type="datetime-local" id="mk-dl" value="${dlLocal}"><p class="hint">Belgilansa, bannerda «3 kun 04:12:55» ko'rinishidagi teskari sanoq chiqadi.</p></div>
      </div></div>
    <div class="panel"><h3>Reklama o'lchash</h3><p class="muted" style="font-size:.8rem">Instagram/Facebook va Google reklamalari qancha ariza olib kelganini ko'rish uchun. Bo'sh qoldirsangiz, hech narsa ulanmaydi.</p>
      <div class="row2" style="margin-top:1rem">
        <div><label class="l" for="mk-fb">Meta (Facebook/Instagram) Pixel ID</label><input class="in mono" id="mk-fb" value="${esc(m.mk_fb_pixel)}" placeholder="123456789012345" inputmode="numeric"><p class="hint">Meta Events Manager → Data sources → Pixel ID. Ariza yuborilganda «Lead» hodisasi yuboriladi.</p></div>
        <div><label class="l" for="mk-ga">Google Analytics ID</label><input class="in mono" id="mk-ga" value="${esc(m.mk_ga_id)}" placeholder="G-XXXXXXXXXX"><p class="hint">Analytics → Admin → Data streams → Measurement ID.</p></div>
      </div></div>
    <div class="panel"><h3>Reklama havolalari (UTM)</h3><p class="muted" style="font-size:.8rem">Reklamaga shu havolalarni qo'ying — arizada qaysi reklamadan kelgani avtomatik yoziladi va «Umumiy» sahifasida statistika chiqadi.</p>
      <div style="display:grid;gap:.5rem;margin-top:.9rem">${[['Instagram reklama', 'instagram', 'paid'], ['Telegram kanal', 'telegram', 'post'], ['Facebook reklama', 'facebook', 'paid'], ['Google', 'google', 'cpc']].map(([n, src, med]) => { const u = `${site}/?utm_source=${src}&utm_medium=${med}&utm_campaign=qabul`; return `<div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap"><span style="min-width:9rem;font-weight:600;font-size:.85rem">${n}</span><code class="mono" style="flex:1;min-width:12rem;font-size:.75rem;background:var(--tint-soft);border:1px solid var(--border);border-radius:.6rem;padding:.45rem .6rem;overflow:auto;white-space:nowrap">${esc(u)}</code><button class="btn btn-outline btn-sm" data-copy="${esc(u)}">${ic('copy')}Nusxa</button></div>`; }).join('')}</div>
      <p class="hint" style="margin-top:.6rem">utm_campaign qiymatini har bir reklama uchun o'zgartirishingiz mumkin (masalan: <span class="mono">yanvar-aksiya</span>).</p></div>
    <div class="panel"><h3>Sayt effektlari</h3><p class="muted" style="font-size:.8rem">Animatsiyalarni butun sayt uchun yoqish yoki o'chirish. Tashrif buyuruvchilar qorni o'zlari ham o'chira oladi.</p>
      <div style="display:grid;gap:.6rem;margin-top:1rem">${[['mk-fx-snow', 'mk_fx_snow_off', 'Interaktiv qor', 'Tugmalar ustida qor uyumlari va yengil qor yog\'ishi. Sichqoncha tegsa qor tushadi, keyin qayta yog\'adi.'], ['mk-fx-mascot', 'mk_fx_mascot_off', 'Kolba maskot', 'Ekranning chap pastida ko\'z qisadigan, gapiradigan kimyo kolbasi (faqat kompyuterda).'], ['mk-fx-intro', 'mk_fx_intro_off', 'Kirish animatsiyasi', 'Sayt birinchi ochilganda logotip yaltirab chiqadi (1,5 soniya).']].map(([id, k, n, h]) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;background:var(--tint-soft);border-radius:1rem;padding:.85rem 1rem"><div><p style="font-weight:600;font-size:.875rem">${n}</p><p class="hint">${h}</p></div><label class="switch"><input type="checkbox" id="${id}" ${m[k] === '1' ? '' : 'checked'}><span></span></label></div>`).join('')}</div></div>
    <div style="display:flex;justify-content:flex-end"><button class="btn btn-primary" id="mk-save">${ic('save')}Saqlash</button></div></div>`;
  $$('[data-copy]', body).forEach((b) => (b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Havola nusxalandi'); } catch { toast("Nusxalab bo'lmadi", 'err'); } }));
  $('#mk-save').onclick = async () => {
    const fb = $('#mk-fb').value.trim(); const ga = $('#mk-ga').value.trim();
    if (fb && !/^\d{6,20}$/.test(fb)) return toast("Pixel ID faqat raqamlardan iborat bo'lishi kerak", 'err');
    if (ga && !/^(G|UA|AW)-[A-Z0-9-]{4,20}$/i.test(ga)) return toast("Google Analytics ID «G-XXXXXXXXXX» ko'rinishida bo'lishi kerak", 'err');
    if ($('#mk-on').checked && !$('#mk-text').value.trim()) return toast('Banner matnini kiriting', 'err');
    const dlv = $('#mk-dl').value;
    const b = { mk_promo_on: $('#mk-on').checked ? '1' : '', mk_promo_text: $('#mk-text').value, mk_promo_cta: $('#mk-cta').value, mk_promo_link: $('#mk-link').value || '/royxatdan-otish', mk_promo_deadline: dlv ? new Date(dlv).toISOString() : '', mk_fb_pixel: fb, mk_ga_id: ga, mk_fx_snow_off: $('#mk-fx-snow').checked ? '' : '1', mk_fx_mascot_off: $('#mk-fx-mascot').checked ? '' : '1', mk_fx_intro_off: $('#mk-fx-intro').checked ? '' : '1' };
    try { await A('/api/admin/marketing', { method: 'PUT', body: b }); toast('Reklama sozlamalari saqlandi'); } catch { toast('Saqlashda xatolik yuz berdi', 'err'); }
  };
}
