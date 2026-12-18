// CEO panel: stats, site theme, users & admin log, groups/courses, applications, access codes
const THEMES = [
  { id: 'classic', name: 'Klassik', hint: "Dengiz ko'k va feruza", swatch: ['#0a192f', '#00d1ff', '#64ffda'] },
  { id: 'midnight', name: 'Tungi', hint: "Chuqur ko'k va indigo", swatch: ['#131c3d', '#6366f1', '#38bdf8'] },
  { id: 'emerald', name: 'Zumrad', hint: 'Yashil va sokin tabiat', swatch: ['#04281f', '#10b981', '#34d399'] },
  { id: 'royal', name: 'Binafsha', hint: 'Hashamatli binafsha', swatch: ['#2a1546', '#a855f7', '#f472b6'] },
  { id: 'graphite', name: 'Grafit', hint: 'Minimal va jiddiy', swatch: ['#111827', '#6b7280', '#9ca3af'] },
  { id: 'neon', name: 'Neon laboratoriya', hint: "To'q fon, neon nur va setka — zamonaviy, yoshlarga", swatch: ['#06070d', '#39ff88', '#ff2bd6'], isNew: true },
  { id: 'daftar', name: 'Kimyo daftari', hint: "Katakli daftar, qo'lyozma sarlavhalar, skotch", swatch: ['#fbf8ef', '#1d3a8a', '#e23b3b'], isNew: true },
  { id: 'brutal', name: 'Brutalizm', hint: "Qalin qora chiziqlar, qattiq soyalar, yorqin sariq", swatch: ['#ffd400', '#111111', '#ff5ca8'], isNew: true },
  { id: 'shisha', name: 'Shisha', hint: 'Harakatlanuvchi rangli fon, xira shisha kartochkalar', swatch: ['#c4b5fd', '#7c3aed', '#ec4899'], isNew: true },
  { id: 'davriy', name: 'Davriy jadval', hint: 'Mendeleyev jadvali uslubi, element katakchalari', swatch: ['#f0fdfa', '#0f766e', '#f97316'], isNew: true },
  { id: 'oltin', name: 'Oltin premium', hint: "Qora va oltin, nafis serif shrift — hashamatli", swatch: ['#0b0b0c', '#d4af37', '#f6e27a'], isNew: true },
  { id: 'quvnoq', name: 'Quvnoq', hint: "Yorqin ranglar, yumaloq shakllar, sakrovchi tugmalar", swatch: ['#ff7a00', '#7c3aed', '#22c55e'], isNew: true },
];
const STATS = [
  ['users', "Foydalanuvchilar (o'quvchilar)", 'users', 'color:#8fe9ff;background:rgba(143,233,255,.1)'],
  ['admins', 'Admin kirishlari', 'shield', 'color:#6ee7b7;background:rgba(52,211,153,.1)'],
  ['applications', 'Arizalar', 'cliplist', 'color:#f9c46b;background:rgba(249,196,107,.1)'],
  ['groups', 'Guruhlar', 'users', 'color:#c4b5fd;background:rgba(196,181,253,.1)'],
  ['courses', 'Kurslar', 'book', 'color:#8fe9ff;background:rgba(143,233,255,.1)'],
  ['teachers', 'Ustozlar', 'grad', 'color:#6ee7b7;background:rgba(52,211,153,.1)'],
  ['results', 'Natijalar', 'award', 'color:#f9c46b;background:rgba(249,196,107,.1)'],
];
const DST = { new: 'color:#8fe9ff;background:rgba(143,233,255,.12)', contacted: 'color:#f9c46b;background:rgba(249,196,107,.12)', consultation: 'color:#c4b5fd;background:rgba(196,181,253,.14)', enrolled: 'color:#6ee7b7;background:rgba(52,211,153,.15)', not_interested: 'color:#fca5a5;background:rgba(239,68,68,.15)', cancelled: 'color:#94a3b8;background:rgba(148,163,184,.15)' };
let D = null; let userQ = '';

function login(err = '', busy = false) {
  document.documentElement.dataset.theme = 'classic';
  $('#root').innerHTML = `<div class="ceo-login"><form id="cf">
    <span class="ic-box" style="background:rgba(255,255,255,.1);color:#64ffda">${ic('crown', 'icon-lg')}</span>
    <h1 style="margin-top:1.25rem;font-size:1.25rem;font-weight:800">CEO panel</h1>
    <p style="margin-top:.25rem;font-size:.875rem;color:#94a3b8">Bu bo'lim faqat akademiya rahbari uchun. Davom etish uchun parolni kiriting.</p>
    <label for="ceo-password" class="mono" style="display:block;margin-top:1.5rem;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#94a3b8">Parol</label>
    <input class="in" id="ceo-password" type="password" autocomplete="off" placeholder="••••••••" autofocus style="margin-top:.5rem;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.15);color:#fff">
    ${err ? `<p style="margin-top:.75rem;color:#f87171;font-size:.8rem;display:flex;gap:.35rem;align-items:center">${ic('alert')}${esc(err)}</p>` : ''}
    <button class="btn btn-mint btn-block" style="margin-top:1.25rem;height:3rem;border-radius:.85rem" type="submit" ${busy ? 'disabled' : ''}>${busy ? ic('loader', 'spin') : ic('key')}Kirish</button>
    <a href="/" style="display:block;text-align:center;margin-top:1rem;font-size:.75rem;color:#64748b">Saytga qaytish</a></form></div>`;
  $('#cf').onsubmit = async (e) => {
    e.preventDefault(); const code = $('#ceo-password').value.trim(); if (!code) return;
    login('', true);
    try {
      const r = await api('/api/ceo/login', { method: 'POST', body: { code }, allowError: true });
      if (r && r.ok) return load();
      login(r && r.reason === 'too_many' ? "Juda ko'p urinish. 15 daqiqadan so'ng urinib ko'ring." : r && r.reason === 'not_configured' ? "Parol hali sozlanmagan. Serverdagi CEO_PASSWORD sozlamasini kiriting." : "Parol noto'g'ri. Qaytadan urinib ko'ring.");
    } catch { login("Server bilan bog'lanishda xatolik yuz berdi."); }
  };
}
const sec = (title, hint, action, body) => `<section class="dsec"><div class="dsec-head"><div><h2>${title}</h2>${hint ? `<p class="hint" style="margin-top:.25rem">${hint}</p>` : ''}</div>${action || ''}</div>${body}</section>`;

async function load() {
  try { D = await api('/api/ceo/overview', { allowError: true }); } catch { D = null; }
  if (!D || !D.ok) return login();
  draw();
}
function draw() {
  const theme = THEMES.find((x) => x.id === D.theme) || THEMES[0];
  $('#root').innerHTML = `<div class="ceo">
    <header class="top"><div class="in-row"><div style="display:flex;gap:.75rem;align-items:center"><span class="crown">${ic('crown', 'icon-lg')}</span><div><p class="h" style="font-weight:800;color:#fff;font-size:.9rem">CEO panel</p><p style="font-size:11px;color:#94a3b8">Best Academy boshqaruv markazi</p></div></div>
      <div style="display:flex;gap:.5rem"><a class="dbtn" href="/" target="_blank">${ic('arrow')}<span class="desk-only">Sayt</span></a><button class="dbtn" id="rf">${ic('refresh')}<span class="desk-only">Yangilash</span></button><button class="dbtn" id="out">${ic('logout')}<span class="desk-only">Chiqish</span></button></div></div></header>
    <main>
      <div class="dstats">${STATS.map(([k, l, i, st]) => `<div class="dstat"><span class="ic" style="${st}">${ic(i)}</span><p class="v">${D.stats[k] ?? 0}</p><p class="l">${l}</p></div>`).join('')}</div>

      ${sec('Sayt dizayni', `${THEMES.length} ta dizayn. «Ko'rish» — yangi oynada faqat sizga ko'rsatadi; «Qo'llash» — butun sayt shu zahoti o'zgaradi.`, `<span class="dpill" style="background:rgba(255,255,255,.1);color:#cbd5e1">${ic('palette')}${theme.name}</span>`,
        `<div class="themes">${THEMES.map((x) => `<div class="theme-btn ${x.id === D.theme ? 'on' : ''}"><div class="sw">${x.swatch.map((c) => `<span style="background:${c}"></span>`).join('')}${x.isNew ? '<span class="dpill" style="margin-left:.4rem;background:rgba(100,255,218,.15);color:#64ffda">yangi</span>' : ''}${x.id === D.theme ? `<span class="ok">${ic('check')}</span>` : ''}</div><p style="font-weight:700;font-size:.9rem;margin-top:.75rem">${x.name}</p><p style="font-size:11px;color:#94a3b8;min-height:2.2em">${x.hint}</p>
          <div style="display:flex;gap:.4rem;margin-top:.75rem"><a class="dbtn" href="/?theme=${x.id}" target="_blank" rel="noopener">${ic('search')}Ko'rish</a>${x.id === D.theme ? '<span class="dbtn" style="border-color:#64ffda;color:#64ffda">Saytda faol</span>' : `<button class="dbtn" data-theme-id="${x.id}" style="background:#64ffda;color:#04121f;border-color:#64ffda;font-weight:700">${ic('check')}Qo'llash</button>`}</div></div>`).join('')}</div>`)}

      ${sec("O'quvchilar (foydalanuvchilar)", `Jami ${D.users.length} ta o'quvchi — arizalardagi telefon raqam bo'yicha.`, `<button class="dbtn" id="csvU">${ic('download')}CSV yuklash</button>`,
        `<div class="search" style="max-width:20rem">${ic('search')}<input class="in sm" id="uq" placeholder="Ism yoki telefon" value="${esc(userQ)}"></div><div class="table-wrap" style="margin-top:1rem"><table class="t"><thead><tr><th>Ism</th><th>Telefon</th><th>Rol</th><th>Arizalar</th><th>Qo'shilgan</th></tr></thead><tbody id="ub"></tbody></table></div>`)}

      <div class="two">
        ${sec('Guruhlar va dars vaqtlari', `${D.groups.length} ta guruh. Har bir guruhning kursi, ustozi va jadvali.`, '', `<div style="display:grid;gap:.75rem">${D.groups.map((g) => { const tot = Number(g.seats_total) || 0; const tk = Number(g.seats_taken) || 0; const p = tot ? Math.min(100, Math.round((tk / tot) * 100)) : 0;
          return `<div class="dgroup"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;align-items:center"><p class="h" style="font-weight:700;color:#fff;font-size:.9rem">${esc(g.name)}</p><span class="dpill" style="color:#8fe9ff;background:rgba(143,233,255,.12)">${esc(g.course_name || "Kurs yo'q")}</span></div>
          <div style="display:flex;flex-wrap:wrap;gap:1rem;margin-top:.5rem;font-size:.75rem;color:#94a3b8"><span style="display:flex;gap:.35rem;align-items:center">${ic('clock')}${esc(g.schedule || 'Jadval kiritilmagan')}</span><span style="display:flex;gap:.35rem;align-items:center">${ic('user')}${esc(g.teacher_name || 'Ustoz belgilanmagan')}</span></div>
          <div style="display:flex;gap:.75rem;align-items:center;margin-top:.75rem"><div class="dbar"><div style="width:${p}%"></div></div><span style="font-size:11px;color:#94a3b8">${tk}/${tot || '—'} joy</span></div></div>`; }).join('') || '<p class="hint">Guruhlar hali qo\'shilmagan.</p>'}</div>`)}
        ${sec('Kurslar', `${D.courses.length} ta kurs. Daraja, davomiylik va narx.`, '', `<div style="display:grid;gap:.6rem">${D.courses.map((c) => `<div class="dgroup" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;align-items:center"><div><p style="font-weight:600;color:#fff;font-size:.9rem">${esc(c.title)}</p><p style="font-size:11px;color:#94a3b8;display:flex;flex-wrap:wrap;gap:.75rem;margin-top:.15rem"><span>${esc(labelOf(LEVELS, c.level) || '—')}</span><span>${esc(c.duration || '—')}</span><span>${esc(c.teacher_name || '—')}</span></p></div><span class="mono" style="font-size:.75rem;font-weight:600;color:#64ffda">${c.price_monthly ? money(c.price_monthly) : '—'}</span></div>`).join('') || '<p class="hint">Kurslar hali qo\'shilmagan.</p>'}</div>`)}
      </div>

      ${sec('Arizalar', `Oxirgi ${D.applications.length} ta ariza: o'quvchi, guruh, kurs va holati.`, '', `<div class="table-wrap"><table class="t"><thead><tr><th>O'quvchi</th><th>Telefon</th><th>Kurs / guruh</th><th>Holat</th><th>Sana</th></tr></thead><tbody>${D.applications.map((a) => `<tr><td style="color:#fff;font-weight:500">${esc(a.full_name)}</td><td><a href="tel:${esc(String(a.phone).replace(/\s/g, ''))}" style="display:inline-flex;gap:.35rem;align-items:center">${ic('phone')}${esc(a.phone)}</a></td><td style="color:#94a3b8">${esc(a.course_name || '—')}${a.group_name ? ' · ' + esc(a.group_name) : ''}</td><td><span class="dpill" style="${DST[a.status] || ''}">${STATUS[a.status] || a.status}</span></td><td style="color:#94a3b8">${fmtDate(a.created_date)}</td></tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:1.5rem">Arizalar hali yo\'q.</td></tr>'}</tbody></table></div>`)}

      <div class="two">
        ${sec('Admin panelga kirishlar', "Admin kodi bilan kim va qachon kirgani (oxirgi 100 ta).", '', `<div class="table-wrap" style="max-height:22rem;overflow:auto"><table class="t"><thead><tr><th>Sana</th><th>IP</th><th>Qurilma</th></tr></thead><tbody>${D.adminLog.map((l) => `<tr><td style="white-space:nowrap">${fmtDateTime(l.created_date)}</td><td class="mono" style="font-size:.75rem">${esc(l.ip)}</td><td style="font-size:.75rem;color:#94a3b8;max-width:16rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(l.ua)}">${esc(l.ua)}</td></tr>`).join('') || '<tr><td colspan="3" style="text-align:center;color:#64748b;padding:1.5rem">Hali kirish bo\'lmagan.</td></tr>'}</tbody></table></div>`)}
        ${sec('Kirish kodlari', "Admin panel kodi va CEO parolini almashtirish. O'zgartirilgach, eski kod bilan kirgan hamma chiqarib yuboriladi.", '', `<form id="codes" class="form">
          <div><label class="l" style="color:#cbd5e1" for="nac">Yangi admin kodi <span style="color:#64748b;font-weight:400">(kamida 6 belgi)</span></label><input class="in" id="nac" type="password" autocomplete="new-password" placeholder="O'zgartirmaslik uchun bo'sh qoldiring"></div>
          <div><label class="l" style="color:#cbd5e1" for="ncp">Yangi CEO paroli <span style="color:#64748b;font-weight:400">(kamida 8 belgi)</span></label><input class="in" id="ncp" type="password" autocomplete="new-password" placeholder="O'zgartirmaslik uchun bo'sh qoldiring"></div>
          <button class="btn btn-mint" type="submit" style="border-radius:.85rem">${ic('key')}Saqlash</button></form>`)}
      </div>
    </main></div>`;
  drawUsers();
  document.documentElement.dataset.theme = 'classic';
  $('#uq').oninput = (e) => { userQ = e.target.value; drawUsers(); };
  $('#rf').onclick = async () => { $('#rf').innerHTML = ic('refresh', 'spin'); await load(); };
  $('#out').onclick = async () => { await api('/api/ceo/logout', { method: 'POST', allowError: true }); login(); };
  $('#csvU').onclick = () => downloadCsv('foydalanuvchilar.csv', [['Ism', 'Telefon', 'Rol', 'Arizalar soni', "Qo'shilgan sana"], ...filteredUsers().map((u) => [u.full_name, u.phone, u.role, u.applications, fmtDate(u.created_date)])]);
  $$('[data-theme-id]').forEach((b) => (b.onclick = async () => {
    const id = b.dataset.themeId; if (id === D.theme) return;
    $$('[data-theme-id]').forEach((x) => (x.disabled = true));
    try { const r = await api('/api/ceo/theme', { method: 'POST', body: { theme: id }, allowError: true }); if (r && r.ok) { D.theme = id; toast("Sayt dizayni o'zgartirildi"); draw(); } else { toast('Parol tasdiqlanmadi', 'err'); login(); } }
    catch { toast('Saqlashda xatolik yuz berdi', 'err'); draw(); }
  }));
  $('#codes').onsubmit = async (e) => {
    e.preventDefault(); const a = $('#nac').value.trim(); const c = $('#ncp').value.trim();
    if (!a && !c) return toast('Hech narsa kiritilmadi');
    if (a && a.length < 6) return toast("Admin kodi kamida 6 belgi bo'lsin", 'err');
    if (c && c.length < 8) return toast("CEO paroli kamida 8 belgi bo'lsin", 'err');
    const r = await api('/api/ceo/codes', { method: 'POST', body: { admin_code: a, ceo_password: c }, allowError: true });
    if (r && r.ok) { toast('Kirish kodlari yangilandi'); $('#nac').value = ''; $('#ncp').value = ''; } else toast("Saqlab bo'lmadi", 'err');
  };
}
function filteredUsers() { const q = userQ.trim().toLowerCase(); return D.users.filter((u) => !q || [u.full_name, u.phone].some((x) => String(x || '').toLowerCase().includes(q))); }
function drawUsers() {
  const list = filteredUsers();
  $('#ub').innerHTML = list.map((u) => `<tr><td style="color:#fff;font-weight:500">${esc(u.full_name)}</td><td class="mono" style="font-size:.8rem">${esc(u.phone)}</td><td><span class="dpill" style="background:rgba(255,255,255,.1);color:#cbd5e1">${ic('user')}${esc(u.role)}</span></td><td>${u.applications}</td><td style="color:#94a3b8">${fmtDate(u.created_date)}</td></tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:1.5rem">Hech narsa topilmadi.</td></tr>';
}
load();
