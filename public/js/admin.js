// Best Academy — admin panel
// Routes: /admin, /admin/arizalar, /admin/kurslar, /admin/guruhlar, /admin/ustozlar, /admin/natijalar,
//         /admin/reklama, /admin/kontent, /admin/jurnal
const NAVS = [
  { to: '/admin', label: 'Umumiy', icon: 'layout', exact: true },
  { to: '/admin/arizalar', label: 'Arizalar', icon: 'inbox' },
  { to: '/admin/kurslar', label: 'Kurslar', icon: 'book' },
  { to: '/admin/guruhlar', label: 'Guruhlar', icon: 'users' },
  { to: '/admin/ustozlar', label: 'Ustozlar', icon: 'grad' },
  { to: '/admin/natijalar', label: 'Natijalar', icon: 'award' },
  { to: '/admin/reklama', label: 'Reklama va kampaniyalar', icon: 'mega' },
  { to: '/admin/kontent', label: 'Kontent', icon: 'settings' },
  { to: '/admin/jurnal', label: 'Faollik jurnali', icon: 'cliplist' },
];
const A = (url, opts = {}) => api(url, { ...opts, onUnauthorized: () => showLogin() });
let NEW_COUNT = 0; let LAST_TOTAL = null; let pollTimer = null; let NOTES = [];

// ---------------- login ----------------
function showLogin() {
  clearInterval(pollTimer);
  $('#root').innerHTML = `<main class="login-box"><div class="card">
    <span class="ic-box">${ic('lock', 'icon-lg')}</span>
    <h1 style="margin-top:1.25rem;font-size:1.5rem;font-weight:800">Administrator kirishi</h1>
    <p class="muted" style="margin-top:.5rem;font-size:.875rem">Bu bo'lim faqat administrator uchun ochiq. Davom etish uchun admin panel kirish kodini kiriting.</p>
    <form class="form" style="margin-top:1.5rem" id="lf"><div><label class="l" for="admin-code">Kirish kodi</label><input class="in mono" id="admin-code" type="password" autocomplete="current-password" placeholder="••••••" autofocus></div>
      <div id="lerr" role="alert"></div><button class="btn btn-primary btn-block" style="height:3rem" type="submit" disabled>${ic('shield')}Kirish</button></form>
    <p class="hint" style="margin-top:1rem">Xavfsizlik uchun: 15 daqiqada 10 marta noto'g'ri kod kiritilsa, kirish vaqtincha bloklanadi.</p>
    <div style="margin-top:1rem;font-size:.8rem"><a href="/" style="color:var(--accent);font-weight:600">← Saytga qaytish</a></div></div></main>`;
  const inp = $('#admin-code'); const btn = $('#lf button');
  inp.oninput = () => { btn.disabled = !inp.value.trim(); $('#lerr').innerHTML = ''; };
  $('#lf').onsubmit = async (e) => {
    e.preventDefault(); btn.disabled = true; btn.innerHTML = `${ic('loader', 'spin')}Kirish`;
    try {
      const r = await api('/api/admin/login', { method: 'POST', body: { code: inp.value.trim() }, allowError: true });
      if (r && r.ok) return boot();
      $('#lerr').innerHTML = `<div class="alert">${ic('alert')}<p>${r && r.reason === 'too_many' ? "Juda ko'p urinish. 15 daqiqadan so'ng qaytadan urinib ko'ring." : r && r.reason === 'not_configured' ? 'Kirish kodi hali sozlanmagan. Serverdagi ADMIN_CODE sozlamasini kiriting.' : r && r.reason === 'storage_error' ? "Ma'lumotlar bazasiga ulanib bo'lmadi. Supabase sozlamalarini tekshiring." : "Kod noto'g'ri. Qaytadan urinib ko'ring."}</p></div>`;
    } catch { $('#lerr').innerHTML = `<div class="alert">${ic('alert')}<p>Tekshirishda xatolik yuz berdi. Qaytadan urinib ko'ring.</p></div>`; }
    btn.disabled = false; btn.innerHTML = `${ic('shield')}Kirish`; inp.select();
  };
}

// ---------------- shell ----------------
function navHtml() {
  const p = location.pathname.replace(/\/$/, '');
  return NAVS.map((n) => { const on = n.exact ? p === n.to : p.startsWith(n.to);
    return `<a href="${n.to}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}><span>${ic(n.icon)}${n.label}</span>${n.to === '/admin/arizalar' && NEW_COUNT > 0 ? `<span class="cnt">${NEW_COUNT}</span>` : ''}</a>`; }).join('');
}
function shell() {
  $('#root').innerHTML = `<div class="admin">
    <aside class="side" aria-label="Admin menyu"><a href="/admin" style="padding:0 .5rem" data-nav>${brandHtml()}</a><nav id="sideNav"></nav>
      <div class="bottom"><a href="/" target="_blank" rel="noopener">${ic('arrow')}Saytni ochish</a><button type="button" data-logout>${ic('logout')}Chiqish</button></div></aside>
    <div class="admin-main"><header class="admin-top"><div style="display:flex;align-items:center;gap:.5rem;min-width:0">
      <button class="menu-btn mob-only" style="border-radius:.75rem" id="mBtn" aria-label="Menyu" aria-expanded="false">${ic('menu', 'icon-lg')}</button>
      <p class="h admin-crumb" id="crumb">Boshqaruv paneli</p></div>
      <div style="display:flex;align-items:center;gap:.5rem"><span class="badge desk-only" id="newBadge"></span>
        <div class="notif"><button class="icon-btn notif-btn" id="notifBtn" aria-label="Bildirishnomalar" aria-expanded="false">${ic('mega')}<span class="notif-dot hidden" id="notifDot"></span></button><div class="notif-panel hidden" id="notifPanel" role="dialog" aria-label="Bildirishnomalar"></div></div></div></header>
      <main class="admin-body" id="page" tabindex="-1"></main></div></div>
    <div id="msheet"><div class="sheet-backdrop" data-sc></div><aside class="sheet left dark"><div style="display:flex;justify-content:space-between;align-items:center;padding:0 .25rem"><p class="h" style="font-weight:800">Admin panel</p><button class="icon-btn" data-sc aria-label="Yopish" style="color:#fff">${ic('x')}</button></div><nav id="mobNav"></nav>
      <div class="bottom" style="margin-top:1.5rem;border-top:1px solid rgba(255,255,255,.1);padding-top:1rem"><button type="button" data-logout style="color:rgba(255,255,255,.7)">${ic('logout')}Chiqish</button></div></aside></div>`;
  const sheet = (o) => { document.body.classList.toggle('sheet-open', o); $('#mBtn').setAttribute('aria-expanded', String(o)); };
  $('#mBtn').onclick = () => sheet(true);
  $$('[data-sc]').forEach((x) => (x.onclick = () => sheet(false)));
  $$('[data-logout]').forEach((b) => (b.onclick = async () => { await api('/api/admin/logout', { method: 'POST', allowError: true }); showLogin(); }));
  $$('[data-nav]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); go(a.getAttribute('href')); }));
  $('#notifBtn').onclick = (e) => { e.stopPropagation(); const p = $('#notifPanel'); const open = p.classList.toggle('hidden') === false; $('#notifBtn').setAttribute('aria-expanded', String(open)); if (open) drawNotes(); };
  document.addEventListener('click', (e) => { if (!e.target.closest('.notif')) { $('#notifPanel')?.classList.add('hidden'); $('#notifBtn')?.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { sheet(false); $('#notifPanel')?.classList.add('hidden'); } });
  updateNav();
}
function drawNotes() {
  const p = $('#notifPanel');
  p.innerHTML = `<p class="notif-h">Bildirishnomalar</p>${NOTES.length ? NOTES.map((n) => `<a class="notif-item lvl-${n.level}" href="${esc(n.link)}">${ic(n.type === 'inquiry' ? 'inbox' : n.type === 'campaign' ? 'mega' : 'alert')}<span><b>${esc(n.text)}</b><small>${fmtDateTime(n.at)}</small></span></a>`).join('') : '<p class="muted" style="padding:.75rem;font-size:.85rem">Yangi bildirishnoma yo\'q.</p>'}`;
  $$('a', p).forEach((a) => (a.onclick = (e) => { e.preventDefault(); p.classList.add('hidden'); go(a.getAttribute('href')); }));
}
function updateNav() {
  if (!$('#sideNav')) return;
  $('#sideNav').innerHTML = navHtml(); $('#mobNav').innerHTML = navHtml();
  const b = $('#newBadge'); b.textContent = `${NEW_COUNT} yangi ariza`;
  b.className = `badge desk-only ${NEW_COUNT > 0 ? 'st-new' : 'pay-unpaid'}`;
  $('#notifDot').classList.toggle('hidden', !NOTES.some((n) => n.level !== 'muted'));
  const cur = NAVS.find((n) => (n.exact ? location.pathname.replace(/\/$/, '') === n.to : location.pathname.startsWith(n.to)));
  $('#crumb').textContent = cur ? cur.label : 'Boshqaruv paneli';
  $$('#sideNav a, #mobNav a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.body.classList.remove('sheet-open'); go(a.getAttribute('href')); }));
}
async function poll() {
  try {
    const [r, notes] = await Promise.all([A('/api/admin/new-count'), A('/api/admin/notifications')]);
    if (LAST_TOTAL != null && r.total > LAST_TOTAL) {
      toast('Yangi ariza keldi!');
      if (typeof onNewApplications === 'function') onNewApplications(r.total - LAST_TOTAL);
    }
    LAST_TOTAL = r.total; NEW_COUNT = r.count; NOTES = notes; updateNav();
  } catch {}
}
let onNewApplications = null;
const PAGES = { '/admin': pageDashboard, '/admin/arizalar': pageApplications, '/admin/kurslar': pageCourses, '/admin/guruhlar': pageGroups, '/admin/ustozlar': pageTeachers, '/admin/natijalar': pageResults, '/admin/reklama': pageCampaigns, '/admin/kontent': pageContent, '/admin/jurnal': pageActivity };
function go(href) { history.pushState({}, '', href); route(); }
async function route() {
  onNewApplications = null;
  const p = location.pathname.replace(/\/$/, '');
  updateNav();
  const page = $('#page'); page.innerHTML = `<div class="skel" style="height:8rem"></div>`;
  try { await (PAGES[p] || pageDashboard)(page); } catch (e) { if (e.status !== 401) page.innerHTML = `<div class="alert">${ic('alert')}<p>Ma'lumotlarni yuklashda xatolik: ${esc(e.message)}</p></div>`; }
  window.scrollTo(0, 0);
  $$('[data-nav]', page).forEach((a) => (a.onclick = (e) => { e.preventDefault(); go(a.getAttribute('href')); }));
}
window.addEventListener('popstate', route);

// ---------------- generic record dialog ----------------
const toLocalInput = (v) => { if (!v) return ''; const d = new Date(v); return isNaN(d) ? '' : new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); };
function fieldHtml(f, v) {
  const id = `f-${f.name}`; const req = f.required ? ' <span class="req">*</span>' : '';
  const label = `<label class="l" for="${id}">${esc(f.label)}${req}</label>`;
  const hint = f.hint ? `<p class="hint">${esc(f.hint)}</p>` : '';
  const wide = f.wide ? ' style="grid-column:1/-1"' : '';
  if (f.type === 'textarea') return `<div${wide}>${label}<textarea class="in" id="${id}" name="${f.name}" rows="${f.rows || 3}" placeholder="${esc(f.placeholder || '')}">${esc(v ?? '')}</textarea>${hint}</div>`;
  if (f.type === 'select') return `<div${wide}>${label}<select class="in" id="${id}" name="${f.name}">${f.noEmpty ? '' : '<option value="">Tanlang</option>'}${f.options.map((o) => `<option value="${esc(o.value)}" ${String(o.value) === String(v ?? '') ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select>${hint}</div>`;
  if (f.type === 'switch') return `<div class="sw-row"${wide}><div><p style="font-weight:600;font-size:.875rem">${esc(f.label)}</p>${hint}</div><label class="switch"><input type="checkbox" name="${f.name}" aria-label="${esc(f.label)}" ${v ? 'checked' : ''}><span></span></label></div>`;
  if (f.type === 'file') return `<div${wide}>${label}<div class="photo-up"><div class="pv" data-pv="${f.name}">${v ? `<img src="${esc(v)}" alt="">` : ic('image', 'icon-lg')}</div><div style="flex:1"><input type="hidden" name="${f.name}" value="${esc(v || '')}"><input type="file" accept="image/png,image/jpeg,image/webp" data-file="${f.name}" class="in" style="padding:.55rem;height:auto;font-size:.8rem" aria-label="${esc(f.label)}"><p class="hint" data-st="${f.name}">${v ? 'Rasm yuklangan. Almashtirish uchun yangisini tanlang.' : 'JPG, PNG yoki WEBP, 6 MB gacha'}</p>${v ? `<button type="button" class="btn btn-ghost btn-sm" data-clear="${f.name}" style="padding:0;height:auto">${ic('x')}Rasmni olib tashlash</button>` : ''}</div></div>${hint}</div>`;
  const type = f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : f.type === 'datetime' ? 'datetime-local' : 'text';
  return `<div${wide}>${label}<input class="in" id="${id}" name="${f.name}" type="${type}" ${f.type === 'number' ? 'step="any"' : ''} value="${esc(f.type === 'datetime' ? toLocalInput(v) : v ?? '')}" placeholder="${esc(f.placeholder || '')}" ${f.maxlength ? `maxlength="${f.maxlength}"` : ''}>${hint}</div>`;
}
function recordDialog({ title, description, fields, initial = {}, onSubmit, wide = false, preview }) {
  const m = openModal(`<div style="padding:1.75rem"><button class="icon-btn x" data-close aria-label="Yopish">${ic('x')}</button>
    <h2 style="font-size:1.25rem;font-weight:800">${esc(title)}</h2>${description ? `<p class="muted" style="font-size:.85rem;margin-top:.3rem">${esc(description)}</p>` : ''}
    <form class="form ${wide ? 'form-2col' : ''}" style="margin-top:1.25rem" novalidate>${fields.map((f) => fieldHtml(f, initial[f.name])).join('')}<div data-err style="grid-column:1/-1" role="alert"></div>
    <div class="dlg-acts">${preview ? `<button type="button" class="btn btn-outline" data-preview>${ic('search')}Ko'rib chiqish</button>` : ''}<span style="flex:1"></span><button type="button" class="btn btn-outline" data-close>Bekor qilish</button><button type="submit" class="btn btn-primary">${ic('save')}Saqlash</button></div></form></div>`, { size: wide ? 'lg' : '' });
  const form = $('form', m.el); let uploading = 0;
  const collect = () => { const data = {}; for (const f of fields) { const el = form.elements[f.name]; data[f.name] = f.type === 'switch' ? el.checked : f.type === 'number' ? (el.value === '' ? null : Number(el.value)) : f.type === 'datetime' ? (el.value ? new Date(el.value).toISOString() : '') : el.value.trim(); } return data; };
  $$('[data-file]', form).forEach((inp) => (inp.onchange = async () => {
    const file = inp.files[0]; if (!file) return; const name = inp.dataset.file; const st = $(`[data-st="${name}"]`, form);
    if (file.size > 12 * 1024 * 1024) { st.textContent = 'Fayl juda katta (12 MB dan oshmasin).'; return; }
    uploading++; st.textContent = 'Yuklanmoqda...';
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const r = await A('/api/admin/upload', { method: 'POST', body: { dataUrl } });
      $(`input[name="${name}"]`, form).value = r.url; $(`[data-pv="${name}"]`, form).innerHTML = `<img src="${esc(r.url)}" alt="">`; st.textContent = 'Rasm yuklandi ✓';
    } catch (err) { st.textContent = err.message === 'bad_image' ? "Bu fayl rasm emas. JPG, PNG yoki WEBP tanlang." : "Rasmni yuklab bo'lmadi. Boshqa fayl tanlang."; }
    uploading--;
  }));
  $$('[data-clear]', form).forEach((b) => (b.onclick = () => { $(`input[name="${b.dataset.clear}"]`, form).value = ''; $(`[data-pv="${b.dataset.clear}"]`, form).innerHTML = ic('image', 'icon-lg'); b.remove(); }));
  if (preview) $('[data-preview]', form).onclick = () => preview(collect());
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (uploading) return toast('Rasm yuklanishini kuting...');
    const data = collect();
    for (const f of fields) if (f.required && (data[f.name] === '' || data[f.name] == null)) { $('[data-err]', form).innerHTML = `<div class="alert">${ic('alert')}<p>«${esc(f.label)}» maydonini to'ldiring.</p></div>`; form.elements[f.name].focus?.(); return; }
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.innerHTML = `${ic('loader', 'spin')}Saqlanmoqda`;
    try { await onSubmit(data); m.close(); toast('Saqlandi'); } catch (err) { btn.disabled = false; btn.innerHTML = `${ic('save')}Saqlash`; $('[data-err]', form).innerHTML = `<div class="alert">${ic('alert')}<p>Saqlanmadi: ${esc(err.message)}</p></div>`; }
  };
}
function crudHandlers(entity, reload) {
  return {
    create: async (d) => { await A(`/api/admin/${entity}`, { method: 'POST', body: d }); reload(); },
    update: async (id, d) => { await A(`/api/admin/${entity}/${id}`, { method: 'PUT', body: d }); reload(); },
    remove: async (id, text) => {
      if (!(await confirmBox({ text }))) return;
      try { await A(`/api/admin/${entity}/${id}`, { method: 'DELETE' }); toast("O'chirildi"); reload(); }
      catch (e) { openModal(`<div style="padding:1.75rem"><span class="ic-box" style="background:#fff6e5;color:#a5610a">${ic('alert', 'icon-lg')}</span><h3 class="h" style="margin-top:1rem;font-size:1.15rem;font-weight:800">O'chirib bo'lmaydi</h3><p class="muted" style="margin-top:.5rem">${esc(e.message)}</p><div style="display:flex;justify-content:flex-end;margin-top:1.25rem"><button class="btn btn-primary btn-sm" data-close>Tushunarli</button></div></div>`, { size: 'sm' }); }
    },
  };
}
const actBtns = (id, label = '') => `<div class="acts"><button class="icon-btn" data-edit="${id}" aria-label="Tahrirlash${label ? ': ' + esc(label) : ''}">${ic('pencil')}</button><button class="icon-btn danger" data-del="${id}" aria-label="O'chirish${label ? ': ' + esc(label) : ''}">${ic('trash')}</button></div>`;
const head = (title, sub, btn) => `<div class="page-title"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${btn || ''}</div>`;
const pct = (v) => `${(Math.round(v * 10) / 10).toLocaleString('en-US')}%`;

// ---------------- charts (inline SVG, no libraries) ----------------
function areaChart(points, { height = 220, label = 'ariza' } = {}) {
  const W = 640, H = height, L = 30, R = 10, T = 12, B = 28; const max = Math.max(2, ...points.map((d) => d.v));
  const x = (i) => L + (i * (W - L - R)) / Math.max(1, points.length - 1); const y = (v) => T + (H - T - B) * (1 - v / max);
  const pts = points.map((d, i) => [x(i), y(d.v)]);
  let path = `M${pts[0][0]},${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i]; const cx = (x0 + x1) / 2; path += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`; }
  const area = `${path} L${pts[pts.length - 1][0]},${H - B} L${pts[0][0]},${H - B} Z`;
  const ticks = [...new Set([0, Math.round(max / 2), max])]; const every = Math.ceil(points.length / 8);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Kunlik ${label}lar grafigi"><defs><linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity=".02"/></linearGradient></defs>
    ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--border)" stroke-dasharray="3 3"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`).join('')}
    <path d="${area}" fill="url(#af)"/><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
    ${pts.map(([px, py], i) => `<circle cx="${px}" cy="${py}" r="${points[i].v ? 3.2 : 0}" fill="var(--card,#fff)" stroke="var(--accent)" stroke-width="2"><title>${points[i].label}: ${points[i].v} ${label}</title></circle>${i % every === 0 || i === points.length - 1 ? `<text x="${px}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${points[i].label}</text>` : ''}`).join('')}</svg>`;
}
function barList(rows, { valueLabel = (v) => v, color = 'var(--accent)' } = {}) {
  const max = Math.max(1, ...rows.map((r) => r.v));
  return `<div class="barlist">${rows.map((r) => `<div class="barlist-row"><span class="barlist-name" title="${esc(r.name)}">${esc(r.name)}</span><div class="barlist-track" role="img" aria-label="${esc(r.name)}: ${esc(String(valueLabel(r.v)))}"><div style="width:${Math.max(2, Math.round((r.v / max) * 100))}%;background:${r.color || color}"></div></div><span class="barlist-v">${esc(String(valueLabel(r.v)))}</span></div>`).join('')}</div>`;
}
const STATUS_COLORS = { new: '#0a6f86', contacted: '#a5610a', consultation: '#3a4a9f', enrolled: '#0a7d5a', not_interested: '#a12c2c', cancelled: '#8b95a3' };
function stackBar(by) {
  const total = Object.values(by).reduce((a, b) => a + b, 0);
  if (!total) return '<p class="muted" style="font-size:.85rem">Hozircha ariza yo\'q.</p>';
  return `<div class="stack" role="img" aria-label="Arizalar holati bo'yicha taqsimot">${STATUS_ORDER.filter((s) => by[s]).map((s) => `<div style="flex:${by[s]};background:${STATUS_COLORS[s]}" title="${STATUS[s]}: ${by[s]}"></div>`).join('')}</div>
    <ul class="legend">${STATUS_ORDER.map((s) => `<li><i style="background:${STATUS_COLORS[s]}"></i>${STATUS[s]}<b>${by[s] || 0}</b><span>${total ? Math.round(((by[s] || 0) / total) * 100) : 0}%</span></li>`).join('')}</ul>`;
}

// ---------------- dashboard ----------------
const ACTION_LABEL = { login: 'Kirish', login_failed: "Noto'g'ri kod", inquiry_new: 'Yangi ariza', inquiry_status: 'Ariza holati', inquiry_edit: 'Ariza tahriri', content_update: 'Kontent', security: 'Xavfsizlik' };
const actionLabel = (a) => ACTION_LABEL[a] || (a.endsWith('_create') ? "Qo'shildi" : a.endsWith('_update') ? 'Tahrirlandi' : a.endsWith('_delete') ? "O'chirildi" : a);
async function pageDashboard(page) {
  const [s, sources, sys] = await Promise.all([A('/api/admin/stats'), A('/api/admin/sources'), A('/api/admin/system')]);
  const mig = sys.migration; const needMig = mig.missingTables.length || Object.keys(mig.missingColumns).length;
  const contacted = (s.byStatus.contacted || 0) + (s.byStatus.consultation || 0);
  const K = [['Jami arizalar', s.total, 'inbox', '/admin/arizalar'], ['Yangi (javob kutmoqda)', s.byStatus.new || 0, 'clock', '/admin/arizalar?status=new'], ["Bog'lanilgan", contacted, 'phone', '/admin/arizalar?status=contacted'], ["O'qishga qabul qilingan", s.byStatus.enrolled || 0, 'checkc', '/admin/arizalar?status=enrolled'],
    ['Konversiya', pct(s.conversion), 'trend', '/admin/arizalar'], ['Faol kurslar', s.activeCourses, 'book', '/admin/kurslar'], ['Faol kampaniyalar', s.activeCampaigns, 'mega', '/admin/reklama'], ['Reklama ko\'rishlar / bosishlar', `${s.impressions.toLocaleString('en-US')} / ${s.clicks.toLocaleString('en-US')}`, 'chart', '/admin/reklama']];
  page.innerHTML = `${head("Umumiy ko'rinish", "Barcha raqamlar bazadagi haqiqiy ma'lumotlardan hisoblanadi.", `<a class="btn btn-primary btn-sm" href="/admin/arizalar" data-nav>Arizalarni ko'rish${ic('arrow')}</a>`)}
    ${needMig ? `<div class="alert warn" style="margin-bottom:1rem">${ic('alert')}<div><p><b>Supabase'da yangilash SQL'i bajarilmagan.</b> Kampaniyalar, faollik jurnali va arizalardagi yangi maydonlar shundan keyin ishlaydi.</p><p class="hint">Supabase → SQL Editor → <span class="mono">supabase/migrations/2026-12-18_upgrade.sql</span> faylini joylab, Run bosing. Mavjud ma'lumotlar o'zgarmaydi.</p></div></div>` : ''}
    <div class="kpis kpis-8">${K.map(([l, v, i, to]) => `<a class="kpi" href="${to}" data-nav><div class="top"><span class="ic">${ic(i)}</span></div><p class="v">${esc(String(v))}</p><p class="l">${l}</p></a>`).join('')}</div>
    <div class="dash-grid"><section class="panel"><div class="panel-h"><h2>So'nggi 30 kundagi arizalar</h2><span class="muted" style="font-size:.8rem">Jami: ${s.perDay.reduce((a, d) => a + d.count, 0)}</span></div>${areaChart(s.perDay.map((d) => ({ label: `${d.day.slice(8, 10)}.${d.day.slice(5, 7)}`, v: d.count })))}</section>
      <section class="panel"><div class="panel-h"><h2>Arizalar holati</h2></div>${stackBar(s.byStatus)}</section></div>
    <div class="dash-grid g-eq">
      <section class="panel"><div class="panel-h"><h2>Haftalik ro'yxatdan o'tish</h2><span class="muted" style="font-size:.8rem">12 hafta: arizalar / qabul qilinganlar</span></div>
        <div class="weekbars" role="img" aria-label="Haftalik arizalar">${(() => { const mx = Math.max(1, ...s.weeks.map((w) => w.count)); return s.weeks.map((w) => `<div class="wb" title="${w.from}: ${w.count} ariza, ${w.enrolled} qabul"><div class="wb-col"><i style="height:${(w.count / mx) * 100}%"></i><b style="height:${(w.enrolled / mx) * 100}%"></b></div><span>${w.from.slice(8, 10)}.${w.from.slice(5, 7)}</span></div>`).join(''); })()}</div>
        <p class="legend-inline"><i style="background:var(--tint-3)"></i>Arizalar <i style="background:var(--accent)"></i>Qabul qilinganlar</p></section>
      <section class="panel"><div class="panel-h"><h2>Kurslar mashhurligi</h2></div>${s.coursePopularity.length ? barList(s.coursePopularity.map((c) => ({ name: c.title, v: c.count })), { valueLabel: (v) => `${v} ariza` }) : '<p class="muted">Kurslar yo\'q.</p>'}</section>
    </div>
    <div class="dash-grid g-eq">
      <section class="panel"><div class="panel-h"><h2>Kampaniyalar samaradorligi</h2><a class="link-arrow" href="/admin/reklama" data-nav style="font-size:.8rem">Barchasi${ic('arrow')}</a></div>
        ${s.campaigns.length ? `<div class="table-wrap"><table class="t t-sm"><thead><tr><th>Kampaniya</th><th>Holat</th><th>Ko'rish</th><th>Bosish</th><th>CTR</th></tr></thead><tbody>${s.campaigns.map((c) => `<tr><td>${esc(c.title)}</td><td><span class="badge cs-${c.state}">${CAMPAIGN_STATE[c.state]}</span></td><td>${c.impressions}</td><td>${c.clicks}</td><td>${pct(c.ctr)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted" style="font-size:.85rem">Hozircha kampaniya yo'q. <a href="/admin/reklama" data-nav style="color:var(--accent);font-weight:600">Birinchisini yarating →</a></p>`}</section>
      <section class="panel"><div class="panel-h"><h2>Arizalar qayerdan kelyapti</h2></div>${sources.length ? barList(sources.map((x) => ({ name: x.name, v: x.count }))) : '<p class="muted" style="font-size:.85rem">Hozircha ma\'lumot yo\'q.</p>'}</section>
    </div>
    <section class="panel" style="margin-top:1rem"><div class="panel-h"><h2>So'nggi faollik</h2><a class="link-arrow" href="/admin/jurnal" data-nav style="font-size:.8rem">Jurnal${ic('arrow')}</a></div>
      ${s.recent.length ? `<ul class="activity">${s.recent.map((a) => `<li><span class="badge act-${a.action.split('_')[0]}">${esc(actionLabel(a.action))}</span><span class="act-d">${esc(a.detail)}</span><time>${fmtDateTime(a.created_date)}</time></li>`).join('')}</ul>` : '<p class="muted" style="font-size:.85rem">Hozircha faollik yo\'q.</p>'}</section>`;
}

// ---------------- inquiries ----------------
const APP_F = { q: '', status: 'all', course_id: 'all', range: 'all', from: '', to: '', dup: '', sort: '-created_date', limit: 100 };
const tgLink = (phone) => `https://t.me/+998${phoneDigits(phone)}`;
const statusSelect = (a) => `<select class="in in-xs st-select ${STATUS_CLS[a.status] || ''}" data-status="${a.id}" aria-label="${esc(a.full_name)} — holat">${STATUS_ORDER.map((s) => `<option value="${s}" ${a.status === s ? 'selected' : ''}>${STATUS[s]}</option>`).join('')}</select>`;
async function pageApplications(page) {
  const qs0 = new URLSearchParams(location.search); if (qs0.get('status')) APP_F.status = qs0.get('status');
  const [courses, groups] = await Promise.all([A('/api/admin/Course'), A('/api/admin/Group')]);
  let list = []; let fresh = 0; let debounce;
  page.innerHTML = `${head('Arizalar', "Har bir ariza bazada saqlanadi. Holatni ro'yxatning o'zida tez o'zgartirish mumkin.", `<div style="display:flex;gap:.5rem"><button class="btn btn-outline btn-sm" id="refresh">${ic('refresh')}Yangilash</button><button class="btn btn-primary btn-sm" id="csv">${ic('download')}CSV</button></div>`)}
    <div id="freshBar" aria-live="polite"></div>
    <div class="status-tabs" role="tablist" aria-label="Holat bo'yicha">${[['all', 'Barchasi'], ...STATUS_ORDER.map((s) => [s, STATUS[s]])].map(([v, l]) => `<button role="tab" data-st="${v}" aria-selected="${APP_F.status === v}" class="${APP_F.status === v ? 'on' : ''}">${l}<span class="st-count" data-cnt="${v}"></span></button>`).join('')}</div>
    <div class="filters f6"><div class="search">${ic('search')}<label class="sr-only" for="fq">Qidirish</label><input class="in sm" id="fq" placeholder="Ism, telefon yoki ariza raqami" value="${esc(APP_F.q)}"></div>
      <select class="in sm" id="fc" aria-label="Kurs"><option value="all">Barcha kurslar</option>${courses.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select>
      <select class="in sm" id="fr" aria-label="Sana"><option value="all">Barcha vaqt</option><option value="1">Bugun</option><option value="7">So'nggi 7 kun</option><option value="30">So'nggi 30 kun</option><option value="custom">Sana oralig'i…</option></select>
      <select class="in sm" id="fo" aria-label="Tartib"><option value="-created_date">Eng yangi</option><option value="created_date">Eng eski</option><option value="name">Ism (A–Z)</option><option value="status">Holat bo'yicha</option></select>
      <label class="check dup-check"><input type="checkbox" id="fdup" ${APP_F.dup ? 'checked' : ''}><span>Faqat takroriylar</span></label></div>
    <div class="filters f-range ${APP_F.range === 'custom' ? '' : 'hidden'}" id="rangeRow"><label class="l" style="margin:0;align-self:center">Dan</label><input class="in sm" type="date" id="ffrom" value="${APP_F.from}"><label class="l" style="margin:0;align-self:center">Gacha</label><input class="in sm" type="date" id="fto" value="${APP_F.to}"></div>
    <div class="list-meta"><p id="countLbl">Yuklanmoqda...</p><button class="hidden" id="clr">Filtrlarni tozalash</button></div>
    <div class="panel" style="padding:0;overflow:hidden" id="listBox"></div><div id="more" style="text-align:center;margin-top:1rem"></div>`;
  $('#fc').value = APP_F.course_id; $('#fr').value = APP_F.range; $('#fo').value = APP_F.sort;
  const filtered = () => APP_F.status !== 'all' || APP_F.course_id !== 'all' || APP_F.range !== 'all' || !!APP_F.q || !!APP_F.dup;
  async function load() {
    const params = { ...APP_F }; if (params.range === 'custom') params.range = 'all'; else { params.from = ''; params.to = ''; }
    list = await A(`/api/admin/applications?${new URLSearchParams(params)}`);
    const all = await A(`/api/admin/applications?limit=5000`);
    $$('[data-cnt]').forEach((el) => { const v = el.dataset.cnt; const n = v === 'all' ? all.length : all.filter((a) => a.status === v).length; el.textContent = n ? ` ${n}` : ''; });
    $('#countLbl').textContent = `${list.length} ta ariza${filtered() ? ' (filtrlangan)' : ''}`;
    $('#clr').classList.toggle('hidden', !filtered());
    const box = $('#listBox');
    if (!list.length) { box.innerHTML = `<div style="text-align:center;padding:3rem 1rem"><span class="ic-box" style="margin:0 auto">${ic('inbox', 'icon-lg')}</span><p class="h" style="font-weight:700;margin-top:1rem">Ariza topilmadi</p><p class="muted" style="font-size:.85rem">Yangi ariza kelganda bu ro'yxat avtomatik yangilanadi.</p></div>`; $('#more').innerHTML = ''; return; }
    box.innerHTML = `<div class="desk-table table-wrap"><table class="t"><thead><tr><th>Ariza</th><th>O'quvchi</th><th>Kurs</th><th>Bog'lanish</th><th>Sana</th><th>Holat</th><th><span class="sr-only">Amallar</span></th></tr></thead><tbody>
      ${list.map((a) => `<tr class="click" data-open="${a.id}"><td class="mono" style="font-size:.75rem;font-weight:600;color:var(--accent);white-space:nowrap">${esc(a.application_id)}${a.duplicate ? '<span class="badge dup" title="Shu telefon raqamidan boshqa ariza ham bor">takroriy</span>' : ''}</td><td><p style="font-weight:600">${esc(a.full_name)}</p><p class="muted mono" style="font-size:.75rem">${esc(a.phone)}</p></td><td><p>${esc(a.course_name)}</p><p class="muted" style="font-size:.75rem">${esc(a.group_name || '')}</p></td><td class="muted" style="font-size:.8rem">${esc(CONTACT[a.contact_method] || '—')}</td><td class="muted" style="white-space:nowrap;font-size:.8rem">${fmtDateTime(a.created_date)}</td><td data-stop>${statusSelect(a)}</td><td data-stop><div class="acts"><a class="icon-btn" href="tel:${esc(String(a.phone).replace(/\s/g, ''))}" aria-label="Qo'ng'iroq: ${esc(a.full_name)}">${ic('phone')}</a><a class="icon-btn" href="${tgLink(a.phone)}" target="_blank" rel="noopener" aria-label="Telegram: ${esc(a.full_name)}">${ic('send')}</a><button class="icon-btn danger" data-delapp="${a.id}" aria-label="O'chirish: ${esc(a.full_name)}">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table></div>
      <div class="mobile-cards" style="padding:.75rem">${list.map((a) => `<div class="m-card"><button class="m-open" data-open="${a.id}"><div style="display:flex;justify-content:space-between;gap:.5rem"><span class="mono" style="font-size:.75rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}${a.duplicate ? ' · takroriy' : ''}</span><span class="muted" style="font-size:.72rem">${fmtDateTime(a.created_date)}</span></div><p style="font-weight:600;margin-top:.4rem">${esc(a.full_name)}</p><p class="muted mono" style="font-size:.78rem">${esc(a.phone)}</p><p class="muted" style="font-size:.8rem">${esc(a.course_name)}</p></button>
        <div class="m-acts">${statusSelect(a)}<a class="icon-btn" href="tel:${esc(String(a.phone).replace(/\s/g, ''))}" aria-label="Qo'ng'iroq">${ic('phone')}</a><a class="icon-btn" href="${tgLink(a.phone)}" target="_blank" rel="noopener" aria-label="Telegram">${ic('send')}</a></div></div>`).join('')}</div>`;
    $$('[data-open]', box).forEach((el) => (el.onclick = (e) => { if (e.target.closest('[data-stop]')) return; openApplication(list.find((x) => x.id === el.dataset.open)); }));
    $$('[data-status]', box).forEach((sel) => { sel.onclick = (e) => e.stopPropagation(); sel.onchange = async () => { const a = list.find((x) => x.id === sel.dataset.status); try { await A(`/api/admin/Application/${a.id}`, { method: 'PUT', body: { status: sel.value } }); toast(`${a.full_name}: ${STATUS[sel.value]}`); load(); poll(); } catch (err) { toast(err.message, 'err'); } }; });
    $$('[data-delapp]', box).forEach((b) => (b.onclick = async (e) => { e.stopPropagation(); const a = list.find((x) => x.id === b.dataset.delapp); if (await confirmBox({ title: "Arizani o'chirish", text: `${a.full_name} (${a.application_id}) arizasi butunlay o'chiriladi. Bu amalni ortga qaytarib bo'lmaydi.` })) { await A(`/api/admin/Application/${a.id}`, { method: 'DELETE' }); toast("Ariza o'chirildi"); refresh(); } }));
    $('#more').innerHTML = list.length === APP_F.limit ? `<button class="btn btn-outline btn-sm">Ko'proq yuklash</button>` : '';
    if ($('#more button')) $('#more button').onclick = () => { APP_F.limit += 100; load(); };
  }
  const refresh = () => { fresh = 0; $('#freshBar').innerHTML = ''; load(); poll(); };
  onNewApplications = (n) => { fresh += n; $('#freshBar').innerHTML = `<div class="newbar"><p>${fresh} ta yangi ariza keldi</p><button class="btn btn-primary btn-sm">Ko'rsatish</button></div>`; $('#freshBar button').onclick = refresh; };
  $('#fq').oninput = (e) => { clearTimeout(debounce); debounce = setTimeout(() => { APP_F.q = e.target.value.trim(); load(); }, 300); };
  $$('[data-st]').forEach((b) => (b.onclick = () => { APP_F.status = b.dataset.st; $$('[data-st]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); }); history.replaceState({}, '', APP_F.status === 'all' ? '/admin/arizalar' : `/admin/arizalar?status=${APP_F.status}`); load(); }));
  $('#fc').onchange = (e) => { APP_F.course_id = e.target.value; load(); };
  $('#fr').onchange = (e) => { APP_F.range = e.target.value; $('#rangeRow').classList.toggle('hidden', APP_F.range !== 'custom'); load(); };
  $('#ffrom').onchange = (e) => { APP_F.from = e.target.value; load(); }; $('#fto').onchange = (e) => { APP_F.to = e.target.value; load(); };
  $('#fo').onchange = (e) => { APP_F.sort = e.target.value; load(); };
  $('#fdup').onchange = (e) => { APP_F.dup = e.target.checked ? '1' : ''; load(); };
  $('#clr').onclick = () => { Object.assign(APP_F, { q: '', status: 'all', course_id: 'all', range: 'all', from: '', to: '', dup: '' }); history.replaceState({}, '', '/admin/arizalar'); pageApplications(page); };
  $('#refresh').onclick = refresh;
  $('#csv').onclick = () => {
    if (!list.length) return toast("Yuklash uchun ariza yo'q");
    downloadCsv(`arizalar-${new Date().toISOString().slice(0, 10)}.csv`, [['Ariza raqami', 'Ism va familiya', 'Telefon', 'Kurs', 'Guruh', "Bog'lanish usuli", 'Bilim darajasi', 'Yosh', 'Maktab/universitet', "O'quvchi xabari", 'Manba', 'Holat', "To'lov", "O'quvchiga ko'rinadigan izoh", 'Ichki izoh', 'Takroriy', 'Sana'],
      ...list.map((a) => [a.application_id, a.full_name, a.phone, a.course_name, a.group_name, CONTACT[a.contact_method] || '', labelOf(KNOW, a.level) || a.level, a.age ?? '', a.school, a.comment, a.source || '', STATUS[a.status], PAY[a.payment_status] || '', a.admin_note || '', a.private_note || '', a.duplicate ? 'ha' : '', fmtDateTime(a.created_date)])]);
  };
  function openApplication(a) {
    let editing = false; let cur = { ...a };
    const m = openModal('<div id="appDlg"></div>', { size: 'lg' });
    const draw = () => {
      const g = groups.filter((x) => x.course_id === cur.course_id);
      $('#appDlg', m.el).innerHTML = `<div style="padding:1.75rem"><button class="icon-btn x" data-x aria-label="Yopish">${ic('x')}</button>
        <div style="display:flex;flex-wrap:wrap;gap:.4rem;align-items:center"><span class="mono" style="font-size:.8rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</span><span class="badge ${STATUS_CLS[a.status]}">${STATUS[a.status]}</span><span class="badge pay-${a.payment_status}">${PAY[a.payment_status] || ''}</span>${a.duplicate ? '<span class="badge dup">takroriy telefon</span>' : ''}</div>
        <h2 style="font-size:1.4rem;font-weight:800;margin-top:.5rem">${esc(a.full_name)}</h2><p class="muted" style="font-size:.8rem">Ariza yuborilgan: ${fmtDateTime(a.created_date)}${a.source ? ` · Manba: ${esc(a.source)}` : ''}</p>
        <div class="quick-contact"><a class="btn btn-primary btn-sm" href="tel:${esc(String(a.phone).replace(/\s/g, ''))}">${ic('phone')}${esc(a.phone)}</a><a class="btn btn-outline btn-sm" href="${tgLink(a.phone)}" target="_blank" rel="noopener">${ic('send')}Telegram'da yozish</a><button class="btn btn-ghost btn-sm" data-copyphone>${ic('copy')}Nusxalash</button>${a.contact_method ? `<span class="muted" style="font-size:.8rem">Afzal ko'rgan usul: <b>${esc(CONTACT[a.contact_method])}</b></span>` : ''}</div>
        <p class="l" style="margin-top:1.1rem">Holatni o'zgartirish</p><div class="pipeline">${STATUS_ORDER.map((v) => `<button type="button" class="pipe ${a.status === v ? 'on' : ''}" data-st="${v}" aria-pressed="${a.status === v}">${STATUS[v]}</button>`).join('')}</div>
        <div style="margin-top:1.25rem">${editing ? `<div class="form form-2col">
          <div><label class="l" for="e-name">Ism va familiya</label><input class="in" id="e-name" data-k="full_name" value="${esc(cur.full_name)}"></div>
          <div><label class="l" for="e-phone">Telefon</label><input class="in" id="e-phone" data-k="phone" value="${esc(cur.phone)}"></div>
          <div><label class="l" for="e-course">Kurs</label><select class="in" id="e-course" data-k="course_id">${courses.map((c) => `<option value="${c.id}" ${c.id === cur.course_id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</select></div>
          <div><label class="l" for="e-group">Guruh</label><select class="in" id="e-group" data-k="group_id"><option value="">— tanlanmagan —</option>${g.map((x) => `<option value="${x.id}" ${x.id === cur.group_id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
          <div><label class="l" for="e-cm">Bog'lanish usuli</label><select class="in" id="e-cm" data-k="contact_method"><option value="">—</option>${Object.entries(CONTACT).map(([v, l]) => `<option value="${v}" ${cur.contact_method === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div><label class="l" for="e-pay">To'lov holati</label><select class="in" id="e-pay" data-k="payment_status">${Object.entries(PAY).map(([v, l]) => `<option value="${v}" ${v === (cur.payment_status || 'unpaid') ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div><label class="l" for="e-level">Bilim darajasi</label><select class="in" id="e-level" data-k="level"><option value="">—</option>${KNOW.map((k) => `<option value="${k.value}" ${k.value === cur.level ? 'selected' : ''}>${k.label}</option>`).join('')}</select></div>
          <div><label class="l" for="e-age">Yosh</label><input class="in" id="e-age" data-k="age" inputmode="numeric" value="${esc(cur.age ?? '')}"></div>
          <div style="grid-column:1/-1"><label class="l" for="e-school">Maktab / universitet</label><input class="in" id="e-school" data-k="school" value="${esc(cur.school || '')}"></div>
          <div style="grid-column:1/-1"><label class="l" for="e-comment">O'quvchi xabari</label><textarea class="in" id="e-comment" rows="2" data-k="comment">${esc(cur.comment || '')}</textarea></div></div>`
        : `<div class="info-grid info-3">${[['Kurs', a.course_name || '—'], ['Guruh', a.group_name || '—'], ['Bilim darajasi', labelOf(KNOW, a.level) || '—'], ['Yosh', a.age ?? '—'], ['Maktab / universitet', a.school || '—'], ["To'lov", PAY[a.payment_status] || '—']].map(([k, v]) => `<div class="info"><div class="k">${k}</div><div class="v">${esc(String(v))}</div></div>`).join('')}</div>
          ${a.comment ? `<div class="info" style="margin-top:.75rem"><div class="k">O'quvchi xabari</div><div class="v" style="font-weight:400">${esc(a.comment)}</div></div>` : ''}`}
          <div class="form form-2col" style="margin-top:1rem">
            <div><label class="l" for="e-private">${ic('lock')} Ichki izoh <span class="opt">(faqat adminlar ko'radi)</span></label><textarea class="in" id="e-private" rows="3" data-k="private_note" placeholder="Masalan: 18:00 dan keyin qo'ng'iroq qilish">${esc(cur.private_note || '')}</textarea></div>
            <div><label class="l" for="e-admin">${ic('user')} O'quvchiga izoh <span class="opt">(kabinetida ko'rinadi)</span></label><textarea class="in" id="e-admin" rows="3" data-k="admin_note" placeholder="Masalan: Darslar dushanba kuni boshlanadi">${esc(cur.admin_note || '')}</textarea></div>
          </div></div>
        <div class="dlg-acts" style="border-top:1px solid var(--border);padding-top:1rem;margin-top:1.25rem">
          <button class="btn btn-ghost btn-danger btn-sm" data-del>${ic('trash')}O'chirish</button><span style="flex:1"></span>
          ${editing ? `<button class="btn btn-outline btn-sm" data-cancel>Bekor qilish</button>` : `<button class="btn btn-outline btn-sm" data-editapp>${ic('pencil')}Ma'lumotlarni tahrirlash</button>`}<button class="btn btn-primary btn-sm" data-save>${ic('save')}Saqlash</button></div></div>`;
      const d = $('#appDlg', m.el);
      $('[data-x]', d).onclick = m.close;
      $('[data-copyphone]', d).onclick = async () => { try { await navigator.clipboard.writeText(a.phone); toast('Telefon nusxalandi'); } catch {} };
      const upd = async (patch, msg) => { try { a = await A(`/api/admin/Application/${a.id}`, { method: 'PUT', body: patch }); a.duplicate = cur.duplicate; cur = { ...a }; editing = false; draw(); load(); poll(); if (msg) toast(msg); } catch (err) { toast(err.message, 'err'); } };
      $$('[data-st]', d).forEach((b) => (b.onclick = () => { if (b.dataset.st !== a.status) upd({ status: b.dataset.st }, `Holat: ${STATUS[b.dataset.st]}`); }));
      $$('[data-k]', d).forEach((el) => (el.oninput = el.onchange = () => { cur[el.dataset.k] = el.value; if (el.dataset.k === 'course_id') { cur.group_id = ''; draw(); } }));
      if ($('[data-editapp]', d)) $('[data-editapp]', d).onclick = () => { editing = true; draw(); };
      if ($('[data-cancel]', d)) $('[data-cancel]', d).onclick = () => { editing = false; cur = { ...a }; draw(); };
      $('[data-save]', d).onclick = () => upd(editing ? { full_name: cur.full_name, phone: cur.phone, age: cur.age === '' ? null : cur.age, level: cur.level, course_id: cur.course_id, group_id: cur.group_id, contact_method: cur.contact_method || '', payment_status: cur.payment_status, school: cur.school, comment: cur.comment, admin_note: cur.admin_note, private_note: cur.private_note } : { admin_note: cur.admin_note, private_note: cur.private_note }, 'Saqlandi');
      $('[data-del]', d).onclick = async () => { if (await confirmBox({ title: "Arizani o'chirish", text: `${a.full_name} (${a.application_id}) arizasi butunlay o'chiriladi. Bu amalni ortga qaytarib bo'lmaydi.` })) { await A(`/api/admin/Application/${a.id}`, { method: 'DELETE' }); m.close(); toast("Ariza o'chirildi"); load(); poll(); } };
    };
    draw();
  }
  load();
}

// ---------------- courses ----------------
const COURSE_FIELDS = [
  { name: 'title', label: 'Kurs nomi', type: 'text', required: true, placeholder: "Kimyo — boshlang'ich daraja", wide: true }, { name: 'level', label: 'Daraja', type: 'select', required: true, options: LEVELS },
  { name: 'audience', label: 'Kimlar uchun', type: 'text', placeholder: "Masalan: 7–11-sinf o'quvchilari" },
  { name: 'short_description', label: 'Qisqa tavsif', type: 'text', required: true, wide: true }, { name: 'description', label: "To'liq dastur / tavsif", type: 'textarea', rows: 4, wide: true },
  { name: 'image_url', label: 'Kurs rasmi', type: 'file', hint: "Ixtiyoriy. Yuklanmasa, daraja bo'yicha chizma ko'rsatiladi.", wide: true },
  { name: 'teacher_name', label: "O'qituvchi", type: 'text' }, { name: 'duration', label: 'Davomiyligi', type: 'text', placeholder: '3 oy' },
  { name: 'schedule', label: 'Haftalik jadval', type: 'text', placeholder: 'Haftada 3 kun · 90 daqiqa' }, { name: 'price_monthly', label: "Oylik narx (so'm)", type: 'number', hint: "Bo'sh qoldirilsa, saytda narx ko'rsatilmaydi." },
  { name: 'enrollment_status', label: 'Qabul holati', type: 'select', options: ENROLL }, { name: 'order', label: 'Tartib raqami', type: 'number' },
  { name: 'active', label: "Saytda ko'rsatish", type: 'switch', hint: "O'chirilsa, kurs saytdan yashiriladi (arizalar saqlanib qoladi)." },
  { name: 'featured', label: 'Bosh sahifada ajratib ko\'rsatish', type: 'switch', hint: '«Tavsiya etiladi» belgisi bilan birinchi o\'rinda chiqadi.' },
];
async function pageCourses(page) {
  const [items, apps] = await Promise.all([A('/api/admin/Course'), A('/api/admin/applications?limit=5000')]); const h = crudHandlers('Course', () => pageCourses(page));
  page.innerHTML = `${head('Kurslar', "Narx, tavsif, rasm va qabul holatini shu yerdan boshqaring. Arizasi bor kurs o'chirilmaydi — uni yashirish mumkin.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Yangi kurs</button>`)}
    <div class="panel" style="padding:0;overflow:hidden">${items.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Kurs</th><th>Daraja</th><th>Narx</th><th>Qabul</th><th>Arizalar</th><th>Saytda</th><th><span class="sr-only">Amallar</span></th></tr></thead><tbody>${items.map((c) => `<tr><td><div style="display:flex;gap:.75rem;align-items:center">${c.image_url ? `<img src="${esc(c.image_url)}" alt="" style="width:3rem;height:2.2rem;object-fit:cover;border-radius:6px">` : ''}<div><p style="font-weight:600">${esc(c.title)}${c.featured ? ' <span class="badge st-approved">tavsiya</span>' : ''}</p><p class="muted" style="font-size:.75rem">${esc(c.schedule || '')}</p></div></div></td><td>${esc(labelOf(LEVELS, c.level) || c.level || '—')}</td><td class="mono" style="white-space:nowrap">${Number(c.price_monthly) > 0 ? money(c.price_monthly) : '—'}</td><td><span class="badge s-${c.enrollment_status || 'closed'}">${esc(labelOf(ENROLL, c.enrollment_status) || '—')}</span></td><td>${apps.filter((a) => a.course_id === c.id).length}</td><td><label class="switch" title="Saytda ko'rsatish"><input type="checkbox" data-active="${c.id}" aria-label="${esc(c.title)} saytda ko'rinsin" ${c.active !== false ? 'checked' : ''}><span></span></label></td><td>${actBtns(c.id, c.title)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted" style="padding:2rem;text-align:center">Hozircha kurs qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => recordDialog({ title: 'Yangi kurs', fields: COURSE_FIELDS, wide: true, initial: { order: items.length + 1, enrollment_status: 'open', level: 'boshlangich', active: true }, onSubmit: h.create });
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const c = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Kursni tahrirlash', fields: COURSE_FIELDS, wide: true, initial: { ...c, active: c.active !== false }, onSubmit: (d) => h.update(c.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const c = items.find((x) => x.id === b.dataset.del); h.remove(c.id, `«${c.title}» kursi o'chiriladi.`); }));
  $$('[data-active]', page).forEach((inp) => (inp.onchange = async () => { try { await A(`/api/admin/Course/${inp.dataset.active}`, { method: 'PUT', body: { active: inp.checked } }); toast(inp.checked ? "Kurs saytda ko'rinadi" : 'Kurs saytdan yashirildi'); } catch (e) { toast(e.message, 'err'); inp.checked = !inp.checked; } }));
}

// ---------------- groups ----------------
async function pageGroups(page) {
  const [items, courses, teachers] = await Promise.all([A('/api/admin/Group'), A('/api/admin/Course'), A('/api/admin/Teacher')]);
  const h = crudHandlers('Group', () => pageGroups(page));
  const F = [{ name: 'name', label: 'Guruh nomi', type: 'text', required: true, placeholder: 'K-101 — ertalabki guruh' }, { name: 'course_id', label: 'Kurs', type: 'select', required: true, options: courses.map((c) => ({ value: c.id, label: c.title })) },
    { name: 'teacher_id', label: "O'qituvchi", type: 'select', options: teachers.map((x) => ({ value: x.id, label: x.full_name })) }, { name: 'schedule', label: 'Dars jadvali', type: 'text', placeholder: 'Du · Cho · Ju, 09:00' },
    { name: 'seats_total', label: 'Jami joylar', type: 'number' }, { name: 'seats_taken', label: 'Band joylar', type: 'number', hint: "Ariza «O'qishga qabul qilindi» bo'lganda avtomatik oshadi." },
    { name: 'status', label: 'Holat', type: 'select', options: GROUP_STATUS }, { name: 'order', label: 'Tartib raqami', type: 'number' }];
  const stCls = { open: 's-open', full: 's-limited', closed: 's-closed' };
  page.innerHTML = `${head('Guruhlar', "Jadval, o'qituvchi va joylar sonini boshqaring.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Yangi guruh</button>`)}
    <div class="cards c3">${items.map((g) => { const free = Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0); return `<div class="rec"><div style="display:flex;justify-content:space-between;gap:.5rem"><div><p class="h" style="font-weight:700">${esc(g.name)}</p><p style="color:var(--accent);font-size:.8rem;font-weight:600">${esc(g.course_name || '')}</p></div>${actBtns(g.id, g.name)}</div>
      <p class="muted" style="font-size:.85rem;margin-top:.75rem;display:flex;gap:.4rem;align-items:center">${ic('cal')}${esc(g.schedule || 'Jadval kiritilmagan')}</p><p class="muted" style="font-size:.85rem;display:flex;gap:.4rem;align-items:center;margin-top:.25rem">${ic('user')}${esc(g.teacher_name || "O'qituvchi belgilanmagan")}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem"><span class="seats">${free} / ${g.seats_total || 0} bo'sh joy</span><span class="badge ${stCls[g.status] || 's-closed'}">${esc(labelOf(GROUP_STATUS, g.status) || g.status || '')}</span></div></div>`; }).join('') || `<p class="muted">Hozircha guruh qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => { if (!courses.length) return toast("Avval kurs qo'shing", 'err'); recordDialog({ title: 'Yangi guruh', fields: F, initial: { order: items.length + 1, status: 'open', seats_total: 12, seats_taken: 0 }, onSubmit: h.create }); };
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const g = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Guruhni tahrirlash', fields: F, initial: g, onSubmit: (d) => h.update(g.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const g = items.find((x) => x.id === b.dataset.del); h.remove(g.id, `«${g.name}» guruhi o'chiriladi.`); }));
}

// ---------------- teachers ----------------
const TEACHER_FIELDS = [{ name: 'full_name', label: 'Ism va familiya', type: 'text', required: true }, { name: 'title', label: 'Lavozim', type: 'text', placeholder: "Kimyo fani o'qituvchisi" },
  { name: 'photo_url', label: 'Surat', type: 'file', hint: "Faqat ustozning o'z surati. Saytda ochiq ko'rinadi.", wide: true },
  { name: 'bio', label: 'Qisqa tarjimai hol', type: 'textarea', rows: 4, wide: true },
  { name: 'qualifications', label: 'Malaka va yutuqlar', type: 'textarea', rows: 3, wide: true, hint: "Faqat tasdiqlangan ma'lumot: diplom, sertifikat, toifa va h.k. Har birini yangi qatorda yozing." },
  { name: 'philosophy', label: "O'qitish falsafasi", type: 'textarea', rows: 2, wide: true, placeholder: "Masalan: Kimyoni yodlash emas, tushunish kerak." },
  { name: 'specialization', label: 'Mutaxassislik', type: 'text', placeholder: 'Umumiy va organik kimyo' }, { name: 'experience', label: 'Tajriba', type: 'text', placeholder: 'Masalan: 8 yil', hint: "Bo'sh qoldirilsa, saytda ko'rsatilmaydi." },
  { name: 'courses', label: 'Dars beradigan kurslar', type: 'text', wide: true },
  { name: 'telegram_url', label: 'Telegram havolasi', type: 'text', placeholder: 'https://t.me/...' }, { name: 'instagram_url', label: 'Instagram havolasi', type: 'text', placeholder: 'https://www.instagram.com/...' }, { name: 'order', label: 'Tartib raqami', type: 'number' }];
async function pageTeachers(page) {
  const items = await A('/api/admin/Teacher'); const h = crudHandlers('Teacher', () => pageTeachers(page));
  page.innerHTML = `${head('Ustozlar', "Surat, tarjimai hol, malaka va ijtimoiy tarmoq havolalari. O'zgarishlar saytda darhol ko'rinadi.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Ustoz qo'shish</button>`)}
    <div class="cards c3">${items.map((x) => `<div class="rec"><div class="rec-img">${x.photo_url ? `<img src="${esc(x.photo_url)}" alt="${esc(x.full_name)}">` : ic('grad', 'icon-lg')}${actBtns(x.id, x.full_name)}</div>
      <p class="h" style="font-weight:700;margin-top:1rem">${esc(x.full_name)}</p><p style="color:var(--accent);font-size:.8rem;font-weight:600">${esc(x.title || '')}</p><p class="muted" style="font-size:.85rem;margin-top:.5rem">${esc(x.bio || '')}</p>
      ${!x.qualifications || !x.philosophy ? `<p class="hint" style="margin-top:.5rem">${ic('alert')} ${[!x.qualifications && 'malaka', !x.philosophy && "o'qitish falsafasi"].filter(Boolean).join(' va ')} kiritilmagan — profilni to'ldirsangiz sayt ishonchliroq ko'rinadi.</p>` : ''}</div>`).join('') || `<p class="muted">Hozircha ustoz qo'shilmagan.</p>`}</div>`;
  $('#add').onclick = () => recordDialog({ title: 'Yangi ustoz', fields: TEACHER_FIELDS, wide: true, initial: { order: items.length + 1 }, onSubmit: h.create });
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.edit); recordDialog({ title: 'Ustozni tahrirlash', fields: TEACHER_FIELDS, wide: true, initial: x, onSubmit: (d) => h.update(x.id, d) }); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.del); h.remove(x.id, `${x.full_name} profili o'chiriladi.`); }));
}

// ---------------- results ----------------
const RESULT_FIELDS = [{ name: 'student_name', label: "O'quvchi ismi", type: 'text', required: true, placeholder: 'Ali Valiyev' },
  { name: 'image_url', label: 'Sertifikat rasmi', type: 'file', required: true, hint: "Haqiqiy sertifikat rasmini yuklang (JPG yoki PNG).", wide: true },
  { name: 'exam_type', label: 'Imtihon turi', type: 'select', options: EXAM }, { name: 'exam_date', label: 'Imtihon sanasi', type: 'date' },
  { name: 'score', label: 'Ball', type: 'number', placeholder: '67.5' }, { name: 'max_score', label: 'Maksimal ball', type: 'number', placeholder: '75' },
  { name: 'grade', label: 'Daraja', type: 'select', options: ['A+', 'A', 'B+', 'B', 'C+', 'C'].map((v) => ({ value: v, label: v })) },
  { name: 'course_name', label: 'Kurs', type: 'text', placeholder: 'Milliy sertifikat' }, { name: 'note', label: 'Izoh', type: 'textarea', rows: 2, wide: true }];
let RES_Q = '';
async function pageResults(page) {
  const items = await A('/api/admin/ExamResult'); const h = crudHandlers('ExamResult', () => pageResults(page));
  page.innerHTML = `${head('Sertifikat natijalari', "Faqat haqiqiy sertifikatlarni yuklang. Saytda foiz bo'yicha avtomatik saralanadi.", `<button class="btn btn-primary btn-sm" id="add">${ic('plus')}Natija qo'shish</button>`)}
    <div class="search" style="max-width:22rem;margin-bottom:1rem">${ic('search')}<label class="sr-only" for="rq">Qidirish</label><input class="in sm" id="rq" placeholder="O'quvchi ismi yoki kurs" value="${esc(RES_Q)}"></div><div class="cards c3" id="rgrid"></div>`;
  const draw = () => {
    const q = RES_Q.toLowerCase(); const list = items.filter((r) => !q || [r.student_name, r.course_name].some((x) => String(x || '').toLowerCase().includes(q)));
    $('#rgrid').innerHTML = list.map((r) => `<div class="rec"><div class="rec-img cert" ${r.image_url ? `data-view="${r.id}"` : ''}>${r.image_url ? `<img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)}" loading="lazy">` : ic('award', 'icon-lg')}${actBtns(r.id, r.student_name)}</div>
      <p class="h" style="font-weight:700;margin-top:1rem">${esc(r.student_name)}</p><p class="muted" style="font-size:.8rem">${esc(labelOf(EXAM, r.exam_type) || '—')} · ${fmtDate(r.exam_date)}</p>
      <div style="display:flex;gap:.4rem;margin-top:.6rem">${r.score != null ? `<span class="badge lvl" style="font-size:11px">${r.score}${r.max_score ? ' / ' + r.max_score : ''}</span>` : ''}${r.percent != null ? `<span class="badge st-new">${r.percent}%</span>` : ''}${r.grade ? `<span class="badge st-approved">${esc(r.grade)}</span>` : ''}</div></div>`).join('') || `<div class="empty" style="grid-column:1/-1">Hozircha natija yuklanmagan.</div>`;
    const withImg = list.filter((r) => r.image_url);
    $$('[data-view]', page).forEach((el) => (el.onclick = (e) => { if (e.target.closest('.acts')) return; openLightbox(withImg.map((r) => ({ src: r.image_url, title: r.student_name, sub: [r.score != null ? `${r.score}/${r.max_score}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || ''].filter(Boolean).join(' · ') })), withImg.findIndex((r) => r.id === el.dataset.view)); }));
    $$('[data-edit]', page).forEach((b) => (b.onclick = () => { const r = items.find((x) => x.id === b.dataset.edit); recordDialog({ title: 'Natijani tahrirlash', fields: RESULT_FIELDS, wide: true, initial: r, onSubmit: (d) => h.update(r.id, { ...d, max_score: d.max_score || 100 }) }); }));
    $$('[data-del]', page).forEach((b) => (b.onclick = () => { const r = items.find((x) => x.id === b.dataset.del); h.remove(r.id, `${r.student_name} natijasi o'chiriladi.`); }));
  };
  $('#rq').oninput = (e) => { RES_Q = e.target.value; draw(); };
  $('#add').onclick = () => recordDialog({ title: 'Yangi natija', fields: RESULT_FIELDS, wide: true, initial: { exam_type: 'milliy_sertifikat', max_score: 75, course_name: 'Milliy sertifikat' }, onSubmit: (d) => h.create({ ...d, max_score: d.max_score || 100 }) });
  draw();
}

// ---------------- advertising & campaigns ----------------
// Ready-made starting points (always saved as drafts so nothing goes live by accident).
const CAMPAIGN_TEMPLATES = [
  { kind: 'new_group', name: 'Yangi guruhga qabul', title: 'Yangi kimyo guruhiga qabul boshlandi.', cta_text: 'Joy band qilish', placement: 'top_bar' },
  { kind: 'trial', name: 'Bepul sinov darsi', title: "Kimyoni bepul sinov darsida o'rganib ko'ring.", cta_text: 'Sinov darsiga yozilish', placement: 'hero_card', warn: "Faqat ustoz haqiqatan bepul sinov darsi o'tkazsa faollashtiring." },
  { kind: 'intensive', name: 'Intensiv tayyorgarlik', title: 'Kimyo fanidan maqsadli tayyorgarlikni boshlang.', cta_text: "Batafsil ma'lumot", placement: 'mid_banner' },
  { kind: 'referral', name: 'Do\'stni taklif qilish', title: "Do'stingizni taklif qiling va maxsus taklifdan foydalaning.", cta_text: 'Shartlarni bilish', placement: 'between_sections', warn: "Faqat taklif shartlari aniq tasdiqlangandan keyin faollashtiring va shartlarni tavsifga yozing." },
  { kind: 'deadline', name: 'Qabul muddati', title: 'Guruhga qabul muddati tugamoqda.', cta_text: 'Ariza qoldirish', placement: 'top_bar', warn: "Faqat haqiqiy muddat bo'lsa ishlating va tugash sanasini kiriting — taymer shu sanagacha sanaydi." },
  { kind: 'cross', name: 'Boshqa kurs', title: 'Yangi kursimiz bilan tanishing.', cta_text: "Ko'rish", placement: 'course_card' },
];
const KINDS = [{ value: 'new_group', label: 'Yangi guruh' }, { value: 'trial', label: 'Sinov darsi' }, { value: 'intensive', label: 'Intensiv' }, { value: 'referral', label: 'Do\'stni taklif' }, { value: 'deadline', label: 'Muddat (taymer bilan)' }, { value: 'cross', label: 'Boshqa kurs' }, { value: 'other', label: 'Boshqa' }];
const CAMPAIGN_FIELDS = [
  { name: 'title', label: 'Sarlavha', type: 'text', required: true, wide: true, maxlength: 140 },
  { name: 'description', label: 'Tavsif', type: 'textarea', rows: 2, wide: true, hint: "Qisqa va aniq. Soxta shoshilinchlik yoki «faqat 2 joy qoldi» kabi tasdiqlanmagan gaplar yozmang." },
  { name: 'cta_text', label: 'Tugma matni', type: 'text', placeholder: 'Joy band qilish' }, { name: 'cta_url', label: 'Tugma havolasi', type: 'text', placeholder: '/royxatdan-otish', hint: "Sayt ichidagi sahifa (/royxatdan-otish) yoki https:// havola." },
  { name: 'image_url', label: 'Banner rasmi', type: 'file', wide: true, hint: 'Ixtiyoriy. Popup va kartochkalarda ko\'rinadi.' },
  { name: 'placement', label: 'Joylashuv', type: 'select', required: true, noEmpty: true, options: Object.entries(PLACEMENTS).map(([v, l]) => ({ value: v, label: l })) },
  { name: 'kind', label: 'Turi', type: 'select', options: KINDS },
  { name: 'status', label: 'Holat', type: 'select', noEmpty: true, options: [{ value: 'draft', label: 'Qoralama (saytda ko\'rinmaydi)' }, { value: 'active', label: 'Faol (sanalar ichida ko\'rinadi)' }, { value: 'paused', label: "To'xtatilgan" }] },
  { name: 'device', label: 'Qurilma', type: 'select', noEmpty: true, options: [{ value: 'all', label: 'Barcha qurilmalar' }, { value: 'desktop', label: 'Faqat kompyuter' }, { value: 'mobile', label: 'Faqat telefon' }] },
  { name: 'start_at', label: 'Boshlanish vaqti', type: 'datetime', hint: "Bo'sh — darhol." }, { name: 'end_at', label: 'Tugash vaqti', type: 'datetime', hint: "Bo'sh — muddatsiz. Muddati o'tgach avtomatik yashiriladi." },
  { name: 'priority', label: 'Ustuvorlik', type: 'number', hint: "Bir joyda bir nechta faol kampaniya bo'lsa, kattasi ko'rsatiladi." },
];
function campaignPreview(c) {
  const kindIcon = c.kind === 'trial' ? 'sparkles' : c.kind === 'deadline' ? 'clock' : 'mega';
  const card = `<aside class="cmp cmp-${c.placement === 'hero_card' ? 'hero' : c.placement === 'course_card' ? 'card' : c.placement === 'mid_banner' ? 'mid' : 'wide'}">${c.image_url ? `<img class="cmp-img" src="${esc(c.image_url)}" alt="">` : `<span class="cmp-ic">${ic(kindIcon, 'icon-lg')}</span>`}<div class="cmp-body"><p class="cmp-title">${esc(c.title || 'Sarlavha')}</p>${c.description ? `<p class="cmp-desc">${esc(c.description)}</p>` : ''}${c.end_at && c.kind === 'deadline' ? `<span class="cmp-timer">${ic('clock')}<b>…</b></span>` : ''}</div>${c.cta_text ? `<span class="btn btn-primary">${esc(c.cta_text)}${ic('arrow')}</span>` : ''}</aside>`;
  const bar = `<div class="topbar" style="border-radius:12px"><div class="topbar-in" style="padding:0 1rem"><span class="promo-dot"></span><p class="promo-text">${esc(c.title || 'Sarlavha')}</p>${c.cta_text ? `<span class="promo-cta">${esc(c.cta_text)} →</span>` : ''}</div></div>`;
  const body = c.placement === 'top_bar' ? bar : c.placement === 'mobile_sticky' ? `<div class="mob-promo" style="display:flex;max-width:22rem"><span>${esc(c.title)}</span>${c.cta_text ? `<a>${esc(c.cta_text)} →</a>` : ''}</div>` : c.placement === 'popup' ? `<div class="modal sm" style="position:static;animation:none;border:1px solid var(--border)"><div class="popup"><div class="popup-art">${ic(kindIcon, 'icon-lg')}</div><div class="popup-body"><h2>${esc(c.title)}</h2>${c.description ? `<p class="muted">${esc(c.description)}</p>` : ''}<div class="popup-acts">${c.cta_text ? `<span class="btn btn-primary">${esc(c.cta_text)}</span>` : ''}<span class="btn btn-ghost">Keyinroq</span></div></div></div></div>` : card;
  openModal(`<div style="padding:1.75rem"><button class="icon-btn x" data-close aria-label="Yopish">${ic('x')}</button><h2 style="font-size:1.15rem;font-weight:800">Ko'rib chiqish</h2><p class="muted" style="font-size:.85rem;margin-top:.25rem">${esc(PLACEMENTS[c.placement] || '')} · ${c.device === 'mobile' ? 'faqat telefon' : c.device === 'desktop' ? 'faqat kompyuter' : 'barcha qurilmalar'}</p><div class="preview-stage">${body}</div><p class="hint">Saytdagi ko'rinishi tanlangan dizaynga qarab biroz farq qilishi mumkin.</p></div>`, { size: 'lg' });
}
async function pageCampaigns(page) {
  const [items, mk] = await Promise.all([A('/api/admin/campaigns').catch((e) => { if (/migration|SQL/i.test(e.message)) return null; throw e; }), A('/api/admin/marketing')]);
  const site = location.origin;
  const save = async (id, d) => { await A(id ? `/api/admin/campaigns/${id}` : '/api/admin/campaigns', { method: id ? 'PUT' : 'POST', body: d }); pageCampaigns(page); };
  const placementStats = {}; (items || []).forEach((c) => { const p = placementStats[c.placement] || (placementStats[c.placement] = { impressions: 0, clicks: 0 }); p.impressions += c.impressions; p.clicks += c.clicks; });
  page.innerHTML = `${head('Reklama va kampaniyalar', "O'z kurslaringizni saytning turli joylarida targ'ib qiling. Har bir joyda bir vaqtda faqat bitta (eng ustuvor) kampaniya ko'rinadi.", `<button class="btn btn-primary btn-sm" id="addc">${ic('plus')}Yangi kampaniya</button>`)}
    ${items === null ? `<div class="alert warn">${ic('alert')}<p>Kampaniyalar uchun Supabase'da yangilash SQL'ini bajaring (<span class="mono">supabase/migrations/2026-12-18_upgrade.sql</span>).</p></div>` : `
    <section class="panel"><div class="panel-h"><h2>Tayyor shablonlar</h2><span class="hint">Qoralama sifatida yaratiladi — tekshirib, keyin faollashtirasiz.</span></div>
      <div class="tpl-grid">${CAMPAIGN_TEMPLATES.map((tp, i) => `<button class="tpl" data-tpl="${i}"><b>${esc(tp.name)}</b><span>${esc(tp.title)}</span><small>${esc(PLACEMENTS[tp.placement])}</small>${tp.warn ? `<em>${ic('alert')}${esc(tp.warn)}</em>` : ''}</button>`).join('')}</div></section>
    <section class="panel" style="margin-top:1rem;padding:0;overflow:hidden"><div class="panel-h" style="padding:1.1rem 1.25rem 0"><h2>Kampaniyalar</h2><span class="hint">CTR = bosishlar ÷ ko'rishlar × 100. Bitta tashrifda takroriy ko'rish hisoblanmaydi.</span></div>
      ${items.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Kampaniya</th><th>Joylashuv</th><th>Holat</th><th>Muddat</th><th>Ko'rish</th><th>Bosish</th><th>CTR</th><th><span class="sr-only">Amallar</span></th></tr></thead><tbody>${items.map((c) => `<tr><td><p style="font-weight:600">${esc(c.title)}</p><p class="muted" style="font-size:.75rem">${esc((KINDS.find((k) => k.value === c.kind) || {}).label || '')}${c.device && c.device !== 'all' ? ` · ${c.device === 'mobile' ? 'telefon' : 'kompyuter'}` : ''} · ustuvorlik ${c.priority || 0}</p></td><td style="font-size:.8rem">${esc(PLACEMENTS[c.placement] || c.placement)}</td><td><span class="badge cs-${c.state}">${CAMPAIGN_STATE[c.state]}</span></td><td class="muted" style="font-size:.78rem;white-space:nowrap">${c.start_at ? fmtDate(c.start_at) : 'darhol'} → ${c.end_at ? fmtDate(c.end_at) : 'muddatsiz'}</td><td>${c.impressions}</td><td>${c.clicks}</td><td>${pct(c.ctr)}</td>
        <td><div class="acts"><button class="icon-btn" data-prev="${c.id}" aria-label="Ko'rib chiqish">${ic('search')}</button><button class="icon-btn" data-stat="${c.id}" aria-label="Statistika">${ic('chart')}</button>${c.status === 'active' ? `<button class="icon-btn" data-pause="${c.id}" aria-label="To'xtatish" title="To'xtatish">${ic('clock')}</button>` : `<button class="icon-btn" data-act="${c.id}" aria-label="Faollashtirish" title="Faollashtirish">${ic('check')}</button>`}<button class="icon-btn" data-edit="${c.id}" aria-label="Tahrirlash">${ic('pencil')}</button><button class="icon-btn danger" data-del="${c.id}" aria-label="O'chirish">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table></div>` : `<p class="muted" style="padding:1.5rem 1.25rem">Hozircha kampaniya yo'q. Shablondan boshlang yoki «Yangi kampaniya» tugmasini bosing.</p>`}</section>
    <section class="panel" style="margin-top:1rem"><div class="panel-h"><h2>Joylashuvlar samaradorligi</h2></div>${Object.keys(placementStats).length ? barList(Object.entries(placementStats).map(([p, v]) => ({ name: PLACEMENTS[p] || p, v: v.impressions ? Math.round((v.clicks / v.impressions) * 1000) / 10 : 0 })), { valueLabel: (v) => `CTR ${pct(v)}` }) : '<p class="muted" style="font-size:.85rem">Statistika kampaniyalar ko\'rsatila boshlagach paydo bo\'ladi.</p>'}</section>`}
    <section class="panel" style="margin-top:1rem"><div class="panel-h"><h2>Reklama havolalari (UTM)</h2></div><p class="muted" style="font-size:.85rem">Tashqi reklamaga (Instagram, Telegram, Facebook, Google) shu havolalarni qo'ying — arizada qaysi reklamadan kelgani avtomatik yoziladi.</p>
      <div style="display:grid;gap:.5rem;margin-top:.9rem">${[['Instagram reklama', 'instagram', 'paid'], ['Telegram kanal', 'telegram', 'post'], ['Facebook reklama', 'facebook', 'paid'], ['Google', 'google', 'cpc']].map(([n, src, med]) => { const u = `${site}/?utm_source=${src}&utm_medium=${med}&utm_campaign=qabul`; return `<div class="utm-row"><span>${n}</span><code class="mono">${esc(u)}</code><button class="btn btn-outline btn-sm" data-copy="${esc(u)}">${ic('copy')}Nusxa</button></div>`; }).join('')}</div></section>
    <section class="panel" style="margin-top:1rem"><div class="panel-h"><h2>Tashqi reklama tarmoqlari</h2><span class="badge pay-unpaid">sukut bo'yicha o'chiq</span></div>
      <p class="muted" style="font-size:.85rem">Meta Pixel va Google Analytics faqat ID kiritilsa ishlaydi. Ular tashqi kuzatuv skriptlarini yuklaydi — yoqishdan oldin maxfiylik siyosatidagi «Analitika» bandini o'qing. Begona reklama tarmoqlari (AdSense va h.k.) ulanmagan: sayt avvalo o'z kurslaringizni targ'ib qiladi.</p>
      <div class="row2" style="margin-top:1rem"><div><label class="l" for="mk-fb">Meta (Facebook/Instagram) Pixel ID</label><input class="in mono" id="mk-fb" value="${esc(mk.mk_fb_pixel)}" placeholder="123456789012345" inputmode="numeric"></div>
        <div><label class="l" for="mk-ga">Google Analytics ID</label><input class="in mono" id="mk-ga" value="${esc(mk.mk_ga_id)}" placeholder="G-XXXXXXXXXX"></div></div>
      <div style="display:flex;justify-content:flex-end;margin-top:1rem"><button class="btn btn-primary btn-sm" id="mk-save">${ic('save')}Saqlash</button></div></section>`;
  $$('[data-copy]', page).forEach((b) => (b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Havola nusxalandi'); } catch { toast("Nusxalab bo'lmadi", 'err'); } }));
  $('#mk-save').onclick = async () => {
    const fb = $('#mk-fb').value.trim(); const ga = $('#mk-ga').value.trim();
    if (fb && !/^\d{6,20}$/.test(fb)) return toast("Pixel ID faqat raqamlardan iborat bo'lishi kerak", 'err');
    if (ga && !/^(G|UA|AW)-[A-Z0-9-]{4,20}$/i.test(ga)) return toast("Google Analytics ID «G-XXXXXXXXXX» ko'rinishida bo'lishi kerak", 'err');
    await A('/api/admin/marketing', { method: 'PUT', body: { mk_fb_pixel: fb, mk_ga_id: ga } }); toast('Saqlandi');
  };
  if (items === null) return;
  const dlg = (title, initial, id) => recordDialog({ title, fields: CAMPAIGN_FIELDS, wide: true, initial, onSubmit: (d) => save(id, d), preview: campaignPreview, description: initial && CAMPAIGN_TEMPLATES.find((tp) => tp.kind === initial.kind && tp.warn && !id) ? CAMPAIGN_TEMPLATES.find((tp) => tp.kind === initial.kind).warn : '' });
  $('#addc').onclick = () => dlg('Yangi kampaniya', { status: 'draft', placement: 'top_bar', device: 'all', priority: 0, cta_url: '/royxatdan-otish' });
  $$('[data-tpl]', page).forEach((b) => (b.onclick = () => { const tp = CAMPAIGN_TEMPLATES[Number(b.dataset.tpl)]; dlg(tp.name, { title: tp.title, cta_text: tp.cta_text, cta_url: '/royxatdan-otish', placement: tp.placement, kind: tp.kind, status: 'draft', device: 'all', priority: 0 }); }));
  const find = (id) => items.find((c) => c.id === id);
  $$('[data-edit]', page).forEach((b) => (b.onclick = () => dlg('Kampaniyani tahrirlash', find(b.dataset.edit), b.dataset.edit)));
  $$('[data-prev]', page).forEach((b) => (b.onclick = () => campaignPreview(find(b.dataset.prev))));
  $$('[data-pause]', page).forEach((b) => (b.onclick = async () => { await save(b.dataset.pause, { status: 'paused' }); toast("Kampaniya to'xtatildi"); }));
  $$('[data-act]', page).forEach((b) => (b.onclick = async () => { const c = find(b.dataset.act); const tp = CAMPAIGN_TEMPLATES.find((x) => x.kind === c.kind && x.warn); if (tp && !(await confirmBox({ title: 'Faollashtirishni tasdiqlang', text: tp.warn, ok: 'Faollashtirish' }))) return; await save(c.id, { status: 'active' }); toast('Kampaniya faollashtirildi'); }));
  $$('[data-del]', page).forEach((b) => (b.onclick = async () => { const c = find(b.dataset.del); if (await confirmBox({ text: `«${c.title}» kampaniyasi va uning statistikasi o'chiriladi.` })) { await A(`/api/admin/campaigns/${c.id}`, { method: 'DELETE' }); toast("O'chirildi"); pageCampaigns(page); } }));
  $$('[data-stat]', page).forEach((b) => (b.onclick = () => {
    const c = find(b.dataset.stat);
    const days = Array.from({ length: 30 }, (_, i) => { const d = new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10); const row = c.daily.find((r) => String(r.day).slice(0, 10) === d) || {}; return { d, imp: Number(row.impressions) || 0, clk: Number(row.clicks) || 0 }; });
    openModal(`<div style="padding:1.75rem"><button class="icon-btn x" data-close aria-label="Yopish">${ic('x')}</button><h2 style="font-size:1.15rem;font-weight:800">${esc(c.title)}</h2><p class="muted" style="font-size:.85rem">${esc(PLACEMENTS[c.placement])} · ${CAMPAIGN_STATE[c.state]}</p>
      <div class="kpis" style="margin-top:1rem;grid-template-columns:repeat(3,1fr)">${[["Ko'rishlar", c.impressions], ['Bosishlar', c.clicks], ['CTR', pct(c.ctr)]].map(([l, v]) => `<div class="kpi"><p class="v" style="margin:0">${v}</p><p class="l">${l}</p></div>`).join('')}</div>
      <p class="l" style="margin-top:1.25rem">So'nggi 30 kun — ko'rishlar</p>${areaChart(days.map((x) => ({ label: `${x.d.slice(8, 10)}.${x.d.slice(5, 7)}`, v: x.imp })), { height: 180, label: "ko'rish" })}
      <p class="l" style="margin-top:.75rem">Bosishlar</p>${areaChart(days.map((x) => ({ label: `${x.d.slice(8, 10)}.${x.d.slice(5, 7)}`, v: x.clk })), { height: 150, label: 'bosish' })}</div>`, { size: 'lg' });
  }));
}

// ---------------- content ----------------
let TAB = 'faq';
async function pageContent(page) {
  page.innerHTML = `${head('Kontent boshqaruvi', "Savollar, o'quvchi fikrlari, kabinet e'lonlari, aloqa ma'lumotlari va sayt effektlari. O'zgarishlar saytda darhol ko'rinadi.")}<div class="tabs" role="tablist">${[['faq', 'Savol-javob'], ['reviews', "O'quvchi fikrlari"], ['news', "Kabinet e'lonlari"], ['contact', 'Aloqa'], ['fx', 'Sayt effektlari']].map(([k, l]) => `<button role="tab" aria-selected="${TAB === k}" data-tab="${k}" class="${TAB === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="tabBody"></div>`;
  $$('[data-tab]', page).forEach((b) => (b.onclick = () => { TAB = b.dataset.tab; pageContent(page); }));
  const body = $('#tabBody'); const reload = () => pageContent(page);
  if (TAB === 'contact') return contactTab(body);
  if (TAB === 'fx') return fxTab(body);
  const cfg = {
    faq: { entity: 'Faq', note: "Saytning «Savol-javob» bo'limida ko'rinadi. Siz savol qo'shmaguningizcha saytda umumiy 5 ta savol ko'rsatiladi.", btn: "Savol qo'shish", title: ['Yangi savol', 'Savolni tahrirlash'], empty: "Hozircha savollar qo'shilmagan.", del: 'Savol saytdan olib tashlanadi.',
      fields: [{ name: 'question', label: 'Savol', type: 'text', required: true, placeholder: 'Sinov darsi bormi?' }, { name: 'answer', label: 'Javob', type: 'textarea', required: true, rows: 4 }, { name: 'order', label: 'Tartib raqami', type: 'number', hint: "Kichik raqam yuqorida ko'rinadi" }],
      card: (x) => `<p style="font-weight:600">${esc(x.question)}</p><p class="muted" style="font-size:.85rem;margin-top:.25rem;white-space:pre-line">${esc(x.answer)}</p>` },
    reviews: { entity: 'Testimonial', note: "Faqat haqiqiy o'quvchi fikrlarini, ularning roziligi bilan qo'shing. Soxta fikr qo'shmang.", btn: "Fikr qo'shish", title: ['Yangi fikr', 'Fikrni tahrirlash'], empty: "Hozircha fikrlar qo'shilmagan. Ular qo'shilgach, saytdagi «Natijalar va fikrlar» bo'limida chiqadi.", del: 'Fikr saytdan olib tashlanadi.',
      fields: [{ name: 'student_name', label: "O'quvchi ismi", type: 'text', required: true, placeholder: 'Ism Familiya' }, { name: 'course_name', label: 'Kurs nomi', type: 'text' }, { name: 'achievement', label: 'Tasdiqlangan yutuq', type: 'text', placeholder: 'Masalan: Milliy sertifikat — A (90%)', hint: 'Faqat hujjat bilan tasdiqlangan natija.' }, { name: 'text', label: 'Fikr matni', type: 'textarea', required: true, rows: 4 }, { name: 'photo_url', label: "O'quvchi surati (ruxsati bilan)", type: 'file' }, { name: 'is_sample', label: 'Namuna belgisi', type: 'switch', hint: "Yoqilsa, saytda «Namuna» yozuvi chiqadi" }, { name: 'order', label: 'Tartib raqami', type: 'number' }],
      card: (x) => `<div style="display:flex;gap:.5rem;align-items:center"><p style="font-weight:600">${esc(x.student_name)}</p>${x.is_sample ? '<span class="badge lvl">namuna</span>' : ''}</div><p style="color:var(--accent);font-size:.8rem">${esc([x.course_name, x.achievement].filter(Boolean).join(' · '))}</p><p class="muted" style="font-size:.85rem;margin-top:.25rem">${esc(x.text)}</p>` },
    news: { entity: 'Announcement', note: "O'quvchilarning shaxsiy kabinetida (ariza holati sahifasida) ko'rinadi. Saytning yuqorisidagi e'lon qatori «Reklama va kampaniyalar» bo'limida boshqariladi.", btn: "E'lon qo'shish", title: ["Yangi e'lon", "E'lonni tahrirlash"], empty: "Hozircha e'lonlar yo'q.", del: "E'lon butunlay o'chiriladi.",
      fields: [{ name: 'title', label: 'Sarlavha', type: 'text', required: true }, { name: 'body', label: 'Matn', type: 'textarea', required: true, rows: 4 }, { name: 'published', label: "E'lon qilish", type: 'switch', hint: "Yoqilgan bo'lsa o'quvchi kabinetida ko'rinadi" }],
      card: (x) => `<div style="display:flex;gap:.5rem;align-items:center"><p style="font-weight:600">${esc(x.title)}</p><span class="badge ${x.published ? 's-open' : 's-closed'}">${x.published ? "e'lon qilingan" : 'qoralama'}</span></div><p class="muted" style="font-size:.85rem;margin-top:.25rem;white-space:pre-line">${esc(x.body)}</p><p class="mono muted" style="font-size:10px;margin-top:.4rem">${fmtDateTime(x.created_date)}</p>` },
  }[TAB];
  const items = await A(`/api/admin/${cfg.entity}`); const h = crudHandlers(cfg.entity, reload);
  body.innerHTML = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.75rem;margin-bottom:1rem"><p class="muted" style="font-size:.875rem;max-width:44rem">${cfg.note}</p><button class="btn btn-primary btn-sm" id="addc">${ic('plus')}${cfg.btn}</button></div>
    <div style="display:grid;gap:.75rem">${items.map((x) => `<div class="rec" style="display:flex;justify-content:space-between;gap:1rem"><div style="min-width:0">${cfg.card(x)}</div>${actBtns(x.id)}</div>`).join('') || `<p class="muted panel">${cfg.empty}</p>`}</div>`;
  $('#addc').onclick = () => recordDialog({ title: cfg.title[0], fields: cfg.fields, initial: TAB === 'news' ? { published: true } : { order: items.length + 1 }, onSubmit: h.create });
  $$('[data-edit]', body).forEach((b) => (b.onclick = () => { const x = items.find((y) => y.id === b.dataset.edit); recordDialog({ title: cfg.title[1], fields: cfg.fields, initial: x, onSubmit: (d) => h.update(x.id, d) }); }));
  $$('[data-del]', body).forEach((b) => (b.onclick = () => h.remove(b.dataset.del, cfg.del)));
}
async function contactTab(body) {
  const s = await A('/api/admin/settings');
  const F = [['academy_name', 'Akademiya nomi'], ['tagline', 'Qisqa shior'], ['phone', 'Telefon raqam', '+998 90 123 45 67'], ['address', 'Manzil', "Shahar, tuman, ko'cha"], ['telegram_url', 'Telegram havolasi', 'https://t.me/...'], ['instagram_url', 'Instagram havolasi'], ['instagram_teacher_url', 'Ustoz Instagram havolasi'], ['footer_note', 'Footer tavsifi', '', true]];
  body.innerHTML = `<div class="panel"><p class="muted" style="font-size:.875rem">Bu ma'lumotlar saytning aloqa bo'limida, footerda, tugmalarda va Google uchun ma'lumotlarda ishlatiladi.</p>
    <div class="row2" style="margin-top:1.25rem">${F.map(([k, l, ph, ta]) => `<div style="${ta ? 'grid-column:1/-1' : ''}"><label class="l" for="s-${k}">${l}</label>${ta ? `<textarea class="in" id="s-${k}" rows="2">${esc(s[k] || '')}</textarea>` : `<input class="in" id="s-${k}" value="${esc(s[k] || '')}" placeholder="${esc(ph || '')}">`}</div>`).join('')}</div>
    <div style="display:flex;justify-content:flex-end;margin-top:1.25rem"><button class="btn btn-primary" id="saveS">${ic('save')}Saqlash</button></div></div>`;
  $('#saveS').onclick = async () => {
    const b = {}; F.forEach(([k]) => (b[k] = $(`#s-${k}`).value));
    try { await A('/api/admin/settings', { method: 'PUT', body: b }); toast("Aloqa ma'lumotlari saqlandi"); } catch { toast('Saqlashda xatolik yuz berdi', 'err'); }
  };
}
async function fxTab(body) {
  const m = await A('/api/admin/marketing');
  body.innerHTML = `<div class="panel"><p class="muted" style="font-size:.875rem">Animatsiyalarni butun sayt uchun yoqish yoki o'chirish. Tashrif buyuruvchilar qorni o'zlari ham o'chira oladi; «harakatni kamaytirish» sozlamasi yoqilgan qurilmalarda animatsiyalar o'zi to'xtaydi.</p>
    <div style="display:grid;gap:.6rem;margin-top:1rem">${[['mk-fx-snow', 'mk_fx_snow_off', 'Interaktiv qor', "Tugmalar ustida qor va yengil qor yog'ishi (qishki mavsum uchun)."], ['mk-fx-mascot', 'mk_fx_mascot_off', 'Kolba maskot', "Kompyuterda pastki chap burchakdagi gapiradigan kolba."], ['mk-fx-intro', 'mk_fx_intro_off', 'Kirish animatsiyasi', 'Sayt birinchi ochilganda logotip animatsiyasi (1,5 soniya).']].map(([id, k, n, h]) => `<div class="sw-row"><div><p style="font-weight:600;font-size:.875rem">${n}</p><p class="hint">${h}</p></div><label class="switch"><input type="checkbox" id="${id}" aria-label="${n}" ${m[k] === '1' ? '' : 'checked'}><span></span></label></div>`).join('')}</div>
    <div style="display:flex;justify-content:flex-end;margin-top:1rem"><button class="btn btn-primary" id="fxSave">${ic('save')}Saqlash</button></div></div>`;
  $('#fxSave').onclick = async () => { await A('/api/admin/marketing', { method: 'PUT', body: { mk_fx_snow_off: $('#mk-fx-snow').checked ? '' : '1', mk_fx_mascot_off: $('#mk-fx-mascot').checked ? '' : '1', mk_fx_intro_off: $('#mk-fx-intro').checked ? '' : '1' } }); toast('Saqlandi'); };
}

// ---------------- activity log ----------------
let ACT_F = 'all';
async function pageActivity(page) {
  const items = await A('/api/admin/activity');
  const groups = { all: 'Barchasi', login: 'Kirishlar', inquiry: 'Arizalar', course: 'Kurslar', campaign: 'Kampaniyalar', content: 'Kontent', security: 'Xavfsizlik' };
  const match = (a) => ACT_F === 'all' || (ACT_F === 'login' ? a.action.startsWith('login') : ACT_F === 'content' ? /^(content|faq|testimonial|announcement|teacher|examresult|group)/.test(a.action) : a.action.startsWith(ACT_F));
  const list = items.filter(match);
  page.innerHTML = `${head('Faollik jurnali', "Kirishlar, arizalar, holat o'zgarishlari, kurs, kampaniya va kontent o'zgarishlari. Jurnal faqat adminlarga ko'rinadi.")}
    <div class="chips" role="group" style="margin-bottom:1rem">${Object.entries(groups).map(([k, l]) => `<button class="chip ${ACT_F === k ? 'on' : ''}" aria-pressed="${ACT_F === k}" data-af="${k}">${l}</button>`).join('')}</div>
    <div class="panel">${list.length ? `<ul class="activity">${list.map((a) => `<li><span class="badge act-${a.action.split('_')[0]}">${esc(actionLabel(a.action))}</span><span class="act-d">${esc(a.detail)}</span><time>${fmtDateTime(a.created_date)}</time></li>`).join('')}</ul>` : '<p class="muted" style="font-size:.85rem">Bu bo\'limda yozuv yo\'q.</p>'}</div>`;
  $$('[data-af]', page).forEach((b) => (b.onclick = () => { ACT_F = b.dataset.af; pageActivity(page); }));
}

// ---------------- boot ----------------
async function boot() {
  const me = await api('/api/admin/me', { allowError: true });
  if (!me || !me.ok) return showLogin();
  shell(); await poll(); route();
  clearInterval(pollTimer); pollTimer = setInterval(poll, 20000);
}
boot();
