// Best Academy — server (no external dependencies, Node.js 18+)
// Run:  node server.js   then open http://localhost:3000
// Data: Supabase if SUPABASE_URL + SUPABASE_SERVICE_KEY are set (see .env.example), otherwise data/db.json
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./store');

const { db } = store;
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const UPLOADS = path.join(PUBLIC, 'uploads');
const PORT = Number(process.env.PORT) || 3000;
const cfg = () => store.getConfig();

const newId = () => crypto.randomBytes(8).toString('hex');
const now = () => new Date().toISOString();
const byOrder = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0);
const byNewest = (a, b) => String(b.created_date).localeCompare(String(a.created_date));
const settings = () => db.SiteSettings[0] || {};
const digits = (s) => { let t = String(s || '').replace(/\D/g, ''); if (t.startsWith('998')) t = t.slice(3); return t; };
function withPercent(r) {
  const max = Number(r.max_score) || 100;
  const percent = r.score == null || r.score === '' ? null : Math.round((Number(r.score) / max) * 1000) / 10;
  return { ...r, percent };
}
const rankedResults = () => db.ExamResult.map(withPercent).sort((a, b) => (b.percent ?? -1) - (a.percent ?? -1));

// ---------- auth tokens (code-based, no email/password accounts) ----------
const codeKey = (role) => (role === 'ceo' ? 'ceo_password' : 'admin_code');
const fingerprint = (role) => crypto.createHash('sha256').update(String(cfg()[codeKey(role)] || '')).digest('hex').slice(0, 8);
function sign(role, hours) {
  const body = `${role}.${Date.now() + hours * 3600e3}.${fingerprint(role)}`;
  return `${body}.${crypto.createHmac('sha256', cfg().secret).update(body).digest('hex')}`;
}
function verify(token, role) {
  if (!token || !cfg().secret) return false;
  const parts = token.split('.');
  if (parts.length !== 4) return false;
  const [r, exp, fp, mac] = parts;
  const good = crypto.createHmac('sha256', cfg().secret).update(`${r}.${exp}.${fp}`).digest('hex');
  if (mac.length !== good.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(good))) return false;
  return r === role && Number(exp) > Date.now() && fp === fingerprint(role); // changing a code logs everyone out
}
const attempts = new Map(); // brute-force protection: 10 wrong tries per 15 minutes per IP
function tooMany(ip) {
  const a = attempts.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - a.t > 15 * 60e3) { a.n = 0; a.t = Date.now(); attempts.set(ip, a); }
  return a.n >= 10;
}
const failed = (ip) => { const a = attempts.get(ip) || { n: 0, t: Date.now() }; a.n++; attempts.set(ip, a); };
const clientIp = (req) => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();

// ---------- http helpers ----------
const MIME = { '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const SECURITY = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' };
function send(res, code, data, headers = {}) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY, ...headers });
  res.end(JSON.stringify(data));
}
function cookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((c) => { const i = c.indexOf('='); if (i > 0) out[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim()); });
  return out;
}
const secureFlag = (req) => (req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '');
const setCookie = (req, name, value, maxAge) => `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secureFlag(req)}`;
function readBody(req, limit = 20 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('too_large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch { reject(new Error('bad_json')); } });
    req.on('error', reject);
  });
}
function serveFile(res, file) {
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { ...SECURITY, 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': file.startsWith(UPLOADS) ? 'public, max-age=86400' : 'no-cache' });
    res.end(buf);
  });
}

// ---------- entity field whitelists ----------
const FIELDS = {
  Course: ['title', 'level', 'short_description', 'description', 'teacher_name', 'duration', 'schedule', 'price_monthly', 'seats_available', 'enrollment_status', 'order'],
  Group: ['name', 'course_id', 'teacher_id', 'schedule', 'seats_total', 'seats_taken', 'status', 'order', 'note'],
  Teacher: ['full_name', 'title', 'specialization', 'experience', 'bio', 'courses', 'photo_url', 'telegram_url', 'instagram_url', 'order'],
  ExamResult: ['student_name', 'image_url', 'exam_type', 'exam_date', 'score', 'max_score', 'grade', 'course_name', 'note'],
  Faq: ['question', 'answer', 'order'],
  Testimonial: ['student_name', 'course_name', 'text', 'photo_url', 'is_sample', 'order'],
  Announcement: ['title', 'body', 'published'],
  Application: ['full_name', 'phone', 'course_id', 'group_id', 'level', 'age', 'school', 'comment', 'admin_note', 'payment_status', 'status'],
};
const NUMERIC = ['price_monthly', 'seats_available', 'order', 'seats_total', 'seats_taken', 'score', 'max_score', 'age'];
const BOOL = ['is_sample', 'published'];
function clean(entity, input) {
  const out = {};
  for (const f of FIELDS[entity]) {
    if (!(f in input)) continue;
    let v = input[f];
    if (NUMERIC.includes(f)) { v = v === '' || v == null ? null : Number(v); if (Number.isNaN(v)) v = null; }
    else if (BOOL.includes(f)) v = !!v;
    else v = v == null ? '' : String(v).slice(0, 5000);
    out[f] = v;
  }
  return out;
}
function enrich(entity, rec) {
  if (entity === 'Group') {
    const c = db.Course.find((x) => x.id === rec.course_id); const t = db.Teacher.find((x) => x.id === rec.teacher_id);
    rec.course_name = c ? c.title : rec.course_name || ''; rec.teacher_name = t ? t.full_name : rec.teacher_name || '';
  }
  if (entity === 'Application') {
    const c = db.Course.find((x) => x.id === rec.course_id); const g = db.Group.find((x) => x.id === rec.group_id);
    if (c) rec.course_name = c.title; if (g) rec.group_name = g.name;
  }
  if (entity === 'ExamResult' && !rec.max_score) rec.max_score = 100;
  return rec;
}
async function changeSeats(groupId, delta) {
  const g = db.Group.find((x) => x.id === groupId);
  if (!g) return;
  g.seats_taken = Math.max((Number(g.seats_taken) || 0) + delta, 0); g.updated_date = now();
  await store.upsert('Group', g);
}
async function cascadeNames() {
  for (const g of db.Group) {
    const before = `${g.course_name}|${g.teacher_name}`; enrich('Group', g);
    if (`${g.course_name}|${g.teacher_name}` !== before) await store.upsert('Group', g);
  }
}

// ---------- public API ----------
// Marketing settings (admin → Kontent → Reklama). Stored in app_config, so no database change is needed.
const MK_KEYS = ['mk_promo_on', 'mk_promo_text', 'mk_promo_cta', 'mk_promo_link', 'mk_promo_deadline', 'mk_fb_pixel', 'mk_ga_id', 'mk_fx_snow_off', 'mk_fx_mascot_off', 'mk_fx_intro_off'];
function marketing() {
  const c = cfg();
  const promo = c.mk_promo_on === '1' && c.mk_promo_text ? { text: c.mk_promo_text, cta: c.mk_promo_cta || '', link: /^(\/|https?:\/\/)/i.test(c.mk_promo_link || '') ? c.mk_promo_link : '/royxatdan-otish', deadline: c.mk_promo_deadline || '' } : null;
  const week = Date.now() - 7 * 864e5;
  return {
    promo,
    fbPixel: /^\d{6,20}$/.test(c.mk_fb_pixel || '') ? c.mk_fb_pixel : '',
    gaId: /^(G|UA|AW)-[A-Z0-9-]{4,20}$/i.test(c.mk_ga_id || '') ? c.mk_ga_id : '',
    weekSignups: db.Application.filter((a) => new Date(a.created_date).getTime() >= week).length,
    fx: { snow: c.mk_fx_snow_off !== '1', mascot: c.mk_fx_mascot_off !== '1', intro: c.mk_fx_intro_off !== '1' },
  };
}
function publicData() {
  return {
    marketing: marketing(),
    settings: settings(),
    courses: [...db.Course].sort(byOrder),
    groups: [...db.Group].sort(byOrder),
    teachers: [...db.Teacher].sort(byOrder),
    faqs: [...db.Faq].sort(byOrder),
    testimonials: [...db.Testimonial].sort(byOrder),
    topResults: rankedResults().slice(0, 3),
    stats: resultStats(),
  };
}
function resultStats() {
  const p = db.ExamResult.map(withPercent).map((r) => r.percent).filter((x) => x != null);
  return { results: db.ExamResult.length, best: p.length ? Math.max(...p) : null, average: p.length ? Math.round((p.reduce((a, b) => a + b, 0) / p.length) * 10) / 10 : null };
}

// Optional: Telegram message to the admin for every new application.
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID (see README). Without them nothing is sent.
async function notifyTelegram(rec) {
  const token = String(process.env.TELEGRAM_BOT_TOKEN || '').trim(); const chat = String(process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!token || !chat) return;
  const lines = [`🆕 Yangi ariza: ${rec.application_id}`, `👤 ${rec.full_name}`, `📞 ${rec.phone}`, `📚 ${rec.course_name}`, `👥 ${rec.group_name}`];
  if (rec.source) lines.push(`📣 Manba: ${rec.source}`);
  if (rec.age) lines.push(`🎂 Yosh: ${rec.age}`);
  if (rec.school) lines.push(`🏫 ${rec.school}`);
  if (rec.comment) lines.push(`💬 ${rec.comment}`);
  try {
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 4000);
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: lines.join('\n'), disable_web_page_preview: true }) });
    clearTimeout(tm);
  } catch (e) { console.error('Telegram xabari yuborilmadi:', e.message); }
}
const applyHits = new Map(); // anti-spam: max 5 applications per IP per hour
function applyLimited(ip) {
  const now2 = Date.now(); const list = (applyHits.get(ip) || []).filter((t) => now2 - t < 3600e3);
  applyHits.set(ip, list);
  return list.length >= 5;
}
async function submitApplication(b, ip) {
  if (b.website) return { ok: false, reason: 'invalid', fields: {} }; // hidden field: only bots fill it
  if (applyLimited(ip)) return { ok: false, reason: 'too_many' };
  const fields = {};
  const full_name = String(b.full_name || '').trim().slice(0, 200);
  const phone = digits(b.phone);
  if (full_name.length < 3) fields.full_name = "Ism va familiyani to'liq kiriting.";
  if (phone.length !== 9) fields.phone = "Telefon raqam +998 XX XXX XX XX ko'rinishida bo'lishi kerak.";
  if (!b.course_id) fields.course_id = 'Kursni tanlang.';
  if (!b.group_id) fields.group_id = 'Guruhni tanlang.';
  if (!b.level) fields.level = 'Bilim darajasini tanlang.';
  if (b.age && (Number(b.age) < 6 || Number(b.age) > 99)) fields.age = "Yoshni to'g'ri kiriting.";
  if (!b.consent) fields.consent = "Ma'lumotlarni qayta ishlashga rozilik bering.";
  if (Object.keys(fields).length) return { ok: false, reason: 'invalid', fields };
  const course = db.Course.find((c) => c.id === b.course_id);
  if (!course) return { ok: false, reason: 'course_missing' };
  const group = db.Group.find((g) => g.id === b.group_id && g.course_id === course.id);
  if (!group) return { ok: false, reason: 'group_missing' };
  const dup = db.Application.find((a) => digits(a.phone) === phone && a.course_id === course.id && a.status !== 'rejected');
  if (dup) return { ok: false, reason: 'duplicate', applicationId: dup.application_id };
  const n = await store.nextApplicationNumber();
  const rec = {
    id: newId(), application_id: `BA-${n}`, full_name, phone: `+998 ${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5, 7)} ${phone.slice(7, 9)}`,
    course_id: course.id, course_name: course.title, group_id: group.id, group_name: group.name, level: String(b.level).slice(0, 40),
    age: b.age ? Number(b.age) : null, school: String(b.school || '').slice(0, 300), comment: String(b.comment || '').slice(0, 2000),
    status: 'new', payment_status: 'unpaid', admin_note: '', consent: true, created_date: now(),
    source: [String(b.source || '').trim(), b.utm ? `utm: ${String(b.utm).trim()}` : ''].filter(Boolean).join(' · ').slice(0, 160),
  };
  await store.upsert('Application', rec);
  db.Application.push(rec);
  applyHits.get(ip).push(Date.now());
  await notifyTelegram(rec);
  return { ok: true, applicationId: rec.application_id };
}

// ---------- admin API ----------
function adminStats() {
  const A = db.Application;
  const approved = A.filter((a) => a.status === 'approved').length;
  return {
    total: A.length, new: A.filter((a) => a.status === 'new').length, approved, rejected: A.filter((a) => a.status === 'rejected').length,
    students: approved, courses: db.Course.length, groups: db.Group.filter((g) => g.status === 'open').length,
  };
}
function listApplications(q) {
  let list = [...db.Application];
  if (q.status && q.status !== 'all') list = list.filter((a) => a.status === q.status);
  if (q.course_id && q.course_id !== 'all') list = list.filter((a) => a.course_id === q.course_id);
  if (q.range && q.range !== 'all') { const since = Date.now() - Number(q.range) * 864e5; list = list.filter((a) => new Date(a.created_date).getTime() >= since); }
  if (q.q) {
    const s = q.q.toLowerCase(); const d = q.q.replace(/\D/g, '');
    list = list.filter((a) => String(a.full_name).toLowerCase().includes(s) || String(a.application_id).toLowerCase().includes(s) || (d && String(a.phone).replace(/\D/g, '').includes(d)));
  }
  list.sort(q.sort === 'created_date' ? (a, b) => -byNewest(a, b) : byNewest);
  return list.slice(0, Number(q.limit) || 100);
}
async function saveSettings(patch) {
  const cur = db.SiteSettings[0] || { id: 'settings', theme: 'classic', created_date: now() };
  const next = { ...cur, ...patch, updated_date: now() };
  await store.upsert('SiteSettings', next);
  if (db.SiteSettings[0]) db.SiteSettings[0] = next; else db.SiteSettings.push(next);
  return next;
}

// ---------- router ----------
async function api(req, res, url) {
  const p = url.pathname; const m = req.method; const ck = cookies(req);
  const ip = clientIp(req);
  const isAdmin = verify(ck.ba_admin, 'admin');
  const isCeo = verify(ck.ba_ceo, 'ceo');

  // --- public ---
  if (p === '/api/public' && m === 'GET') return send(res, 200, publicData());
  if (p === '/api/results' && m === 'GET') return send(res, 200, rankedResults());
  if (p === '/api/apply' && m === 'POST') return send(res, 200, await submitApplication(await readBody(req, 100000), ip));
  if (p === '/api/status' && m === 'POST') {
    const b = await readBody(req, 10000);
    const id = String(b.application_id || '').trim().toUpperCase(); const ph = digits(b.phone);
    const list = db.Application.filter((a) => digits(a.phone) === ph && (!id || a.application_id === id)).sort(byNewest);
    if (ph.length !== 9 || !list.length) return send(res, 200, { ok: false });
    const pick = (a) => ({ application_id: a.application_id, full_name: a.full_name, course_name: a.course_name, group_name: a.group_name, level: a.level, status: a.status, payment_status: a.payment_status, admin_note: a.admin_note, created_date: a.created_date });
    const announcements = db.Announcement.filter((x) => x.published).sort(byNewest).slice(0, 10);
    return send(res, 200, { ok: true, applications: list.map(pick), announcements });
  }

  // --- admin auth ---
  if (p === '/api/admin/login' && m === 'POST') {
    if (tooMany(ip)) return send(res, 429, { ok: false, reason: 'too_many' });
    if (!cfg().admin_code) return send(res, 200, { ok: false, reason: 'not_configured' });
    const b = await readBody(req, 10000);
    if (!store.checkCode(String(b.code || '').trim(), cfg().admin_code)) { failed(ip); return send(res, 200, { ok: false }); }
    const log = { id: newId(), role: 'admin', ip, ua: String(req.headers['user-agent'] || '').slice(0, 200), created_date: now() };
    await store.upsert('AdminLog', log).catch(() => {}); db.AdminLog.push(log);
    return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_admin', sign('admin', 24 * 7), 7 * 86400) });
  }
  if (p === '/api/admin/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_admin', '', 0) });
  if (p === '/api/admin/me') return send(res, 200, { ok: isAdmin });

  if (p.startsWith('/api/admin/')) {
    if (!isAdmin) return send(res, 401, { ok: false, reason: 'unauthorized' });
    const rest = p.slice('/api/admin/'.length).split('/');
    if (rest[0] === 'stats') return send(res, 200, adminStats());
    if (rest[0] === 'new-count') return send(res, 200, { count: db.Application.filter((a) => a.status === 'new').length, total: db.Application.length });
    if (rest[0] === 'applications' && m === 'GET') return send(res, 200, listApplications(Object.fromEntries(url.searchParams)));
    if (rest[0] === 'recent') return send(res, 200, [...db.Application].sort(byNewest).slice(0, 200));
    if (rest[0] === 'marketing') {
      if (m === 'GET') return send(res, 200, Object.fromEntries(MK_KEYS.map((k) => [k, cfg()[k] || ''])));
      if (m === 'PUT') {
        const b = await readBody(req, 20000);
        for (const k of MK_KEYS) if (k in b) await store.setConfig(k, String(b[k] ?? '').trim().slice(0, 300));
        return send(res, 200, { ok: true });
      }
    }
    if (rest[0] === 'sources') {
      const counts = {};
      for (const a of db.Application) {
        const key = (String(a.source || '').split(' · ')[0] || '').trim() || "Ko'rsatilmagan";
        counts[key] = (counts[key] || 0) + 1;
      }
      return send(res, 200, Object.entries(counts).sort((x, y) => y[1] - x[1]).map(([name, count]) => ({ name, count })));
    }
    if (rest[0] === 'settings') {
      if (m === 'GET') return send(res, 200, settings());
      if (m === 'PUT') {
        const b = await readBody(req, 100000); const patch = {};
        ['academy_name', 'tagline', 'phone', 'address', 'telegram_url', 'instagram_url', 'instagram_teacher_url', 'footer_note'].forEach((k) => { if (k in b) patch[k] = String(b[k] ?? '').slice(0, 2000); });
        return send(res, 200, { ok: true, settings: await saveSettings(patch) });
      }
    }
    if (rest[0] === 'upload' && m === 'POST') {
      const b = await readBody(req);
      const mt = /^data:(image\/(png|jpe?g|webp|gif));base64,(.+)$/.exec(String(b.dataUrl || ''));
      if (!mt) return send(res, 400, { ok: false, reason: 'bad_image' });
      const ext = mt[2] === 'jpeg' ? 'jpg' : mt[2];
      const url2 = await store.saveImage(Buffer.from(mt[3], 'base64'), ext, mt[1]);
      return send(res, 200, { ok: true, url: url2 });
    }
    const entity = rest[0]; const id = rest[1];
    if (FIELDS[entity]) {
      const list = db[entity];
      if (m === 'GET' && !id) {
        const sorted = ['Announcement', 'ExamResult', 'Application'].includes(entity) ? [...list].sort(byNewest) : [...list].sort(byOrder);
        return send(res, 200, entity === 'ExamResult' ? sorted.map(withPercent) : sorted);
      }
      if (m === 'POST' && !id) {
        if (entity === 'Application') return send(res, 405, { ok: false });
        const rec = enrich(entity, { id: newId(), ...clean(entity, await readBody(req)), created_date: now() });
        await store.upsert(entity, rec); list.push(rec);
        return send(res, 200, rec);
      }
      const idx = list.findIndex((x) => x.id === id);
      if (idx < 0) return send(res, 404, { ok: false, reason: 'not_found' });
      if (m === 'PUT') {
        const before = list[idx]; const patch = clean(entity, await readBody(req));
        const next = enrich(entity, { ...before, ...patch, updated_date: now() });
        await store.upsert(entity, next);
        list[list.indexOf(before) >= 0 ? list.indexOf(before) : idx] = next;
        if (entity === 'Application') {
          const wasApproved = before.status === 'approved'; const isApproved = next.status === 'approved';
          if (wasApproved && (!isApproved || before.group_id !== next.group_id)) await changeSeats(before.group_id, -1);
          if (isApproved && (!wasApproved || before.group_id !== next.group_id)) await changeSeats(next.group_id, +1);
        }
        if (entity === 'Course' || entity === 'Teacher') await cascadeNames();
        return send(res, 200, next);
      }
      if (m === 'DELETE') {
        const gone = list[idx];
        await store.remove(entity, id);
        const i2 = list.indexOf(gone); if (i2 >= 0) list.splice(i2, 1);
        if (entity === 'Application' && gone.status === 'approved') await changeSeats(gone.group_id, -1);
        return send(res, 200, { ok: true });
      }
    }
    return send(res, 404, { ok: false });
  }

  // --- CEO ---
  if (p === '/api/ceo/login' && m === 'POST') {
    if (tooMany(ip)) return send(res, 429, { ok: false, reason: 'too_many' });
    if (!cfg().ceo_password) return send(res, 200, { ok: false, reason: 'not_configured' });
    const b = await readBody(req, 10000);
    if (!store.checkCode(String(b.code || '').trim(), cfg().ceo_password)) { failed(ip); return send(res, 200, { ok: false }); }
    return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_ceo', sign('ceo', 12), 12 * 3600) });
  }
  if (p === '/api/ceo/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_ceo', '', 0) });
  if (p.startsWith('/api/ceo/')) {
    if (!isCeo) return send(res, 401, { ok: false, reason: 'unauthorized' });
    if (p === '/api/ceo/overview') {
      const students = new Map();
      [...db.Application].sort((a, b) => -byNewest(a, b)).forEach((a) => {
        const k = digits(a.phone);
        if (!students.has(k)) students.set(k, { id: a.id, full_name: a.full_name, phone: a.phone, role: "o'quvchi", applications: 0, created_date: a.created_date });
        students.get(k).applications++;
      });
      const users = [...students.values()].sort(byNewest);
      return send(res, 200, {
        ok: true, theme: settings().theme || 'classic',
        stats: { users: users.length, admins: db.AdminLog.length, applications: db.Application.length, groups: db.Group.length, courses: db.Course.length, teachers: db.Teacher.length, results: db.ExamResult.length },
        users, adminLog: [...db.AdminLog].sort(byNewest).slice(0, 100),
        groups: [...db.Group].sort(byOrder), courses: [...db.Course].sort(byOrder),
        applications: [...db.Application].sort(byNewest).slice(0, 50),
      });
    }
    if (p === '/api/ceo/theme' && m === 'POST') {
      const b = await readBody(req, 10000);
      if (!['classic', 'midnight', 'emerald', 'royal', 'graphite', 'neon', 'daftar', 'brutal', 'shisha', 'davriy', 'oltin', 'quvnoq'].includes(b.theme)) return send(res, 400, { ok: false });
      await saveSettings({ theme: b.theme });
      return send(res, 200, { ok: true });
    }
    if (p === '/api/ceo/codes' && m === 'POST') {
      const b = await readBody(req, 10000);
      const a = String(b.admin_code || '').trim(); const c = String(b.ceo_password || '').trim();
      if ((a && a.length < 4) || (c && c.length < 6)) return send(res, 400, { ok: false, reason: 'short' });
      if (a) await store.setConfig('admin_code', store.hashCode(a));
      if (c) await store.setConfig('ceo_password', store.hashCode(c));
      const headers = c ? { 'Set-Cookie': setCookie(req, 'ba_ceo', sign('ceo', 12), 12 * 3600) } : {};
      return send(res, 200, { ok: true }, headers);
    }
    return send(res, 404, { ok: false });
  }
  return send(res, 404, { ok: false });
}

const SITE_ROUTES = ['/', '/kurslar', '/natijalar', '/royxatdan-otish', '/kabinet'];
let ready = null;
async function handler(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const p = decodeURIComponent(url.pathname);
    if (p.startsWith('/api/')) {
      if (!ready) ready = store.init().catch((e) => { ready = null; throw e; });
      await ready;
      await store.refreshIfStale();
      return await api(req, res, url);
    }
    if (SITE_ROUTES.includes(p.replace(/\/$/, '') || '/')) return serveFile(res, path.join(PUBLIC, 'index.html'));
    if (p === '/admin' || p.startsWith('/admin/')) return serveFile(res, path.join(PUBLIC, 'admin.html'));
    if (p === '/ceo' || p === '/ceo/') return serveFile(res, path.join(PUBLIC, 'ceo.html'));
    const file = path.normalize(path.join(PUBLIC, p));
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return serveFile(res, file);
    res.writeHead(404, { ...SECURITY, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(PUBLIC, '404.html')));
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, e.message === 'too_large' ? 413 : 500, { ok: false, reason: e.message.startsWith('Supabase') || e.message.startsWith('Storage') ? 'storage_error' : e.message });
  }
}
module.exports = handler; // used by Vercel (api/index.js)

if (require.main === module) {
  ready = store.init();
  ready.then(() => http.createServer(handler).listen(PORT, () => {
    console.log(`Ma'lumotlar bazasi: ${store.USE_SB ? 'Supabase' : 'mahalliy fayl (data/db.json)'}`);
    if (!cfg().admin_code) console.warn('DIQQAT: admin kodi sozlanmagan. .env faylida ADMIN_CODE ni kiriting.');
    if (!cfg().ceo_password) console.warn('DIQQAT: CEO paroli sozlanmagan. .env faylida CEO_PASSWORD ni kiriting.');
    console.log(`Best Academy ishga tushdi:  http://localhost:${PORT}`);
    console.log(`Admin panel:                http://localhost:${PORT}/admin`);
    console.log(`CEO panel:                  http://localhost:${PORT}/ceo`);
  })).catch((e) => {
    console.error("Ishga tushirib bo'lmadi:", e.message);
    if (store.USE_SB) console.error("Supabase manzili/kalitini va supabase/schema.sql bajarilganini tekshiring.");
    process.exit(1);
  });
}
