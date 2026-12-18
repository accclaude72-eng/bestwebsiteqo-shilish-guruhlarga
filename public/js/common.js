// Shared helpers for site, admin and CEO pages
const P = {
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
  user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  clipcheck: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  play: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
  beaker: '<path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/>',
  cliplist: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  msg: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
  grad: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  quote: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  cal: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  layout: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  settings: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  lock: '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 9.33-2.5"/>',
  xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  snow: '<path d="M12 2v20"/><path d="m17 5-5 5-5-5"/><path d="m17 19-5-5-5 5"/><path d="M2 12h20"/><path d="m5 7 5 5-5 5"/><path d="m19 7-5 5 5 5"/>',
  atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
};
function ic(name, cls = '') { return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`; }

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (v) => `${String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
const dtf = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', ...o });
const fmtDate = (v) => { if (!v) return '—'; const d = new Date(v); return isNaN(d) ? '—' : dtf({ day: '2-digit', month: '2-digit', year: 'numeric' }).format(d); };
const fmtDateTime = (v) => { if (!v) return '—'; const d = new Date(v); return isNaN(d) ? '—' : dtf({ day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d); };
function maskPhone(v) {
  let t = String(v || '').replace(/\D/g, ''); if (t.startsWith('998')) t = t.slice(3); t = t.slice(0, 9);
  const parts = [t.slice(0, 2), t.slice(2, 5), t.slice(5, 7), t.slice(7, 9)].filter(Boolean);
  return `+998${parts.length ? ' ' + parts.join(' ') : ''}`;
}
const phoneDigits = (v) => { let t = String(v || '').replace(/\D/g, ''); if (t.startsWith('998')) t = t.slice(3); return t; };

const LEVELS = [{ value: 'boshlangich', label: "Boshlang'ich" }, { value: 'orta', label: "O'rta" }, { value: 'milliy_sertifikat', label: 'Milliy sertifikat' }, { value: 'intensiv', label: 'Intensiv' }];
const ENROLL = [{ value: 'open', label: 'Qabul ochiq' }, { value: 'limited', label: 'Joy kam qoldi' }, { value: 'waitlist', label: 'Navbat' }, { value: 'closed', label: 'Qabul yopilgan' }];
const GROUP_STATUS = [{ value: 'open', label: 'Qabul ochiq' }, { value: 'full', label: "To'lgan" }, { value: 'closed', label: 'Yopilgan' }];
const KNOW = [{ value: 'noldan', label: 'Noldan boshlayman' }, { value: 'asoslar', label: 'Asoslarim bor' }, { value: 'yaxshi', label: 'Yaxshi bilaman' }, { value: 'sertifikat', label: 'Sertifikatga tayyorlanaman' }];
// Inquiry pipeline. Old values from the first version are shown with the new names.
const STATUS = { new: 'Yangi', contacted: "Bog'lanildi", consultation: 'Konsultatsiya belgilandi', enrolled: "O'qishga qabul qilindi", not_interested: 'Qiziqmadi', cancelled: 'Bekor qilindi', review: "Bog'lanildi", approved: "O'qishga qabul qilindi", rejected: 'Qiziqmadi' };
const STATUS_ORDER = ['new', 'contacted', 'consultation', 'enrolled', 'not_interested', 'cancelled'];
const STATUS_CLS = { new: 'st-new', contacted: 'st-review', consultation: 'st-consult', enrolled: 'st-approved', not_interested: 'st-rejected', cancelled: 'st-cancel', review: 'st-review', approved: 'st-approved', rejected: 'st-rejected' };
const CONTACT = { phone: "Telefon qo'ng'irog'i", telegram: 'Telegram' };
const PLACEMENTS = { top_bar: "Yuqoridagi e'lon qatori", hero_card: 'Bosh ekrandagi aksiya kartochkasi', between_sections: "Bo'limlar orasida", course_card: 'Kurslar ichidagi aksiya kartochkasi', mid_banner: "Sahifa o'rtasidagi banner", footer_banner: 'Pastki (footer) banner', mobile_sticky: 'Telefonda pastki aksiya tugmasi', popup: 'Qalqib chiquvchi oyna (popup)' };
const CAMPAIGN_STATE = { draft: 'Qoralama', scheduled: 'Rejalashtirilgan', active: 'Faol', paused: "To'xtatilgan", expired: 'Muddati tugagan' };
const PAY = { unpaid: "To'lanmagan", pending: 'Kutilmoqda', paid: "To'langan" };
const EXAM = [{ value: 'milliy_sertifikat', label: 'Milliy sertifikat imtihoni' }, { value: 'sinov_testi', label: 'Sinov testi' }, { value: 'ichki_imtihon', label: 'Ichki imtihon' }];
const labelOf = (list, v) => (list.find((x) => x.value === v) || {}).label;

// ---------- i18n ----------
const I18N = { dict: null, lang: localStorage.getItem('ba-lang') || 'uz' };
async function loadI18n() { try { I18N.dict = await (await fetch('/js/i18n.json')).json(); } catch { I18N.dict = {}; } }
function t(s, vars) {
  let out = s;
  if (I18N.lang !== 'uz' && I18N.dict && I18N.dict[I18N.lang] && I18N.dict[I18N.lang][s]) out = I18N.dict[I18N.lang][s];
  if (vars) for (const k in vars) out = out.replace(`{${k}}`, vars[k]);
  return out;
}

// ---------- api ----------
async function api(url, opts = {}) {
  const res = await fetch(url, { method: opts.method || 'GET', headers: { 'X-BA-Request': '1', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) }, body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'same-origin' });
  let data = null; try { data = await res.json(); } catch {}
  if (res.status === 401 && opts.onUnauthorized) opts.onUnauthorized();
  if (!res.ok && !opts.allowError) { const e = new Error((data && (data.message || data.reason)) || `HTTP ${res.status}`); e.status = res.status; e.data = data; throw e; }
  return data;
}

// ---------- ui ----------
function toast(msg, type = '') {
  let box = $('#toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const el = document.createElement('div'); el.className = `toast ${type}`; el.textContent = msg; box.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}
function openModal(html, { size = '', onClose } = {}) {
  const back = document.createElement('div'); back.className = 'modal-back';
  back.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => { back.remove(); document.removeEventListener('keydown', onKey); onClose && onClose(); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  back.addEventListener('mousedown', (e) => { if (e.target === back) close(); });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(back);
  $$('[data-close]', back).forEach((b) => b.addEventListener('click', close));
  return { el: back.firstElementChild, close };
}
function confirmBox({ title = "O'chirishni tasdiqlang", text = '', ok = "O'chirish" } = {}) {
  return new Promise((resolve) => {
    const m = openModal(`<div style="padding:1.75rem"><div class="ic-box" style="background:#fdecec;color:#c42b2b">${ic('trash', 'icon-lg')}</div>
      <h3 class="h" style="margin-top:1rem;font-size:1.2rem;font-weight:800">${esc(title)}</h3><p class="muted" style="margin-top:.5rem;font-size:.9rem">${esc(text)}</p>
      <div style="display:flex;gap:.5rem;justify-content:flex-end;margin-top:1.5rem"><button class="btn btn-outline btn-sm" data-no>Bekor qilish</button><button class="btn btn-sm" style="background:#c42b2b;color:#fff" data-yes>${esc(ok)}</button></div></div>`, { size: 'sm', onClose: () => resolve(false) });
    $('[data-no]', m.el).onclick = () => m.close();
    $('[data-yes]', m.el).onclick = () => { resolve(true); m.el.parentElement.remove(); };
  });
}
function downloadCsv(filename, rows) {
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
}
function brandHtml(size = '') {
  return `<span class="brand ${size}"><svg viewBox="0 0 32 32" fill="none" stroke="#4671e6" stroke-width="3.6" stroke-linecap="round"><line x1="16" y1="3.5" x2="16" y2="28.5"/><line x1="5.2" y1="22" x2="26.8" y2="10"/><line x1="5.2" y1="10" x2="26.8" y2="22"/></svg><span><span class="b1">BEST</span><span class="b2">the best or nothing</span></span></span>`;
}
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(); const r = new FileReader();
    r.onload = () => {
      img.onload = () => { // shrink large photos before upload
        const max = 1800; let { width: w, height: h } = img;
        if (w <= max && h <= max && file.size < 1.5e6) return resolve(r.result);
        const s = Math.min(max / w, max / h, 1); const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); resolve(c.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = () => resolve(r.result); img.src = r.result;
    };
    r.onerror = reject; r.readAsDataURL(file);
  });
}

// ---------- certificates: thumbnails + full-screen viewer ----------
function thumbOf(url) {
  const u = String(url || '');
  return u.startsWith('/natijalar/') && !u.startsWith('/natijalar/thumb/') ? u.replace('/natijalar/', '/natijalar/thumb/') : u;
}
// items: [{ src, title, sub }]; opens a viewer with arrows, keyboard and swipe support
function openLightbox(items, start = 0, opts = {}) {
  if (!items.length) return;
  let i = Math.max(0, Math.min(start, items.length - 1));
  const box = document.createElement('div'); box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = `<div class="lb-top"><span class="lb-count"></span><div class="lb-actions">${opts.share ? `<button class="lb-btn lb-share" aria-label="Ulashish">${ic('send')}</button>` : ''}<a class="lb-btn" target="_blank" rel="noopener" aria-label="Asl rasmni ochish">${ic('download')}</a><button class="lb-btn" data-x aria-label="Yopish">${ic('x', 'icon-lg')}</button></div></div>
    <button class="lb-nav prev" aria-label="Oldingi">${ic('arrow', 'icon-lg')}</button>
    <figure class="lb-stage"><img alt=""><figcaption><p class="lb-title"></p><p class="lb-sub"></p></figcaption></figure>
    <button class="lb-nav next" aria-label="Keyingi">${ic('arrow', 'icon-lg')}</button>`;
  const img = $('img', box);
  const show = () => {
    const it = items[i];
    img.classList.add('loading'); img.onload = () => img.classList.remove('loading');
    img.src = it.src; img.alt = it.title || '';
    $('.lb-title', box).textContent = it.title || ''; $('.lb-sub', box).textContent = it.sub || '';
    $('.lb-count', box).textContent = `${i + 1} / ${items.length}`;
    $('.lb-actions a', box).href = it.src;
    $('.prev', box).style.visibility = i > 0 ? 'visible' : 'hidden';
    $('.next', box).style.visibility = i < items.length - 1 ? 'visible' : 'hidden';
    [items[i + 1], items[i - 1]].forEach((n) => { if (n) new Image().src = n.src; }); // preload neighbours
  };
  const go = (d) => { const n = i + d; if (n >= 0 && n < items.length) { i = n; show(); } };
  const close = () => { box.remove(); document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  const onKey = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
  $('[data-x]', box).onclick = close;
  if (opts.share) $('.lb-share', box).onclick = () => opts.share(items[i]);
  $('.prev', box).onclick = () => go(-1); $('.next', box).onclick = () => go(1);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lb-stage')) close(); });
  let sx = null;
  box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); sx = null; });
  document.addEventListener('keydown', onKey);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(box); show();
}
