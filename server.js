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
const safeUrl = (u, fallback = '/royxatdan-otish') => (/^(\/(?!\/)|https?:\/\/)/i.test(String(u || '').trim()) ? String(u).trim().slice(0, 500) : fallback);
function withPercent(r) {
  const max = Number(r.max_score) || 100;
  const percent = r.score == null || r.score === '' ? null : Math.round((Number(r.score) / max) * 1000) / 10;
  return { ...r, percent };
}
const rankedResults = () => db.ExamResult.map(withPercent).sort((a, b) => (b.percent ?? -1) - (a.percent ?? -1));

// ---------- inquiry pipeline ----------
const STATUSES = ['new', 'contacted', 'consultation', 'enrolled', 'not_interested', 'cancelled'];
const CLOSED = ['not_interested', 'cancelled'];
const CONTACT_METHODS = ['phone', 'telegram'];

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
const clientIp = (req) => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
// Only a short hash of the IP is kept (to limit wrong-code attempts), never the address itself.
const ipHash = (ip) => crypto.createHmac('sha256', String(cfg().secret || 'x')).update(ip).digest('hex').slice(0, 16);
// Brute-force protection: max 10 wrong codes per 15 minutes per visitor. Counted in memory AND in the
// activity log, so it also holds across the several server copies Vercel runs.
const attempts = new Map();
function tooMany(ip) {
  const h = ipHash(ip); const since = Date.now() - 15 * 60e3;
  const mem = (attempts.get(h) || []).filter((t) => t > since); attempts.set(h, mem);
  const logged = db.Activity.filter((a) => a.action === 'login_failed' && a.detail === h && new Date(a.created_date).getTime() > since).length;
  return Math.max(mem.length, logged) >= 10;
}
async function failed(ip, role) { const h = ipHash(ip); attempts.set(h, [...(attempts.get(h) || []), Date.now()]); await logActivity('login_failed', h, role); }

// ---------- activity log (private, admin only) ----------
async function logActivity(action, detail = '', extra = '') {
  const rec = { id: newId(), action, detail: String(detail || '').slice(0, 300) + (extra ? ` · ${extra}` : ''), created_date: now() };
  if (action === 'login_failed') rec.detail = String(detail);
  db.Activity.push(rec);
  if (db.Activity.length > 3000) db.Activity.splice(0, db.Activity.length - 3000);
  try { await store.upsert('Activity', rec); } catch (e) { if (!(e instanceof store.MigrationNeeded)) console.error('Faollik jurnaliga yozilmadi:', e.message); }
}

// ---------- http helpers ----------
const MIME = { '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const SECURITY = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' };
function send(res, code, data, headers = {}) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY, ...headers });
  res.end(JSON.stringify(data));
}
function cookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((c) => { const i = c.indexOf('='); if (i > 0) { try { out[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim()); } catch {} } });
  return out;
}
const secureFlag = (req) => (req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '');
const setCookie = (req, name, value, maxAge) => `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secureFlag(req)}`;
function readBody(req, limit = 9 * 1024 * 1024) {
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
    const headers = { ...SECURITY, 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': file.startsWith(UPLOADS) || file.includes(`${path.sep}natijalar${path.sep}`) ? 'public, max-age=604800' : 'no-cache' };
    if (/admin\.html$|ceo\.html$/.test(file)) headers['X-Robots-Tag'] = 'noindex, nofollow';
    res.writeHead(200, headers);
    res.end(buf);
  });
}
// Image upload checks: real image bytes (not just the name), max 6 MB.
function sniffImage(buf) {
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return { ext: 'png', mime: 'image/png' };
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' };
  if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return { ext: 'webp', mime: 'image/webp' };
  if (buf.length > 6 && /^GIF8[79]a$/.test(buf.toString('ascii', 0, 6))) return { ext: 'gif', mime: 'image/gif' };
  return null;
}

// ---------- entity field whitelists ----------
const FIELDS = {
  Course: ['title', 'level', 'short_description', 'description', 'audience', 'image_url', 'active', 'featured', 'teacher_name', 'duration', 'schedule', 'price_monthly', 'seats_available', 'enrollment_status', 'order'],
  Group: ['name', 'course_id', 'teacher_id', 'schedule', 'seats_total', 'seats_taken', 'status', 'order', 'note'],
  Teacher: ['full_name', 'title', 'specialization', 'experience', 'qualifications', 'philosophy', 'bio', 'courses', 'photo_url', 'telegram_url', 'instagram_url', 'order'],
  ExamResult: ['student_name', 'image_url', 'exam_type', 'exam_date', 'score', 'max_score', 'grade', 'course_name', 'note'],
  Faq: ['question', 'answer', 'order'],
  Testimonial: ['student_name', 'course_name', 'achievement', 'text', 'photo_url', 'is_sample', 'order'],
  Announcement: ['title', 'body', 'published'],
  Application: ['full_name', 'phone', 'course_id', 'group_id', 'level', 'age', 'school', 'comment', 'contact_method', 'admin_note', 'private_note', 'payment_status', 'status'],
  Campaign: ['title', 'description', 'cta_text', 'cta_url', 'image_url', 'placement', 'status', 'start_at', 'end_at', 'priority', 'device', 'kind'],
};
const NUMERIC = ['price_monthly', 'seats_available', 'order', 'seats_total', 'seats_taken', 'score', 'max_score', 'age', 'priority'];
const BOOL = ['is_sample', 'published', 'active', 'featured'];
const URLS = ['image_url', 'photo_url', 'telegram_url', 'instagram_url', 'cta_url'];
const ENUMS = {
  status: { Application: STATUSES, Campaign: ['draft', 'active', 'paused'] },
  placement: { Campaign: ['top_bar', 'hero_card', 'between_sections', 'course_card', 'mid_banner', 'footer_banner', 'mobile_sticky', 'popup'] },
  device: { Campaign: ['all', 'desktop', 'mobile'] },
  contact_method: { Application: ['', ...CONTACT_METHODS] },
  kind: { Campaign: ['', 'new_group', 'trial', 'intensive', 'referral', 'deadline', 'cross', 'other'] },
};
class BadInput extends Error {}
function clean(entity, input) {
  const out = {};
  for (const f of FIELDS[entity]) {
    if (!(f in input)) continue;
    let v = input[f];
    if (NUMERIC.includes(f)) { v = v === '' || v == null ? null : Number(v); if (Number.isNaN(v)) v = null; }
    else if (BOOL.includes(f)) v = !!v;
    else v = v == null ? '' : String(v).slice(0, 5000);
    if (URLS.includes(f) && v) v = safeUrl(v, '');
    if (ENUMS[f] && ENUMS[f][entity] && !ENUMS[f][entity].includes(v)) throw new BadInput(`${f}: noto'g'ri qiymat`);
    if (/_at$/.test(f) && v) { const d = new Date(v); if (isNaN(d)) throw new BadInput(`${f}: sana noto'g'ri`); v = d.toISOString(); }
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
    if (c) rec.course_name = c.title; if (g) rec.group_name = g.name; if (!rec.group_id) rec.group_name = '';
  }
  if (entity === 'Course' && rec.active === undefined) rec.active = true;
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

// ---------- campaigns ----------
// Saved status is draft / active / paused; "scheduled" and "expired" come from the dates.
function campaignState(c, t = Date.now()) {
  if (c.status !== 'active') return c.status || 'draft';
  if (c.start_at && new Date(c.start_at).getTime() > t) return 'scheduled';
  if (c.end_at && new Date(c.end_at).getTime() <= t) return 'expired';
  return 'active';
}
function campaignTotals(id) {
  const rows = db.CampaignStat.filter((r) => r.campaign_id === id);
  const impressions = rows.reduce((a, r) => a + (Number(r.impressions) || 0), 0); const clicks = rows.reduce((a, r) => a + (Number(r.clicks) || 0), 0);
  return { impressions, clicks, ctr: impressions ? Math.round((clicks / impressions) * 1000) / 10 : 0 };
}
const liveCampaigns = () => db.Campaign.filter((c) => campaignState(c) === 'active')
  .sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0))
  .map((c) => ({ id: c.id, title: c.title, description: c.description || '', cta_text: c.cta_text || '', cta_url: safeUrl(c.cta_url), image_url: c.image_url || '', placement: c.placement, device: c.device || 'all', kind: c.kind || '', end_at: c.kind === 'deadline' ? c.end_at || '' : '' }));

// ---------- public API ----------
// Site-wide settings (pixel IDs, effects) are stored in app_config, so no database change is needed.
const MK_KEYS = ['mk_promo_on', 'mk_promo_text', 'mk_promo_cta', 'mk_promo_link', 'mk_promo_deadline', 'mk_fb_pixel', 'mk_ga_id', 'mk_fx_snow_off', 'mk_fx_mascot_off', 'mk_fx_intro_off'];
function marketing() {
  const c = cfg();
  const week = Date.now() - 7 * 864e5;
  // the old single banner still works until a campaigns table exists
  const legacy = store.migrationStatus().missingTables.includes('campaigns') && c.mk_promo_on === '1' && c.mk_promo_text
    ? [{ id: 'legacy', title: c.mk_promo_text, description: '', cta_text: c.mk_promo_cta || '', cta_url: safeUrl(c.mk_promo_link), image_url: '', placement: 'top_bar', device: 'all', kind: c.mk_promo_deadline ? 'deadline' : '', end_at: c.mk_promo_deadline || '' }] : [];
  return {
    campaigns: [...legacy, ...liveCampaigns()],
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
    courses: db.Course.filter((c) => c.active !== false).sort(byOrder),
    groups: [...db.Group].filter((g) => db.Course.some((c) => c.id === g.course_id && c.active !== false)).sort(byOrder),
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

// ---------- Telegram (optional; TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID; never blocks a registration) ----------
async function telegram(text) {
  const token = String(process.env.TELEGRAM_BOT_TOKEN || '').trim(); const chat = String(process.env.TELEGRAM_CHAT_ID || '').trim();
  if (!token || !chat) return false;
  try {
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 4000);
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }) });
    clearTimeout(tm);
    return r.ok;
  } catch (e) { console.error('Telegram xabari yuborilmadi:', e.message); return false; }
}
function notifyApplication(rec) {
  const lines = [`🆕 Yangi ariza: ${rec.application_id}`, `👤 ${rec.full_name}`, `📞 ${rec.phone}`, `📚 ${rec.course_name}`];
  if (rec.group_name) lines.push(`👥 ${rec.group_name}`);
  if (rec.contact_method) lines.push(`☎️ Bog'lanish: ${rec.contact_method === 'telegram' ? 'Telegram' : "Telefon qo'ng'irog'i"}`);
  if (rec.source) lines.push(`📣 Manba: ${rec.source}`);
  if (rec.comment) lines.push(`💬 ${rec.comment}`);
  return telegram(lines.join('\n'));
}
const applyHits = new Map(); // anti-spam: max 5 applications per visitor per hour
function applyLimited(ip) {
  const t = Date.now(); const list = (applyHits.get(ip) || []).filter((x) => t - x < 3600e3);
  applyHits.set(ip, list);
  return list.length >= 5;
}
async function submitApplication(b, ip) {
  if (b.website) return { ok: false, reason: 'invalid', fields: {} }; // hidden field: only bots fill it
  if (applyLimited(ip)) return { ok: false, reason: 'too_many' };
  const fields = {};
  const full_name = String(b.full_name || '').trim().replace(/\s+/g, ' ').slice(0, 120);
  const phone = digits(b.phone);
  if (full_name.length < 3 || !/\p{L}/u.test(full_name)) fields.full_name = "Ism va familiyani to'liq kiriting.";
  if (!/^\d{9}$/.test(phone)) fields.phone = "Telefon raqam +998 XX XXX XX XX ko'rinishida bo'lishi kerak.";
  if (!b.course_id) fields.course_id = 'Kursni tanlang.';
  if (b.contact_method && !CONTACT_METHODS.includes(b.contact_method)) fields.contact_method = "Bog'lanish usulini tanlang.";
  if (b.age && (Number(b.age) < 6 || Number(b.age) > 99)) fields.age = "Yoshni to'g'ri kiriting.";
  if (!b.consent) fields.consent = "Ma'lumotlarni qayta ishlashga rozilik bering.";
  if (Object.keys(fields).length) return { ok: false, reason: 'invalid', fields };
  const course = db.Course.find((c) => c.id === b.course_id && c.active !== false);
  if (!course) return { ok: false, reason: 'course_missing' };
  let group = null;
  if (b.group_id) { group = db.Group.find((g) => g.id === b.group_id && g.course_id === course.id); if (!group) return { ok: false, reason: 'group_missing' }; }
  const dup = db.Application.find((a) => digits(a.phone) === phone && a.course_id === course.id && !CLOSED.includes(a.status));
  if (dup) return { ok: false, reason: 'duplicate', applicationId: dup.application_id };
  const n = await store.nextApplicationNumber();
  const rec = {
    id: newId(), application_id: `BA-${n}`, full_name, phone: `+998 ${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5, 7)} ${phone.slice(7, 9)}`,
    course_id: course.id, course_name: course.title, group_id: group ? group.id : '', group_name: group ? group.name : '',
    level: String(b.level || '').slice(0, 40), age: b.age ? Number(b.age) : null, school: String(b.school || '').slice(0, 300), comment: String(b.comment || '').trim().slice(0, 1000),
    contact_method: CONTACT_METHODS.includes(b.contact_method) ? b.contact_method : '',
    status: 'new', payment_status: 'unpaid', admin_note: '', private_note: '', consent: true, created_date: now(),
    source: [String(b.source || '').trim(), b.utm ? `utm: ${String(b.utm).trim()}` : ''].filter(Boolean).join(' · ').slice(0, 160),
  };
  await store.upsert('Application', rec); // the request only counts as received once the database confirms it
  db.Application.push(rec);
  applyHits.get(ip).push(Date.now());
  await logActivity('inquiry_new', `${rec.application_id} · ${rec.full_name} · ${rec.course_name}`);
  await notifyApplication(rec);
  return { ok: true, applicationId: rec.application_id };
}

// ---------- admin API helpers ----------
const dayKey = (d) => new Date(d).toISOString().slice(0, 10);
function adminStats() {
  const A = db.Application; const count = (s) => A.filter((a) => a.status === s).length;
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, count(s)]));
  const enrolled = byStatus.enrolled;
  const days = Array.from({ length: 30 }, (_, i) => dayKey(Date.now() - (29 - i) * 864e5));
  const perDay = days.map((d) => ({ day: d, count: A.filter((a) => dayKey(a.created_date) === d).length }));
  const weeks = Array.from({ length: 12 }, (_, i) => { const end = Date.now() - (11 - i) * 7 * 864e5; const start = end - 7 * 864e5; return { from: dayKey(start + 864e5), count: A.filter((a) => { const t = new Date(a.created_date).getTime(); return t > start && t <= end; }).length, enrolled: A.filter((a) => { const t = new Date(a.created_date).getTime(); return t > start && t <= end && a.status === 'enrolled'; }).length }; });
  const courses = db.Course.map((c) => ({ id: c.id, title: c.title, count: A.filter((a) => a.course_id === c.id).length, enrolled: A.filter((a) => a.course_id === c.id && a.status === 'enrolled').length })).sort((x, y) => y.count - x.count);
  const camps = db.Campaign.map((c) => ({ id: c.id, title: c.title, placement: c.placement, state: campaignState(c), ...campaignTotals(c.id) })).sort((x, y) => y.impressions - x.impressions);
  const imp = camps.reduce((a, c) => a + c.impressions, 0); const clk = camps.reduce((a, c) => a + c.clicks, 0);
  return {
    total: A.length, ...byStatus, byStatus,
    conversion: A.length ? Math.round((enrolled / A.length) * 1000) / 10 : 0,
    activeCourses: db.Course.filter((c) => c.active !== false).length, courses: db.Course.length,
    openGroups: db.Group.filter((g) => g.status === 'open').length,
    activeCampaigns: db.Campaign.filter((c) => campaignState(c) === 'active').length,
    impressions: imp, clicks: clk, ctr: imp ? Math.round((clk / imp) * 1000) / 10 : 0,
    perDay, weeks, coursePopularity: courses, campaigns: camps.slice(0, 10),
    recent: [...db.Activity].filter((a) => a.action !== 'login_failed').sort(byNewest).slice(0, 12),
  };
}
function listApplications(q) {
  const phoneCount = {}; db.Application.forEach((a) => { const k = digits(a.phone); phoneCount[k] = (phoneCount[k] || 0) + 1; });
  let list = db.Application.map((a) => ({ ...a, duplicate: phoneCount[digits(a.phone)] > 1 }));
  if (q.status && q.status !== 'all') list = list.filter((a) => a.status === q.status);
  if (q.course_id && q.course_id !== 'all') list = list.filter((a) => a.course_id === q.course_id);
  if (q.range && q.range !== 'all') { const since = Date.now() - Number(q.range) * 864e5; list = list.filter((a) => new Date(a.created_date).getTime() >= since); }
  if (q.from) list = list.filter((a) => dayKey(a.created_date) >= q.from);
  if (q.to) list = list.filter((a) => dayKey(a.created_date) <= q.to);
  if (q.dup === '1') list = list.filter((a) => a.duplicate);
  if (q.q) {
    const s = q.q.toLowerCase(); const d = q.q.replace(/\D/g, '');
    list = list.filter((a) => String(a.full_name).toLowerCase().includes(s) || String(a.application_id).toLowerCase().includes(s) || (d && String(a.phone).replace(/\D/g, '').includes(d)));
  }
  const sorts = { created_date: (a, b) => -byNewest(a, b), name: (a, b) => String(a.full_name).localeCompare(String(b.full_name)), status: (a, b) => STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status) };
  list.sort(sorts[q.sort] || byNewest);
  return list.slice(0, Math.min(Number(q.limit) || 100, 5000));
}
function notifications() {
  const out = []; const t = Date.now(); const soon = 3 * 864e5;
  const fresh = db.Application.filter((a) => a.status === 'new').sort(byNewest);
  if (fresh.length) out.push({ type: 'inquiry', level: 'info', text: `${fresh.length} ta yangi ariza javob kutmoqda`, link: '/admin/arizalar', at: fresh[0].created_date });
  for (const c of db.Campaign) {
    const st = campaignState(c, t);
    if (st === 'active' && c.end_at && new Date(c.end_at).getTime() - t < soon) out.push({ type: 'campaign', level: 'warn', text: `«${c.title}» kampaniyasi ${new Date(c.end_at).toLocaleDateString('en-GB')} da tugaydi`, link: '/admin/reklama', at: c.end_at });
    if (st === 'scheduled' && new Date(c.start_at).getTime() - t < soon) out.push({ type: 'campaign', level: 'info', text: `«${c.title}» kampaniyasi tez orada boshlanadi`, link: '/admin/reklama', at: c.start_at });
    if (st === 'expired' && t - new Date(c.end_at).getTime() < 7 * 864e5) out.push({ type: 'campaign', level: 'muted', text: `«${c.title}» kampaniyasi muddati tugadi va saytdan yashirildi`, link: '/admin/reklama', at: c.end_at });
  }
  const mig = store.migrationStatus();
  if (mig.missingTables.length || Object.keys(mig.missingColumns).length) out.push({ type: 'system', level: 'warn', text: "Supabase'da yangilash SQL'i hali bajarilmagan: ayrim yangi funksiyalar o'chiq (README → Yangilash).", link: '/admin', at: now() });
  return out;
}
async function saveSettings(patch) {
  const cur = db.SiteSettings[0] || { id: 'settings', theme: 'classic', created_date: now() };
  const next = { ...cur, ...patch, updated_date: now() };
  await store.upsert('SiteSettings', next);
  if (db.SiteSettings[0]) db.SiteSettings[0] = next; else db.SiteSettings.push(next);
  return next;
}
const ENTITY_LABEL = { Course: 'kurs', Group: 'guruh', Teacher: 'ustoz', ExamResult: 'natija', Faq: 'savol', Testimonial: 'fikr', Announcement: "e'lon", Application: 'ariza', Campaign: 'kampaniya' };
const recName = (e, r) => r.title || r.name || r.full_name || r.student_name || r.question || r.application_id || r.id;

// ---------- router ----------
async function api(req, res, url) {
  const p = url.pathname; const m = req.method; const ck = cookies(req);
  const ip = clientIp(req);
  const isAdmin = verify(ck.ba_admin, 'admin');
  const isCeo = verify(ck.ba_ceo, 'ceo');

  // CSRF protection: every state-changing admin/CEO request must carry our custom header. Browsers do not let other
  // websites send custom headers to this domain, so a forged form or link can't act in the admin's name.
  if (m !== 'GET' && (p.startsWith('/api/admin/') || p.startsWith('/api/ceo/')) && req.headers['x-ba-request'] !== '1') return send(res, 403, { ok: false, reason: 'csrf' });

  // --- public ---
  if (p === '/api/public' && m === 'GET') return send(res, 200, publicData());
  if (p === '/api/results' && m === 'GET') return send(res, 200, rankedResults());
  if (p === '/api/apply' && m === 'POST') return send(res, 200, await submitApplication(await readBody(req, 20000), ip));
  if (p === '/api/ev' && m === 'POST') { // campaign impressions/clicks — only daily totals, no personal data
    const b = await readBody(req, 2000);
    const c = db.Campaign.find((x) => x.id === b.id);
    if (!c || campaignState(c) !== 'active' || !['impression', 'click'].includes(b.t)) return send(res, 200, { ok: false });
    const key = `ev:${ipHash(ip)}`; const hits = (applyHits.get(key) || []).filter((x) => Date.now() - x < 3600e3);
    if (hits.length > 300) return send(res, 200, { ok: false }); hits.push(Date.now()); applyHits.set(key, hits);
    await store.trackCampaign(c.id, b.t === 'click' ? 'click' : 'impression');
    return send(res, 200, { ok: true });
  }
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
    if (!store.checkCode(String(b.code || '').trim(), cfg().admin_code)) { await failed(ip, 'admin'); return send(res, 200, { ok: false }); }
    const log = { id: newId(), role: 'admin', ip: ipHash(ip), ua: String(req.headers['user-agent'] || '').slice(0, 200), created_date: now() };
    await store.upsert('AdminLog', log).catch(() => {}); db.AdminLog.push(log);
    await logActivity('login', 'Administrator tizimga kirdi');
    return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_admin', sign('admin', 24 * 7), 7 * 86400) });
  }
  if (p === '/api/admin/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, 'ba_admin', '', 0) });
  if (p === '/api/admin/me') return send(res, 200, { ok: isAdmin });

  if (p.startsWith('/api/admin/')) {
    if (!isAdmin) return send(res, 401, { ok: false, reason: 'unauthorized' });
    const rest = p.slice('/api/admin/'.length).split('/');
    try {
      if (rest[0] === 'stats') return send(res, 200, adminStats());
      if (rest[0] === 'notifications') return send(res, 200, notifications());
      if (rest[0] === 'system') return send(res, 200, { migration: store.migrationStatus(), supabase: store.USE_SB, telegram: !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) });
      if (rest[0] === 'activity') return send(res, 200, [...db.Activity].sort(byNewest).slice(0, 500).map((a) => (a.action === 'login_failed' ? { ...a, detail: "Noto'g'ri kod kiritildi" } : a)));
      if (rest[0] === 'new-count') return send(res, 200, { count: db.Application.filter((a) => a.status === 'new').length, total: db.Application.length });
      if (rest[0] === 'applications' && m === 'GET') return send(res, 200, listApplications(Object.fromEntries(url.searchParams)));
      if (rest[0] === 'recent') return send(res, 200, [...db.Application].sort(byNewest).slice(0, 200));
      if (rest[0] === 'campaigns' && m === 'GET') return send(res, 200, [...db.Campaign].sort(byNewest).map((c) => ({ ...c, state: campaignState(c), ...campaignTotals(c.id), daily: db.CampaignStat.filter((r) => r.campaign_id === c.id).sort((a, b) => String(a.day).localeCompare(String(b.day))).slice(-30) })));
      if (rest[0] === 'marketing') {
        if (m === 'GET') return send(res, 200, Object.fromEntries(MK_KEYS.map((k) => [k, cfg()[k] || ''])));
        if (m === 'PUT') {
          const b = await readBody(req, 20000);
          for (const k of MK_KEYS) if (k in b) await store.setConfig(k, String(b[k] ?? '').trim().slice(0, 300));
          await logActivity('content_update', 'Reklama/effekt sozlamalari yangilandi');
          return send(res, 200, { ok: true });
        }
      }
      if (rest[0] === 'sources') {
        const counts = {};
        for (const a of db.Application) { const key = (String(a.source || '').split(' · ')[0] || '').trim() || "Ko'rsatilmagan"; counts[key] = (counts[key] || 0) + 1; }
        return send(res, 200, Object.entries(counts).sort((x, y) => y[1] - x[1]).map(([name, count]) => ({ name, count })));
      }
      if (rest[0] === 'settings') {
        if (m === 'GET') return send(res, 200, settings());
        if (m === 'PUT') {
          const b = await readBody(req, 100000); const patch = {};
          ['academy_name', 'tagline', 'phone', 'address', 'telegram_url', 'instagram_url', 'instagram_teacher_url', 'footer_note'].forEach((k) => { if (k in b) patch[k] = /_url$/.test(k) ? safeUrl(b[k], '') : String(b[k] ?? '').slice(0, 2000); });
          const r2 = await saveSettings(patch);
          await logActivity('content_update', "Aloqa ma'lumotlari yangilandi");
          return send(res, 200, { ok: true, settings: r2 });
        }
      }
      if (rest[0] === 'upload' && m === 'POST') {
        const b = await readBody(req);
        const mt = /^data:image\/[a-z+]+;base64,([A-Za-z0-9+/=\s]+)$/.exec(String(b.dataUrl || ''));
        if (!mt) return send(res, 400, { ok: false, reason: 'bad_image' });
        const buf = Buffer.from(mt[1], 'base64');
        if (buf.length > 6 * 1024 * 1024) return send(res, 413, { ok: false, reason: 'too_large' });
        const kind = sniffImage(buf);
        if (!kind) return send(res, 400, { ok: false, reason: 'bad_image' });
        return send(res, 200, { ok: true, url: await store.saveImage(buf, kind.ext, kind.mime) });
      }
      const entity = rest[0] === 'campaigns' ? 'Campaign' : rest[0]; const id = rest[1];
      if (FIELDS[entity]) {
        const list = db[entity];
        if (m === 'GET' && !id) {
          const sorted = ['Announcement', 'ExamResult', 'Application', 'Campaign'].includes(entity) ? [...list].sort(byNewest) : [...list].sort(byOrder);
          return send(res, 200, entity === 'ExamResult' ? sorted.map(withPercent) : sorted);
        }
        if (m === 'POST' && !id) {
          if (entity === 'Application') return send(res, 405, { ok: false });
          const body = clean(entity, await readBody(req));
          if (entity === 'Campaign' && !String(body.title || '').trim()) return send(res, 400, { ok: false, reason: 'Sarlavha kerak' });
          const rec = enrich(entity, { id: (entity === 'Campaign' ? 'cmp-' : '') + newId(), ...body, created_date: now() });
          await store.upsert(entity, rec); list.push(rec);
          await logActivity(`${entity.toLowerCase()}_create`, `Yangi ${ENTITY_LABEL[entity]}: ${recName(entity, rec)}`);
          if (entity === 'Campaign' && campaignState(rec) === 'active') telegram(`📢 Kampaniya faollashtirildi: ${rec.title}`);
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
            const was = before.status === 'enrolled'; const is = next.status === 'enrolled';
            if (was && (!is || before.group_id !== next.group_id)) await changeSeats(before.group_id, -1);
            if (is && (!was || before.group_id !== next.group_id)) await changeSeats(next.group_id, +1);
            if (before.status !== next.status) await logActivity('inquiry_status', `${next.application_id} · ${next.full_name}: ${before.status} → ${next.status}`);
            else await logActivity('inquiry_edit', `${next.application_id} · ${next.full_name} tahrirlandi`);
          } else {
            await logActivity(`${entity.toLowerCase()}_update`, `${ENTITY_LABEL[entity]} tahrirlandi: ${recName(entity, next)}`);
            if (entity === 'Campaign' && campaignState(next) === 'active' && campaignState(before) !== 'active') telegram(`📢 Kampaniya faollashtirildi: ${next.title}`);
          }
          if (entity === 'Course' || entity === 'Teacher') await cascadeNames();
          return send(res, 200, next);
        }
        if (m === 'DELETE') {
          const gone = list[idx];
          // keep records consistent: a course/group that already has inquiries can only be switched off, not deleted
          if (entity === 'Course' && db.Application.some((a) => a.course_id === id)) return send(res, 409, { ok: false, reason: 'has_applications', message: "Bu kursga arizalar bor. O'chirish o'rniga «Saytda ko'rsatish»ni o'chiring." });
          if (entity === 'Course' && db.Group.some((g) => g.course_id === id)) return send(res, 409, { ok: false, reason: 'has_groups', message: "Avval bu kursning guruhlarini o'chiring yoki boshqa kursga o'tkazing." });
          if (entity === 'Group' && db.Application.some((a) => a.group_id === id)) return send(res, 409, { ok: false, reason: 'has_applications', message: "Bu guruhga arizalar bor. O'chirish o'rniga holatini «Yopilgan» qiling." });
          await store.remove(entity, id);
          const i2 = list.indexOf(gone); if (i2 >= 0) list.splice(i2, 1);
          if (entity === 'Application' && gone.status === 'enrolled') await changeSeats(gone.group_id, -1);
          await logActivity(`${entity.toLowerCase()}_delete`, `${ENTITY_LABEL[entity]} o'chirildi: ${recName(entity, gone)}`);
          return send(res, 200, { ok: true });
        }
      }
    } catch (e) {
      if (e instanceof BadInput) return send(res, 400, { ok: false, reason: e.message });
      if (e instanceof store.MigrationNeeded) return send(res, 409, { ok: false, reason: 'migration', message: "Bu funksiya uchun Supabase'da yangilash SQL'ini bajaring (supabase/migrations/2026-12-18_upgrade.sql)." });
      throw e;
    }
    return send(res, 404, { ok: false });
  }

  // --- CEO ---
  if (p === '/api/ceo/login' && m === 'POST') {
    if (tooMany(ip)) return send(res, 429, { ok: false, reason: 'too_many' });
    if (!cfg().ceo_password) return send(res, 200, { ok: false, reason: 'not_configured' });
    const b = await readBody(req, 10000);
    if (!store.checkCode(String(b.code || '').trim(), cfg().ceo_password)) { await failed(ip, 'ceo'); return send(res, 200, { ok: false }); }
    await logActivity('login', 'CEO tizimga kirdi');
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
      await logActivity('content_update', `Sayt dizayni: ${b.theme}`);
      return send(res, 200, { ok: true });
    }
    if (p === '/api/ceo/codes' && m === 'POST') {
      const b = await readBody(req, 10000);
      const a = String(b.admin_code || '').trim(); const c = String(b.ceo_password || '').trim();
      if ((a && a.length < 6) || (c && c.length < 8)) return send(res, 400, { ok: false, reason: 'short' });
      if (a) await store.setConfig('admin_code', store.hashCode(a));
      if (c) await store.setConfig('ceo_password', store.hashCode(c));
      await logActivity('security', 'Kirish kodlari almashtirildi');
      const headers = c ? { 'Set-Cookie': setCookie(req, 'ba_ceo', sign('ceo', 12), 12 * 3600) } : {};
      return send(res, 200, { ok: true }, headers);
    }
    return send(res, 404, { ok: false });
  }
  return send(res, 404, { ok: false });
}

const SITE_ROUTES = ['/', '/kurslar', '/natijalar', '/royxatdan-otish', '/kabinet', '/maxfiylik', '/shartlar'];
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
    if (!res.headersSent) send(res, e.message === 'too_large' ? 413 : e.message === 'bad_json' ? 400 : 500, { ok: false, reason: /^(Supabase|Storage)/.test(e.message) ? 'storage_error' : e.message === 'too_large' || e.message === 'bad_json' ? e.message : 'server_error' });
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
