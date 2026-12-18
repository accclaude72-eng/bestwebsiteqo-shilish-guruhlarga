// Best Academy — automated API & security tests (no dependencies).
// Run:  npm test
// Starts the server on a temporary local database (your real data is never touched).
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = 3990 + Math.floor(Math.random() * 8);
const BASE = `http://127.0.0.1:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ba-test-'));
const ADMIN = 'test-admin-code-1';
const CEO = 'test-ceo-password-1';
let passed = 0; const failures = [];
const ok = (cond, name, extra = '') => { if (cond) { passed++; console.log(`  ✓ ${name}`); } else { failures.push(name); console.log(`  ✗ ${name} ${extra}`); } };

let cookie = '';
async function req(p, { method = 'GET', body, auth = false, csrf = true, raw = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (csrf) headers['X-BA-Request'] = '1';
  if (auth && cookie) headers.Cookie = cookie;
  const r = await fetch(BASE + p, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: 'manual' });
  if (raw) return r;
  let data = null; try { data = await r.json(); } catch {}
  return { status: r.status, data, headers: r.headers };
}

async function main() {
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT), DATA_DIR, NO_DOTENV: '1', ADMIN_CODE: ADMIN, CEO_PASSWORD: CEO, SUPABASE_URL: '', SUPABASE_SERVICE_KEY: '', TELEGRAM_BOT_TOKEN: '', VERCEL: '' }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; srv.stdout.on('data', (d) => (log += d)); srv.stderr.on('data', (d) => (log += d));
  for (let i = 0; i < 60 && !log.includes('ishga tushdi'); i++) await new Promise((r) => setTimeout(r, 100));
  if (!log.includes('ishga tushdi')) { console.log(log); throw new Error('server did not start'); }
  try { await tests(); } finally { srv.kill(); fs.rmSync(DATA_DIR, { recursive: true, force: true }); }
}

async function tests() {
  console.log('\nPublic website');
  const pub = await req('/api/public');
  ok(pub.status === 200 && pub.data.courses.length > 0, 'public data loads with courses');
  ok(!('applications' in pub.data) && !JSON.stringify(pub.data).includes('private_note'), 'public data contains no inquiries or private notes');
  ok(pub.data.topResults.length === 3 && pub.data.stats.results === 24, 'results: top 3 and 24 certificates');
  for (const page of ['/', '/kurslar', '/natijalar', '/royxatdan-otish', '/kabinet', '/maxfiylik', '/shartlar']) {
    const r = await req(page, { raw: true }); ok(r.status === 200 && (r.headers.get('content-type') || '').includes('text/html'), `page ${page} loads`);
  }
  const nf = await req('/yoq-sahifa', { raw: true }); ok(nf.status === 404, 'unknown page returns 404');
  const adminPage = await req('/admin', { raw: true }); ok((adminPage.headers.get('x-robots-tag') || '').includes('noindex'), 'admin page is marked noindex');
  const robots = await (await req('/robots.txt', { raw: true })).text(); ok(/Disallow: \/admin/.test(robots) && /Disallow: \/api/.test(robots), 'robots.txt blocks /admin and /api');

  console.log('\nRegistration');
  const course = pub.data.courses[0];
  const bad = await req('/api/apply', { method: 'POST', body: { full_name: 'A', phone: '123', course_id: '', consent: false } });
  ok(bad.data.ok === false && bad.data.fields.full_name && bad.data.fields.phone && bad.data.fields.course_id && bad.data.fields.consent, 'invalid form returns field errors');
  const bot = await req('/api/apply', { method: 'POST', body: { website: 'spam', full_name: 'Bot Bot', phone: '+998901112233', course_id: course.id, consent: true } });
  ok(bot.data.ok === false, 'honeypot blocks bots');
  const good = await req('/api/apply', { method: 'POST', body: { full_name: 'Test Talaba', phone: '+998 90 111 22 33', course_id: course.id, contact_method: 'telegram', comment: 'Salom', consent: true } });
  ok(good.data.ok === true && /^BA-\d+$/.test(good.data.applicationId), 'valid inquiry saved without a group (simple form)', JSON.stringify(good.data));
  const dup = await req('/api/apply', { method: 'POST', body: { full_name: 'Test Talaba', phone: '901112233', course_id: course.id, consent: true } });
  ok(dup.data.reason === 'duplicate', 'duplicate inquiry is detected');
  const badMethod = await req('/api/apply', { method: 'POST', body: { full_name: 'Test Ikki', phone: '+998901112244', course_id: course.id, contact_method: 'pigeon', consent: true } });
  ok(badMethod.data.ok === false && badMethod.data.fields.contact_method, 'unknown contact method rejected');

  console.log('\nAdmin security');
  for (const [m, p2] of [['GET', '/api/admin/stats'], ['GET', '/api/admin/applications'], ['GET', '/api/admin/campaigns'], ['GET', '/api/admin/activity'], ['POST', '/api/admin/Course'], ['DELETE', '/api/admin/Course/c1']]) {
    const r = await req(p2, { method: m, body: m === 'POST' ? { title: 'x' } : undefined }); ok(r.status === 401, `${m} ${p2} without login → 401`);
  }
  const noCsrf = await req('/api/admin/login', { method: 'POST', body: { code: ADMIN }, csrf: false });
  ok(noCsrf.status === 403, 'login without CSRF header → 403');
  const wrong = await req('/api/admin/login', { method: 'POST', body: { code: 'nope' } });
  ok(wrong.data.ok === false, 'wrong code rejected');
  const login = await req('/api/admin/login', { method: 'POST', body: { code: ADMIN } });
  const setc = login.headers.get('set-cookie') || '';
  cookie = setc.split(';')[0];
  ok(login.data.ok === true && /HttpOnly/i.test(setc) && /SameSite=Strict/i.test(setc), 'correct code → HttpOnly, SameSite=Strict session cookie');
  const forged = await req('/api/admin/Course', { method: 'POST', body: { title: 'Forged' }, auth: true, csrf: false });
  ok(forged.status === 403, 'logged-in request without CSRF header still rejected');
  const cfgFile = fs.readFileSync(path.join(DATA_DIR, 'config.json'), 'utf8');
  ok(!cfgFile.includes(ADMIN) && !cfgFile.includes(CEO) && /s1\$/.test(cfgFile), 'codes stored only as salted hashes');

  console.log('\nInquiry management');
  let list = (await req('/api/admin/applications', { auth: true })).data;
  const app = list.find((a) => a.application_id === good.data.applicationId);
  ok(app && app.status === 'new' && app.contact_method === 'telegram', 'inquiry appears in admin with contact method');
  const g = (await req('/api/admin/Group', { auth: true })).data.find((x) => x.course_id === course.id);
  const seats0 = Number(g.seats_taken) || 0;
  let u = await req(`/api/admin/Application/${app.id}`, { method: 'PUT', auth: true, body: { status: 'contacted', private_note: 'Faqat admin uchun' } });
  ok(u.data.status === 'contacted' && u.data.private_note === 'Faqat admin uchun', 'status → contacted, private note saved');
  u = await req(`/api/admin/Application/${app.id}`, { method: 'PUT', auth: true, body: { status: 'enrolled', group_id: g.id } });
  const seats1 = Number((await req('/api/admin/Group', { auth: true })).data.find((x) => x.id === g.id).seats_taken);
  ok(u.data.status === 'enrolled' && seats1 === seats0 + 1, 'enrolled → group seat count +1');
  const badStatus = await req(`/api/admin/Application/${app.id}`, { method: 'PUT', auth: true, body: { status: 'hacked' } });
  ok(badStatus.status === 400, 'unknown status rejected');
  const cab = await req('/api/status', { method: 'POST', body: { application_id: good.data.applicationId, phone: '901112233' } });
  ok(cab.data.ok && !JSON.stringify(cab.data).includes('Faqat admin uchun'), 'student cabinet never shows the private note');
  await req('/api/apply', { method: 'POST', body: { full_name: 'Test Talaba', phone: '+998 90 111 22 33', course_id: 'c-none', consent: true } });
  const search = (await req('/api/admin/applications?q=111%2022%2033', { auth: true })).data;
  ok(search.length >= 1 && search.every((a) => a.phone.replace(/\D/g, '').includes('111223')), 'search by phone');
  const filtered = (await req('/api/admin/applications?status=enrolled', { auth: true })).data;
  ok(filtered.length === 1 && filtered[0].id === app.id, 'filter by status');

  console.log('\nCourses');
  const delBlocked = await req(`/api/admin/Course/${course.id}`, { method: 'DELETE', auth: true });
  ok(delBlocked.status === 409, 'course with inquiries cannot be deleted (only switched off)');
  const nc = await req('/api/admin/Course', { method: 'POST', auth: true, body: { title: 'Test kurs', level: 'orta', short_description: 'Qisqa', audience: '9-11-sinf', active: true, featured: true, price_monthly: 500000 } });
  ok(nc.data.id && nc.data.featured === true && nc.data.audience === '9-11-sinf', 'course created with audience/featured');
  await req(`/api/admin/Course/${nc.data.id}`, { method: 'PUT', auth: true, body: { active: false } });
  ok(!(await req('/api/public')).data.courses.some((c) => c.id === nc.data.id), 'inactive course hidden from public site');
  const del = await req(`/api/admin/Course/${nc.data.id}`, { method: 'DELETE', auth: true });
  ok(del.data.ok === true, 'empty course deleted');

  console.log('\nCampaigns & analytics');
  const future = new Date(Date.now() + 5 * 864e5).toISOString(); const past = new Date(Date.now() - 864e5).toISOString();
  const c1 = (await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'Yangi guruhga qabul', cta_text: 'Joy band qilish', cta_url: '/royxatdan-otish', placement: 'top_bar', status: 'active', priority: 5 } })).data;
  const c2 = (await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'Qoralama', placement: 'hero_card', status: 'draft' } })).data;
  const c3 = (await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'Kelajakdagi', placement: 'mid_banner', status: 'active', start_at: future } })).data;
  const c4 = (await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'Eskirgan', placement: 'footer_banner', status: 'active', end_at: past } })).data;
  const evil = await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'XSS', cta_url: 'javascript:alert(1)', placement: 'top_bar', status: 'draft' } });
  ok(evil.data.cta_url === '', 'javascript: links are stripped from campaign CTA');
  const badPl = await req('/api/admin/campaigns', { method: 'POST', auth: true, body: { title: 'x', placement: 'everywhere' } });
  ok(badPl.status === 400, 'unknown placement rejected');
  const live = (await req('/api/public')).data.marketing.campaigns.map((c) => c.id);
  ok(live.includes(c1.id) && !live.includes(c2.id) && !live.includes(c3.id) && !live.includes(c4.id), 'only active, in-date campaigns are public (draft/scheduled/expired hidden)');
  const states = Object.fromEntries((await req('/api/admin/campaigns', { auth: true })).data.map((c) => [c.id, c.state]));
  ok(states[c1.id] === 'active' && states[c2.id] === 'draft' && states[c3.id] === 'scheduled' && states[c4.id] === 'expired', 'campaign states: active / draft / scheduled / expired');
  for (let i = 0; i < 4; i++) await req('/api/ev', { method: 'POST', body: { id: c1.id, t: 'impression' } });
  await req('/api/ev', { method: 'POST', body: { id: c1.id, t: 'click' } });
  const notLive = await req('/api/ev', { method: 'POST', body: { id: c2.id, t: 'impression' } });
  ok(notLive.data.ok === false, 'events for non-live campaigns are ignored');
  const s1 = (await req('/api/admin/campaigns', { auth: true })).data.find((c) => c.id === c1.id);
  ok(s1.impressions === 4 && s1.clicks === 1 && s1.ctr === 25, 'impressions 4, clicks 1, CTR = 25%');
  await req(`/api/admin/campaigns/${c1.id}`, { method: 'PUT', auth: true, body: { status: 'paused' } });
  ok(!(await req('/api/public')).data.marketing.campaigns.some((c) => c.id === c1.id), 'paused campaign disappears from site');
  ok((await req(`/api/admin/campaigns/${c2.id}`, { method: 'DELETE', auth: true })).data.ok, 'campaign deleted');

  console.log('\nDashboard, activity, notifications');
  const st = (await req('/api/admin/stats', { auth: true })).data;
  ok(st.total === 1 && st.enrolled === 1 && st.conversion === 100 && st.perDay.length === 30 && st.coursePopularity[0].count === 1, 'dashboard numbers come from real data (1 inquiry, 1 enrolled, 100%)');
  ok(st.impressions === 4 && st.clicks === 1 && st.ctr === 25, 'dashboard ad totals match campaign stats');
  const act = (await req('/api/admin/activity', { auth: true })).data.map((a) => a.action);
  ok(['login', 'inquiry_new', 'inquiry_status', 'course_create', 'campaign_create', 'campaign_update'].every((x) => act.includes(x)), 'activity log records logins, inquiries, status, course and campaign changes');
  const notes = (await req('/api/admin/notifications', { auth: true })).data;
  ok(Array.isArray(notes) && notes.some((n) => n.type === 'inquiry' || n.type === 'campaign'), 'notification centre returns items');

  console.log('\nUploads');
  const fake = await req('/api/admin/upload', { method: 'POST', auth: true, body: { dataUrl: 'data:image/png;base64,' + Buffer.from('<script>alert(1)</script>').toString('base64') } });
  ok(fake.status === 400, 'non-image bytes rejected even with image/png label');
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const real = await req('/api/admin/upload', { method: 'POST', auth: true, body: { dataUrl: 'data:image/png;base64,' + png } });
  ok(real.data.ok && /\.png$/.test(real.data.url), 'real PNG accepted');
  if (real.data.url) { try { fs.unlinkSync(path.join(ROOT, 'public', real.data.url)); } catch {} }

  console.log('\nBrute force');
  cookie = '';
  let last = null;
  for (let i = 0; i < 11; i++) last = await req('/api/ceo/login', { method: 'POST', body: { code: 'wrong-' + i } });
  ok(last.status === 429, 'after 10 wrong codes further attempts are blocked (429)');

  console.log('\nSecrets in the repository');
  const tracked = execSync('git ls-files', { cwd: ROOT }).toString().split('\n').filter(Boolean).filter((f) => !/\.(jpg|png|webp)$/i.test(f) && f !== 'test/run.js');
  const leaks = tracked.filter((f) => { const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); return /['"]abbos['"]|shohruxman|sb_secret_[A-Za-z0-9]{6}|eyJhbGciOi|(ADMIN_CODE|CEO_PASSWORD)=[ \t]*[^\s#<]/.test(t); });
  ok(leaks.length === 0, 'no codes or keys in tracked files', leaks.join(', '));
  ok(!tracked.includes('.env') && !tracked.includes('data/config.json') && !tracked.includes('data/db.json'), '.env / config.json / db.json are not tracked');
}

main().then(() => {
  console.log(`\n${passed} passed, ${failures.length} failed`);
  if (failures.length) { console.log('Failed:\n - ' + failures.join('\n - ')); process.exit(1); }
}).catch((e) => { console.error(e); process.exit(1); });
