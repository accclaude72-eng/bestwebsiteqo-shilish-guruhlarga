// Data storage: Supabase (when SUPABASE_URL + SUPABASE_SERVICE_KEY are set) or a local JSON file.
// All data is kept in memory for fast reads; every change is written through to storage.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA, 'db.json');
const CONFIG_FILE = path.join(DATA, 'config.json');
const UPLOADS = path.join(ROOT, 'public', 'uploads');
const B44 = 'https://base44.app/api/apps/6b223e6f5b98c6c2fe043c68/files/mp/public/6b223e6f5b98c6c2fe043c68/';

// ---------- .env file (no dependencies) ----------
(function loadEnv() {
  const f = path.join(ROOT, '.env');
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
})();

// Keep only the project address (https://xxx.supabase.co), even if the value was copied with /rest/v1 or other extra parts.
const SB_URL = (() => {
  const raw = String(process.env.SUPABASE_URL || '').trim().replace(/^["']+|["']+$/g, '');
  if (!raw) return '';
  try { return new URL(/^https?:\/\//.test(raw) ? raw : `https://${raw}`).origin; } catch { return raw.replace(/\/+$/, ''); }
})();
const SB_KEY = String(process.env.SUPABASE_SERVICE_KEY || '').trim().replace(/^["']+|["']+$/g, '');
const USE_SB = !!(SB_URL && SB_KEY);
// New Supabase keys (sb_secret_...) go only in the apikey header; legacy service_role JWTs (eyJ...) also as a Bearer token.
const authHeaders = () => (SB_KEY.startsWith('eyJ') ? { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } : { apikey: SB_KEY });
const SERVERLESS = !!process.env.VERCEL;
if (SERVERLESS && !USE_SB) console.error('Vercel: SUPABASE_URL va SUPABASE_SERVICE_KEY sozlanmagan!');

const ENTITIES = ['SiteSettings', 'Course', 'Group', 'Teacher', 'Faq', 'Testimonial', 'Announcement', 'Application', 'ExamResult', 'AdminLog'];
const TABLE = { SiteSettings: 'site_settings', Course: 'courses', Group: 'study_groups', Teacher: 'teachers', Faq: 'faqs', Testimonial: 'testimonials', Announcement: 'announcements', Application: 'applications', ExamResult: 'exam_results', AdminLog: 'admin_logs' };
const T = ['created_date', 'updated_date'];
const COLS = {
  SiteSettings: ['id', 'academy_name', 'tagline', 'logo_url', 'phone', 'telegram_url', 'instagram_url', 'instagram_teacher_url', 'address', 'footer_note', 'theme', ...T],
  Course: ['id', 'title', 'level', 'short_description', 'description', 'teacher_name', 'duration', 'schedule', 'price_monthly', 'seats_available', 'enrollment_status', 'order', ...T],
  Group: ['id', 'name', 'course_id', 'course_name', 'teacher_id', 'teacher_name', 'schedule', 'seats_total', 'seats_taken', 'status', 'note', 'order', ...T],
  Teacher: ['id', 'full_name', 'title', 'specialization', 'experience', 'bio', 'courses', 'photo_url', 'telegram_url', 'instagram_url', 'order', ...T],
  Faq: ['id', 'question', 'answer', 'order', ...T],
  Testimonial: ['id', 'student_name', 'course_name', 'text', 'photo_url', 'is_sample', 'order', ...T],
  Announcement: ['id', 'title', 'body', 'published', ...T],
  Application: ['id', 'application_id', 'full_name', 'phone', 'course_id', 'course_name', 'group_id', 'group_name', 'level', 'age', 'school', 'comment', 'status', 'payment_status', 'admin_note', 'consent', 'source', ...T],
  ExamResult: ['id', 'student_name', 'image_url', 'exam_type', 'course_name', 'exam_date', 'score', 'max_score', 'grade', 'note', ...T],
  AdminLog: ['id', 'role', 'ip', 'ua', 'created_date'],
};
const pick = (entity, rec) => Object.fromEntries(COLS[entity].filter((k) => k in rec).map((k) => [k, rec[k] === '' && /date$/.test(k) && k !== 'exam_date' ? null : rec[k]]));

const db = {}; for (const e of ENTITIES) db[e] = [];
let config = {};

// ---------- Supabase REST helpers ----------
async function sb(method, q, body, prefer = 'return=minimal') {
  const res = await fetch(`${SB_URL}/rest/v1/${q}`, {
    method, body: body === undefined ? undefined : JSON.stringify(body),
    headers: { ...authHeaders(), 'Content-Type': 'application/json', Prefer: prefer },
  });
  const txt = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status} (${q.split('?')[0]}): ${txt.slice(0, 300)}`);
  return txt ? JSON.parse(txt) : null;
}
async function sbAll(table) {
  const out = [];
  for (let off = 0; ; off += 1000) {
    const rows = await sb('GET', `${table}?select=*&order=created_date.asc&limit=1000&offset=${off}`, undefined, '');
    out.push(...rows); if (rows.length < 1000) return out;
  }
}

// ---------- config: access codes (hashed), session secret, counters ----------
function hashCode(code) { const salt = crypto.randomBytes(16).toString('hex'); return `s1$${salt}$${crypto.scryptSync(String(code), salt, 32).toString('hex')}`; }
function checkCode(code, stored) {
  if (!stored || !code) return false;
  const [v, salt, h] = String(stored).split('$');
  if (v !== 's1' || !salt || !h) return false;
  const a = crypto.scryptSync(String(code), salt, 32); const b = Buffer.from(h, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
async function setConfig(key, value) {
  config[key] = String(value);
  if (USE_SB) await sb('POST', 'app_config?on_conflict=key', [{ key, value: String(value) }], 'resolution=merge-duplicates,return=minimal');
  else { fs.mkdirSync(DATA, { recursive: true }); fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2)); }
}
// ADMIN_CODE / CEO_PASSWORD from the environment (Vercel settings or .env) set the codes on first start,
// and again whenever their value is changed there. A code changed in the CEO panel stays until then.
const cleanEnv = (v) => String(v || '').trim().replace(/^["']+|["']+$/g, '').trim();
const envMark = (v) => crypto.createHash('sha256').update(`ba-env:${v}`).digest('hex').slice(0, 16);
async function applyEnvCodes() {
  for (const [key, envName] of [['admin_code', 'ADMIN_CODE'], ['ceo_password', 'CEO_PASSWORD']]) {
    const v = cleanEnv(process.env[envName]);
    if (!v) continue;
    if (!config[key] || config[`${key}_env`] !== envMark(v)) {
      await setConfig(key, hashCode(v));
      await setConfig(`${key}_env`, envMark(v));
    }
  }
}
async function loadConfig() {
  if (USE_SB) config = Object.fromEntries((await sb('GET', 'app_config?select=key,value', undefined, '')).map((r) => [r.key, r.value]));
  else config = fs.existsSync(CONFIG_FILE) ? JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) : {};
  // migrate old plain-text codes from the first version
  for (const k of ['admin_code', 'ceo_password']) if (config[k] && !String(config[k]).startsWith('s1$')) await setConfig(k, hashCode(config[k]));
  await applyEnvCodes();
  if (!config.secret) await setConfig('secret', crypto.randomBytes(32).toString('hex'));
  if (!config.app_counter) await setConfig('app_counter', '100000');
}

// ---------- seed (first start only) ----------
function seedData() {
  const seed = JSON.parse(JSON.stringify(require('./data/seed.json')));
  const out = {}; for (const e of ENTITIES) out[e] = seed[e] || [];
  out.ExamResult = (seed.ExamResult || []).map((r, i) => ({
    id: r.id || crypto.randomBytes(8).toString('hex'), student_name: r.student_name, image_url: r.image || B44 + r.img, exam_type: 'milliy_sertifikat',
    course_name: 'Milliy sertifikat', exam_date: r.exam_date, score: r.score, max_score: 75, grade: r.grade, note: '',
    created_date: new Date(Date.now() - i * 1000).toISOString(),
  }));
  return out;
}

// ---------- load / reload ----------
let writes = 0;
async function loadAll() {
  if (!USE_SB) {
    const data = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : null;
    if (data) { for (const e of ENTITIES) db[e] = data[e] || []; }
    else { const s = seedData(); for (const e of ENTITIES) db[e] = s[e]; saveLocal(); }
    return;
  }
  const before = writes;
  const lists = await Promise.all(ENTITIES.map((e) => sbAll(TABLE[e])));
  const cfgRows = await sb('GET', 'app_config?select=key,value', undefined, '');
  loadedAt = Date.now();
  if (writes !== before) return; // a change happened while loading: keep memory, next reload picks it up
  ENTITIES.forEach((e, i) => { db[e] = lists[i]; });
  config = Object.fromEntries(cfgRows.map((r) => [r.key, r.value]));
  await applyEnvCodes();
}
let loadedAt = 0; let refreshing = null;
// Serverless (Vercel) runs several copies of the site, so re-read Supabase when the copy's data is a few seconds old.
async function refreshIfStale() {
  if (!USE_SB) return;
  const maxAge = SERVERLESS ? 3000 : 30000;
  if (Date.now() - loadedAt < maxAge) return;
  if (!refreshing) refreshing = loadAll().finally(() => { refreshing = null; });
  await refreshing;
}
async function init() {
  await loadConfig();
  await loadAll();
  if (USE_SB && !config.seeded && !db.Course.length && !db.ExamResult.length && !db.SiteSettings.length) {
    const s = seedData();
    for (const e of ENTITIES) if (s[e].length) { await sb('POST', TABLE[e], s[e].map((r) => pick(e, r))); db[e] = s[e]; }
    console.log('Supabase: boshlang\'ich ma\'lumotlar yuklandi (kurs, guruh, ustoz, natijalar).');
  }
  if (USE_SB && !config.seeded) await setConfig('seeded', '1');
  await migrateCertificateImages();
}

// One-time update (Dec 2026): certificate photos moved from base44 to the site's own /natijalar folder,
// and the Jan 2026 certificate of Majidova Bonu was added. Runs once per database.
async function migrateCertificateImages() {
  if (config.migr_results_local_v1) return;
  const seed = require('./data/seed.json').ExamResult || [];
  for (const r of db.ExamResult) {
    const m = seed.find((x) => x.img && x.image && String(r.image_url || '').endsWith(x.img));
    if (m && r.image_url !== m.image) { r.image_url = m.image; r.updated_date = new Date().toISOString(); await upsert('ExamResult', r); }
  }
  for (const x of seed.filter((y) => y.id)) { // results added after the first version (fixed ids, so never duplicated)
    if (db.ExamResult.some((r) => r.id === x.id || r.image_url === x.image)) continue;
    const rec = { id: x.id, student_name: x.student_name, image_url: x.image, exam_type: 'milliy_sertifikat', course_name: 'Milliy sertifikat',
      exam_date: x.exam_date, score: x.score, max_score: 75, grade: x.grade, note: '', created_date: new Date().toISOString() };
    await upsert('ExamResult', rec); db.ExamResult.push(rec);
  }
  await setConfig('migr_results_local_v1', '1');
  if (!USE_SB) saveLocal();
}

// ---------- writes ----------
let saveTimer = null;
function saveLocal() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.mkdirSync(DATA, { recursive: true });
    fs.writeFileSync(DB_FILE + '.tmp', JSON.stringify(db, null, 1)); fs.renameSync(DB_FILE + '.tmp', DB_FILE);
  }, 50);
}
let noSourceColumn = false; // set when the database has no applications.source column yet (older schema)
async function upsert(entity, rec) {
  writes++;
  if (!USE_SB) return saveLocal();
  const row = pick(entity, rec);
  if (entity === 'Application' && noSourceColumn) delete row.source;
  try {
    await sb('POST', `${TABLE[entity]}?on_conflict=id`, [row], 'resolution=merge-duplicates,return=minimal');
  } catch (e) {
    if (entity === 'Application' && 'source' in row && /source/.test(e.message)) {
      noSourceColumn = true; delete row.source;
      console.warn("applications.source ustuni yo'q — supabase/schema.sql dagi oxirgi qatorni bajaring.");
      await sb('POST', `${TABLE[entity]}?on_conflict=id`, [row], 'resolution=merge-duplicates,return=minimal');
    } else throw e;
  }
}
async function remove(entity, id) {
  writes++;
  if (USE_SB) await sb('DELETE', `${TABLE[entity]}?id=eq.${encodeURIComponent(id)}`);
  else saveLocal();
}
async function nextApplicationNumber() {
  if (USE_SB) return Number(await sb('POST', 'rpc/next_app_number', {}, '')); // atomic counter in the database
  const n = Math.max(Number(config.app_counter) || 100000, ...db.Application.map((a) => Number(String(a.application_id).replace(/\D/g, '')) || 0)) + 1;
  await setConfig('app_counter', String(n));
  return n;
}

// ---------- images ----------
async function saveImage(buffer, ext, mime) {
  const name = `${Date.now()}_${crypto.randomBytes(6).toString('hex')}.${ext}`;
  if (USE_SB) {
    const res = await fetch(`${SB_URL}/storage/v1/object/uploads/${name}`, { method: 'POST', body: buffer, headers: { ...authHeaders(), 'Content-Type': mime, 'x-upsert': 'true' } });
    if (!res.ok) throw new Error(`Storage ${res.status}: ${(await res.text()).slice(0, 200)}`);
    return `${SB_URL}/storage/v1/object/public/uploads/${name}`;
  }
  fs.mkdirSync(UPLOADS, { recursive: true });
  fs.writeFileSync(path.join(UPLOADS, name), buffer);
  return `/uploads/${name}`;
}

module.exports = { db, ENTITIES, USE_SB, SERVERLESS, init, refreshIfStale, upsert, remove, nextApplicationNumber, saveImage, hashCode, checkCode, setConfig, getConfig: () => config };
