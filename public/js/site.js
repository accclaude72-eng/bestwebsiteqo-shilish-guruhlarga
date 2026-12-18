// Public website: home, /kurslar, /natijalar, /royxatdan-otish, /kabinet
const TEACHER_IMG = 'https://base44.app/api/apps/6b223e6f5b98c6c2fe043c68/files/mp/public/6b223e6f5b98c6c2fe043c68/68fa4243622c19717edc5e44bce290d7_best-academy-teacher.png';
const LAB_IMG = 'https://media.base44.com/images/public/6b2235308bf1005dd1cf6095/a7ad3790c4ea61765654081ae4899cfa_generated_3069d6ae.png';
const SOURCES = ['Instagram', 'Telegram', 'Tanishlar / do\'stlar', 'Instagram yoki Facebook reklamasi', 'Google', 'Maktab / o\'qituvchi', 'Boshqa'];
const NAV = [
  { label: 'Kurslar', href: '/kurslar' }, { label: 'Qanday ishlaydi', href: '/#jarayon' }, { label: 'Ustoz', href: '/#ustoz' },
  { label: 'Natijalar', href: '/natijalar' }, { label: 'Savollar', href: '/#savollar' }, { label: 'Aloqa', href: '/#aloqa' },
];
const EXTRA = { // translations for the student cabinet (new in this version)
  ru: { 'Tungi rejim': 'Тёмная тема', "Yorug' rejim": 'Светлая тема', 'Qor': 'Снег', "Qorni o'chirish": 'Выключить снег', 'Qorni yoqish': 'Включить снег', "Salom! Kimyoni birga o'rganamizmi? 🧪": 'Привет! Изучим химию вместе? 🧪', 'Bilasizmi? Suv molekulasi H₂O — 2 ta vodorod va 1 ta kislorod.': 'Знаете? Молекула воды H₂O — 2 атома водорода и 1 кислорода.', "Natijalar sahifasida o'quvchilarimizning sertifikatlari bor! 🏆": 'На странице результатов — сертификаты наших учеников! 🏆', "Birinchi qadam — ro'yxatdan o'tish. 1 daqiqa vaqt oladi!": 'Первый шаг — запись. Это займёт 1 минуту!', "Oltin belgisi Au — lotincha «aurum» so'zidan. ✨": 'Символ золота Au — от латинского «aurum». ✨', 'Savolingiz bormi? Telegram orqali yozing — ustoz javob beradi.': 'Есть вопрос? Пишите в Telegram — ответит преподаватель.', 'Bum! 💥 Mana bu haqiqiy kimyoviy reaksiya!': 'Бум! 💥 Вот это настоящая химическая реакция!', 'kun': 'дн.', "Qo'ng'iroq": 'Позвонить', 'Biz haqimizda qayerdan eshitdingiz?': 'Откуда вы о нас узнали?', 'Tanlang': 'Выберите', 'Tanishlar / do\'stlar': 'Знакомые / друзья', 'Instagram yoki Facebook reklamasi': 'Реклама в Instagram или Facebook', 'Maktab / o\'qituvchi': 'Школа / учитель', 'Boshqa': 'Другое', 'So\'nggi 7 kunda {n} kishi ariza qoldirdi': 'За последние 7 дней заявку оставили {n} человек', 'kimyodan milliy sertifikat natijalari': 'результаты национального сертификата по химии', 'Ulashish': 'Поделиться', "Sertifikatni ko'rish": 'Посмотреть сертификат', 'ta milliy sertifikat natijasi': 'результатов национального сертификата', 'eng yuqorisi': 'лучший', "Juda ko'p ariza yuborildi. Birozdan so'ng qayta urinib ko'ring yoki Telegram orqali yozing.": 'Отправлено слишком много заявок. Попробуйте позже или напишите в Telegram.', 'Arizangiz holatini tekshiring': 'Проверьте статус заявки', "Ariza raqami va telefon raqamingizni kiriting — ariza holati, to'lov va administrator izohini ko'rasiz.": 'Введите номер заявки и телефон — увидите статус, оплату и комментарий администратора.', 'Tekshirish': 'Проверить', 'Ariza topilmadi. Raqamlarni tekshirib qaytadan urinib ko\'ring.': 'Заявка не найдена. Проверьте данные и попробуйте снова.', 'Mening arizalarim': 'Мои заявки', "E'lonlar": 'Объявления', "Hozircha e'lonlar yo'q.": 'Пока объявлений нет.', 'Yangi ariza': 'Новая заявка', 'Ariza yuborilgan': 'Заявка отправлена', 'Guruh tanlanmagan': 'Группа не выбрана', 'Chiqish': 'Выйти', 'Yangi': 'Новая', "Ko'rib chiqilmoqda": 'На рассмотрении', 'Tasdiqlangan': 'Одобрена', 'Rad etilgan': 'Отклонена', "To'lanmagan": 'Не оплачено', 'Kutilmoqda': 'Ожидается', "To'langan": 'Оплачено', "Ariza holati administrator tomonidan yangilanadi. Savollar bo'lsa, Telegram orqali yozing.": 'Статус заявки обновляет администратор. Вопросы — пишите в Telegram.', "Ariza raqami (ixtiyoriy)": 'Номер заявки (необязательно)' },
  en: { 'Tungi rejim': 'Dark mode', "Yorug' rejim": 'Light mode', 'Qor': 'Snow', "Qorni o'chirish": 'Turn snow off', 'Qorni yoqish': 'Turn snow on', "Salom! Kimyoni birga o'rganamizmi? 🧪": "Hi! Shall we learn chemistry together? 🧪", 'Bilasizmi? Suv molekulasi H₂O — 2 ta vodorod va 1 ta kislorod.': 'Did you know? A water molecule H₂O has 2 hydrogen atoms and 1 oxygen.', "Natijalar sahifasida o'quvchilarimizning sertifikatlari bor! 🏆": "Our students' certificates are on the Results page! 🏆", "Birinchi qadam — ro'yxatdan o'tish. 1 daqiqa vaqt oladi!": 'First step — sign up. It takes 1 minute!', "Oltin belgisi Au — lotincha «aurum» so'zidan. ✨": 'The symbol for gold, Au, comes from Latin «aurum». ✨', 'Savolingiz bormi? Telegram orqali yozing — ustoz javob beradi.': 'Have a question? Write on Telegram — the teacher will answer.', 'Bum! 💥 Mana bu haqiqiy kimyoviy reaksiya!': 'Boom! 💥 Now that is a real chemical reaction!', 'kun': 'd', "Qo'ng'iroq": 'Call', 'Biz haqimizda qayerdan eshitdingiz?': 'How did you hear about us?', 'Tanlang': 'Select', 'Tanishlar / do\'stlar': 'Friends / acquaintances', 'Instagram yoki Facebook reklamasi': 'Instagram or Facebook ad', 'Maktab / o\'qituvchi': 'School / teacher', 'Boshqa': 'Other', 'So\'nggi 7 kunda {n} kishi ariza qoldirdi': '{n} people applied in the last 7 days', 'kimyodan milliy sertifikat natijalari': 'national chemistry certificate results', 'Ulashish': 'Share', "Sertifikatni ko'rish": 'View certificate', 'ta milliy sertifikat natijasi': 'national certificate results', 'eng yuqorisi': 'best', "Juda ko'p ariza yuborildi. Birozdan so'ng qayta urinib ko'ring yoki Telegram orqali yozing.": 'Too many applications sent. Please try again later or write on Telegram.', 'Arizangiz holatini tekshiring': 'Check your application status', "Ariza raqami va telefon raqamingizni kiriting — ariza holati, to'lov va administrator izohini ko'rasiz.": "Enter your application number and phone to see its status, payment and the administrator's note.", 'Tekshirish': 'Check', 'Ariza topilmadi. Raqamlarni tekshirib qaytadan urinib ko\'ring.': 'Application not found. Check the details and try again.', 'Mening arizalarim': 'My applications', "E'lonlar": 'Announcements', "Hozircha e'lonlar yo'q.": 'No announcements yet.', 'Yangi ariza': 'New application', 'Ariza yuborilgan': 'Submitted', 'Guruh tanlanmagan': 'No group selected', 'Chiqish': 'Sign out', 'Yangi': 'New', "Ko'rib chiqilmoqda": 'Under review', 'Tasdiqlangan': 'Approved', 'Rad etilgan': 'Rejected', "To'lanmagan": 'Unpaid', 'Kutilmoqda': 'Pending', "To'langan": 'Paid', "Ariza holati administrator tomonidan yangilanadi. Savollar bo'lsa, Telegram orqali yozing.": 'The administrator updates the status. Questions? Write on Telegram.', "Ariza raqami (ixtiyoriy)": 'Application number (optional)' },
};
let DATA = null;

// ---------------- designs (chosen in the CEO panel) ----------------
const GF = 'https://fonts.googleapis.com/css2?display=swap&family=';
const THEME_INFO = {
  classic: {}, midnight: {}, emerald: {}, royal: {}, graphite: {},
  neon: { dark: true, name: 'Neon laboratoriya', fonts: 'Space+Grotesk:wght@400;500;600;700' },
  daftar: { name: 'Kimyo daftari', fonts: 'Caveat:wght@600;700&family=Nunito:wght@400;600;700;800' },
  brutal: { name: 'Brutalizm', fonts: 'Archivo+Black&family=Space+Grotesk:wght@400;500;600;700' },
  shisha: { name: 'Shisha', fonts: 'Sora:wght@400;500;600;700;800' },
  davriy: { name: 'Davriy jadval', fonts: 'IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;600' },
  oltin: { dark: true, name: 'Oltin premium', fonts: 'Playfair+Display:ital,wght@0,500;0,600;0,700;1,600' },
  quvnoq: { name: 'Quvnoq', fonts: 'Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800' },
};
// Visitor's light/dark choice (moon button). Default follows the device setting.
const isDarkMode = () => { const m = localStorage.getItem('ba-mode'); return m ? m === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); };
const themeIsDark = () => !!(THEME_INFO[document.documentElement.dataset.theme] || {}).dark;
function toggleMode() { localStorage.setItem('ba-mode', isDarkMode() ? 'light' : 'dark'); applyTheme(); renderHeader(); }
const snowAllowed = () => !(MK().fx && MK().fx.snow === false);
const snowOn = () => snowAllowed() && localStorage.getItem('ba-snow') !== 'off';
function toggleSnow() { localStorage.setItem('ba-snow', snowOn() ? 'off' : 'on'); startFx(); renderHeader(); }
function startFx() {
  if (typeof FX === 'undefined') return;
  if (snowOn()) FX.Snow.start(); else FX.Snow.stop();
  if (!(MK().fx && MK().fx.mascot === false)) FX.Mascot.start(); else FX.Mascot.stop();
}
function applyTheme() {
  const q = new URLSearchParams(location.search).get('theme');
  if (q && THEME_INFO[q]) sessionStorage.setItem('ba-preview-theme', q);
  if (q === 'off') sessionStorage.removeItem('ba-preview-theme');
  const preview = sessionStorage.getItem('ba-preview-theme');
  const id = THEME_INFO[preview] ? preview : (THEME_INFO[S().theme] ? S().theme : 'classic');
  const info = THEME_INFO[id];
  const userDark = !info.dark && isDarkMode();
  document.documentElement.dataset.theme = id;
  document.documentElement.classList.toggle('dm', userDark);
  document.documentElement.classList.toggle('dark', !!info.dark || userDark);
  let link = document.getElementById('themeFont');
  if (info.fonts) {
    if (!link) { link = document.createElement('link'); link.id = 'themeFont'; link.rel = 'stylesheet'; document.head.appendChild(link); }
    link.href = GF + info.fonts;
  } else if (link) link.remove();
  document.querySelector('.theme-preview-bar')?.remove();
  if (THEME_INFO[preview]) {
    const bar = document.createElement('div'); bar.className = 'theme-preview-bar';
    bar.innerHTML = `<span>Ko'rinish: <b>${esc(info.name || preview)}</b> (faqat sizga)</span><a href="?theme=off">Yopish</a>`;
    document.body.appendChild(bar);
  }
}
const S = () => (DATA && DATA.settings) || {};
const tgUrl = () => S().telegram_url || 'https://t.me/Hamdamovabbos';

// ---------------- marketing ----------------
const MK = () => (DATA && DATA.marketing) || {};
const promoKey = () => (MK().promo ? MK().promo.text + MK().promo.deadline : '');
let promoTimer = null;
function startPromoTimer(deadline) {
  clearInterval(promoTimer);
  const end = new Date(deadline).getTime();
  const tick = () => {
    const el = $('#promoTimer'); if (!el) return clearInterval(promoTimer);
    const left = end - Date.now();
    if (!(left > 0)) { el.textContent = ''; return clearInterval(promoTimer); }
    const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, sec = Math.floor(left / 1e3) % 60;
    const p2 = (n) => String(n).padStart(2, '0');
    el.innerHTML = `${ic('clock')}${d > 0 ? `${d} ${esc(t('kun'))} ` : ''}${p2(h)}:${p2(m)}:${p2(sec)}`;
  };
  tick(); promoTimer = setInterval(tick, 1000);
}
// Remember ad tags (utm_source / utm_campaign) from the first visit, so the application shows which ad brought the student.
(function captureUtm() {
  const q = new URLSearchParams(location.search);
  const src = q.get('utm_source'); const camp = q.get('utm_campaign'); const med = q.get('utm_medium');
  if (src) sessionStorage.setItem('ba-utm', [src, med, camp].filter(Boolean).join(' / ').slice(0, 100));
})();
// Facebook / Instagram Pixel and Google Analytics, only if their IDs are set in the admin panel.
const track = { lead() {}, page() {} };
function setupTracking() {
  const { fbPixel, gaId } = MK();
  if (fbPixel && !window.fbq) {
    !function (f, b, e, v, n, t2, s2) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t2 = b.createElement(e); t2.async = !0; t2.src = v; s2 = b.getElementsByTagName(e)[0]; s2.parentNode.insertBefore(t2, s2); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', fbPixel);
  }
  if (gaId && !window.gtag) {
    const sc = document.createElement('script'); sc.async = true; sc.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`; document.head.appendChild(sc);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', gaId, { send_page_view: false });
  }
  track.page = () => { if (window.fbq) window.fbq('track', 'PageView'); if (window.gtag) window.gtag('event', 'page_view', { page_path: location.pathname, page_title: document.title }); };
  track.lead = (course) => { if (window.fbq) window.fbq('track', 'Lead', { content_name: course }); if (window.gtag) window.gtag('event', 'generate_lead', { course }); };
}
function renderMobileBar() {
  let bar = $('#mobBar');
  if (!bar) { bar = document.createElement('nav'); bar.id = 'mobBar'; bar.className = 'mob-bar'; bar.setAttribute('aria-label', 'Tezkor aloqa'); document.body.appendChild(bar); }
  const ph = (S().phone || '').replace(/\s/g, '');
  bar.innerHTML = `${ph ? `<a href="tel:${esc(ph)}">${ic('phone')}<span>${esc(t("Qo'ng'iroq"))}</span></a>` : ''}<a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}<span>Telegram</span></a><a class="mob-main" href="/royxatdan-otish">${ic('check')}<span>${esc(t('Yozilish'))}</span></a>`;
  bindLinks(bar);
}

function shareResult(item) {
  const url = `${location.origin}/natijalar`;
  const text = `${item.title.replace(/^#?\d+\.?\s*/, '')} — ${item.sub}. ${S().academy_name || 'Best Academy'}: ${t('kimyodan milliy sertifikat natijalari')}`;
  if (navigator.share) return navigator.share({ title: S().academy_name || 'Best Academy', text, url }).catch(() => {});
  window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

// ---------------- layout ----------------
function renderHeader() {
  const navLinks = NAV.map((n) => `<a href="${n.href}">${esc(t(n.label))}</a>`).join('');
  const lang = `<div class="lang">${[['uz', 'UZ', "O'zbekcha"], ['ru', 'RU', 'Русский'], ['en', 'EN', 'English']].map(([c, s, l]) => `<button type="button" data-lang="${c}" aria-label="${l}" class="${I18N.lang === c ? 'on' : ''}">${s}</button>`).join('')}</div>`;
  const promo = MK().promo && sessionStorage.getItem('ba-promo-closed') !== promoKey() ? MK().promo : null;
  document.body.classList.toggle('has-promo', !!promo);
  $('#header').innerHTML = `${promo ? `<div class="promo"><div class="container promo-in"><span class="promo-dot"></span><p class="promo-text">${esc(promo.text)}</p>${promo.deadline ? `<span class="promo-timer" id="promoTimer"></span>` : ''}${promo.cta ? `<a class="promo-cta" href="${esc(promo.link)}" data-promo>${esc(promo.cta)} →</a>` : ''}<button type="button" class="promo-x" aria-label="Yopish">${ic('x')}</button></div></div>` : ''}<div class="container bar">
    <a href="/" aria-label="${esc(S().academy_name || 'Best Academy')}">${brandHtml()}</a>
    <nav class="nav" aria-label="Asosiy navigatsiya">${navLinks}</nav>
    <div class="header-right">${themeIsDark() ? '' : `<button type="button" class="icon-toggle" id="modeBtn" aria-label="${esc(isDarkMode() ? t('Yorug\' rejim') : t('Tungi rejim'))}" title="${esc(isDarkMode() ? t('Yorug\' rejim') : t('Tungi rejim'))}">${ic(isDarkMode() ? 'sun' : 'moon')}</button>`}${snowAllowed() ? `<button type="button" class="icon-toggle desk-only ${snowOn() ? '' : 'off'}" id="snowBtn" aria-label="${esc(t('Qor'))}" title="${esc(snowOn() ? t('Qorni o\'chirish') : t('Qorni yoqish'))}">${ic('snow')}</button>` : ''}${lang}
      <a class="btn btn-primary desk-only" href="/royxatdan-otish">${esc(t('Guruhga yozilish'))}</a>
      <a class="btn btn-primary btn-sm mob-only" style="height:2.5rem" href="/royxatdan-otish">${esc(t('Yozilish'))}</a>
      <button class="menu-btn mob-only" type="button" aria-label="Menyu" id="menuBtn">${ic('menu', 'icon-lg')}</button>
    </div></div>`;
  $('#sheetRoot').innerHTML = `<div class="sheet-backdrop" data-sheet-close></div><aside class="sheet">
    <button class="icon-btn close" data-sheet-close aria-label="Yopish">${ic('x')}</button>
    <p class="h" style="font-weight:800;font-size:1.1rem">${esc(S().academy_name || 'Best Academy')}</p>
    <nav style="margin-top:1.5rem">${navLinks}</nav>
    ${snowAllowed() ? `<button type="button" class="btn btn-outline btn-block" id="snowBtnM" style="margin-top:1rem">${ic('snow')}${esc(snowOn() ? t('Qorni o\'chirish') : t('Qorni yoqish'))}</button>` : ''}
    <div style="margin-top:1.5rem;border-top:1px solid var(--border);padding-top:1.5rem"><a class="btn btn-primary btn-block" href="/royxatdan-otish">${esc(t('Guruhga yozilish'))}</a></div></aside>`;
  $('#menuBtn').onclick = () => document.body.classList.add('sheet-open');
  if ($('#modeBtn')) $('#modeBtn').onclick = toggleMode;
  if ($('#snowBtn')) $('#snowBtn').onclick = toggleSnow;
  if ($('#snowBtnM')) $('#snowBtnM').onclick = () => { document.body.classList.remove('sheet-open'); toggleSnow(); };
  if (typeof FX !== 'undefined') setTimeout(() => FX.Snow.refresh(), 0);
  if (promo) {
    $('.promo-x').onclick = () => { sessionStorage.setItem('ba-promo-closed', promoKey()); renderHeader(); bindLinks($('#header')); };
    if (promo.deadline) startPromoTimer(promo.deadline);
  }
  $$('[data-sheet-close], .sheet a').forEach((el) => el.addEventListener('click', () => document.body.classList.remove('sheet-open')));
  $$('[data-lang]').forEach((b) => (b.onclick = () => { I18N.lang = b.dataset.lang; localStorage.setItem('ba-lang', I18N.lang); document.documentElement.lang = I18N.lang; renderAll(); }));
}
function renderFooter() {
  const s = S(); const year = new Date().getFullYear();
  $('#footer').innerHTML = `<div class="container"><div class="foot-grid">
    <div>${brandHtml()}<p class="muted" style="margin-top:1.25rem;max-width:20rem;font-size:.875rem">${esc(s.footer_note || "Kimyo fanini tushunarli va tizimli o'rganish uchun o'quv markazi.")}</p>
      <a class="btn btn-primary" style="margin-top:1.5rem" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a></div>
    <div><h4>${esc(t('Sahifalar'))}</h4><ul>${NAV.map((n) => `<li><a href="${n.href}">${esc(t(n.label))}</a></li>`).join('')}</ul></div>
    <div><h4>${esc(t('Kurslar'))}</h4><ul>${(DATA.courses || []).slice(0, 4).map((c) => `<li><a href="/royxatdan-otish?kurs=${c.id}">${esc(c.title)}</a></li>`).join('')}</ul></div>
    <div><h4>${esc(t("Bog'lanish"))}</h4><ul>
      <li><a href="tel:${esc((s.phone || '').replace(/\s/g, ''))}">${ic('phone')}${esc(s.phone || t('Telefon admin panelda kiritiladi'))}</a></li>
      <li><a href="${esc(s.instagram_url || '#')}" target="_blank" rel="noopener noreferrer">${ic('instagram')}Instagram</a></li>
      <li><a href="${esc(s.instagram_teacher_url || '#')}" target="_blank" rel="noopener noreferrer">${ic('instagram')}${esc(t('Ustoz Abbos — Instagram'))}</a></li>
      <li style="display:flex;gap:.5rem">${ic('pin')}<span>${esc(s.address || t('Manzil admin panelda kiritiladi'))}</span></li></ul></div>
  </div><div class="foot-bottom"><p>© ${year} ${esc(s.academy_name || 'Best Academy')}. ${esc(t('Barcha huquqlar himoyalangan.'))}</p>
    <div style="display:flex;gap:1rem"><a href="/kabinet">${esc(t('Kabinet'))}</a><a href="/royxatdan-otish">${esc(t("Ro'yxatdan o'tish"))}</a></div></div></div>`;
  const f = $('#tgFloat'); f.href = tgUrl(); f.setAttribute('aria-label', t("Telegram orqali bog'lanish"));
  f.innerHTML = `<span class="ring">${ic('send')}</span><span class="lbl">${esc(t('Savollaringiz bormi? Telegram'))}</span>`;
}

// ---------------- shared blocks ----------------
function courseCard(c) {
  const seats = Number(c.seats_available || 0);
  return `<div class="card course reveal">
    <div style="display:flex;justify-content:space-between;gap:.5rem;align-items:center"><span class="badge lvl">${esc(t(labelOf(LEVELS, c.level) || c.level || ''))}</span><span class="badge s-${esc(c.enrollment_status || 'closed')}">${esc(t(labelOf(ENROLL, c.enrollment_status) || 'Qabul ochiq'))}</span></div>
    <h3>${esc(c.title)}</h3><p class="sd">${esc(c.short_description || '')}</p>
    <dl><div>${ic('user')}<dd>${esc(c.teacher_name || t('Ustoz belgilanmagan'))}</dd></div><div>${ic('clock')}<dd>${esc(c.duration || '—')}</dd></div><div>${ic('cal')}<dd>${esc(c.schedule || '—')}</dd></div></dl>
    <div class="spacer"></div>
    <div class="foot"><div><p class="price-l">${esc(t('1 oy uchun'))}</p><p class="price">${money(c.price_monthly)}</p></div>
      <span class="seats ${seats > 0 ? '' : 'none'}">${seats > 0 ? esc(t('{n} joy bor', { n: seats })) : esc(t("Joy yo'q"))}</span></div>
    <div class="acts"><button class="btn btn-outline" data-course="${c.id}" type="button">${esc(t('Batafsil'))}</button><a class="btn btn-primary" href="/royxatdan-otish?kurs=${c.id}">${esc(t('Guruhga yozilish'))}</a></div></div>`;
}
function coursesSection(compact) {
  const cs = DATA.courses || [];
  return `<section class="sec" id="kurslar" style="position:relative"><div style="position:absolute;inset:0 0 auto 0;height:18rem;z-index:-1;background:linear-gradient(var(--tint-2),transparent)"></div><div class="container">
    <div class="sec-head-row reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Kurslar'))}</p><h2>${esc(t('Maqsadingizga mos kursni tanlang'))}</h2><p class="d">${esc(t("Kimyoni noldan o'rganishdan milliy sertifikat va imtihonga tayyorgarlikkacha — har bir daraja uchun alohida tizimli dastur."))}</p></div>
    ${compact ? '' : `<a class="link-arrow" href="/kurslar">${esc(t('Barcha kurslar'))}${ic('arrow')}</a>`}</div>
    ${cs.length ? `<div class="grid g2" style="margin-top:3rem">${cs.map(courseCard).join('')}</div>` : `<div class="empty" style="margin-top:3rem"><p class="h" style="font-weight:700">${esc(t("Kurslar tez orada qo'shiladi"))}</p><p class="muted" style="margin-top:.4rem;font-size:.9rem">${esc(t("Hozircha kurslar kiritilmagan. Telegram orqali bog'lanib, guruhlar haqida ma'lumot oling."))}</p></div>`}
  </div></section>`;
}
function openCourse(id) {
  const c = (DATA.courses || []).find((x) => x.id === id); if (!c) return;
  const groups = (DATA.groups || []).filter((g) => g.course_id === c.id);
  const info = [['clock', 'Davomiyligi', c.duration || '—'], ['cal', 'Haftalik jadval', c.schedule || '—'], ['grad', "O'qituvchi", c.teacher_name || '—'], ['users', "Bo'sh joy", t('{n} ta', { n: c.seats_available ?? 0 })]];
  openModal(`<div class="modal-hero"><button class="icon-btn x" data-close aria-label="Yopish">${ic('x')}</button>
    <p class="mono" style="font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--cyan-soft)">${esc(t(labelOf(LEVELS, c.level) || ''))}</p>
    <h2 style="font-size:1.75rem;font-weight:800;margin-top:.5rem">${esc(c.title)}</h2><p style="margin-top:.5rem;color:rgba(255,255,255,.75);font-size:.9rem">${esc(c.short_description || '')}</p></div>
    <div style="padding:1.5rem 2rem 2rem;display:grid;gap:1.5rem">
      ${c.description ? `<p class="muted" style="font-size:.9rem;white-space:pre-line">${esc(c.description)}</p>` : ''}
      <div class="info-grid">${info.map(([i, k, v]) => `<div class="info"><div class="k">${ic(i)}${esc(t(k))}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>
      <div><p class="h" style="font-weight:700;font-size:.9rem">${esc(t('Guruhlar'))}</p>
        ${groups.length ? `<ul style="list-style:none;margin-top:.75rem;display:grid;gap:.5rem">${groups.map((g) => `<li class="card" style="border-radius:1rem;padding:.75rem 1rem;display:flex;justify-content:space-between;gap:.75rem;align-items:center;box-shadow:none"><div><p style="font-weight:600;font-size:.9rem">${esc(g.name)}</p><p class="mono muted" style="font-size:11px">${esc(g.schedule || '')}</p></div><span class="seats">${esc(t('{n} joy', { n: Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0) }))}</span></li>`).join('')}</ul>` : `<p class="muted" style="margin-top:.5rem;font-size:.9rem">${esc(t("Guruhlar admin panelda qo'shiladi."))}</p>`}</div>
      <div style="display:flex;flex-wrap:wrap;gap:.75rem;justify-content:space-between;align-items:center;background:var(--tint-soft);border-radius:1rem;padding:1rem">
        <div><p class="price-l">${esc(t("Oylik to'lov"))}</p><p class="price" style="font-size:1.35rem">${money(c.price_monthly)}</p></div>
        <a class="btn btn-primary" style="height:3rem" href="/royxatdan-otish?kurs=${c.id}">${ic('check')}${esc(t('Guruhga yozilish'))}</a></div></div>`);
  bindLinks($('.modal-back'));
}
function finalCta() {
  return `<section style="padding:0 1rem 2rem"><div class="container reveal" style="padding:0"><div class="final">
    <div class="blob" style="left:-4rem;top:-4rem;background:var(--cyan)"></div><div class="blob" style="right:-2.5rem;bottom:-6rem;background:var(--mint)"></div>
    <div style="position:relative;max-width:42rem;margin:0 auto"><p class="eyebrow">${esc(t('Qabul ochiq'))}</p><h2>${esc(t("Kimyo fanini bugundan boshlab o'rganing!"))}</h2>
    <p style="margin-top:1rem;color:rgba(255,255,255,.75)">${esc(t("O'zingizga mos guruhni tanlang va ro'yxatdan o'ting."))}</p>
    <a class="btn btn-white btn-lg" style="margin-top:2rem;font-weight:700" href="/royxatdan-otish">${esc(t("Hoziroq ro'yxatdan o'tish"))}${ic('arrow', 'icon-lg')}</a></div></div></div></section>`;
}

// ---------------- pages ----------------
function pageHome() {
  const s = S(); const teacher = (DATA.teachers || [])[0] || {};
  const tName = teacher.full_name || 'Abbos Hamdamov'; const tTitle = teacher.title || "Kimyo fani o'qituvchisi";
  const feats = [['pin', 'Oflayn guruhlar'], ['sparkles', 'Interaktiv darslar'], ['chart', 'Test va nazorat'], ['user', 'Individual yondashuv']];
  const steps = [['search', 'Kursni tanlang', "Darajangizga mos kursni tanlang — boshlang'ich, o'rta, sertifikat yoki intensiv."], ['users', "O'zingizga mos guruhni tanlang", "Dars vaqti va jadvali sizga qulay bo'lgan guruhni tanlang."], ['clipcheck', "Ro'yxatdan o'ting va boshlang", 'Arizani yuboring — administrator tasdiqlagach, darslar boshlanadi.']];
  const why = [['workflow', 'Tizimli darslar', "Mavzular ketma-ket, bir-biriga bog'langan holda o'tiladi — bo'shliq qolmaydi."], ['play', 'Tushunarli videodarslar', 'Murakkab mavzular sodda tilda, misollar bilan tushuntiriladi.'], ['beaker', "Amaliy mashg'ulotlar", 'Har mavzu masala va mashqlar bilan mustahkamlanadi.'], ['cliplist', 'Muntazam testlar', 'Bilim darajasi testlar orqali muntazam tekshirib boriladi.'], ['chart', 'Natijalarni kuzatish', "O'quvchi rivoji va o'zlashtirish darajasi kuzatib boriladi."], ['msg', 'Ustoz bilan aloqa', "Savollaringizga ustozning o'zi javob beradi."]];
  const top = DATA.topResults || [];
  const contacts = [['send', 'Telegram', '@' + (tgUrl().split('/').pop() || 'Hamdamovabbos'), tgUrl(), "Telegram orqali bog'lanish"], ['phone', 'Telefon', s.phone || t('Admin panelda kiritiladi'), s.phone ? `tel:${s.phone.replace(/\s/g, '')}` : null, "Qo'ng'iroq qilish"], ['instagram', 'Instagram', '@' + ((s.instagram_url || '').split('instagram.com/')[1] || 'abboshakimovich').split(/[/?]/)[0], s.instagram_url, "Sahifaga o'tish"], ['instagram', 'Ustoz Abbos — Instagram', '@' + ((s.instagram_teacher_url || '').split('instagram.com/')[1] || 'ustoz.abbos').split(/[/?]/)[0], s.instagram_teacher_url, "Sahifaga o'tish"]];
  const parents = [['shield', "Ochiq ma'lumot", "Jadval, davomiylik va oylik to'lov oldindan aniq ko'rsatilgan."], ['msg', 'Bevosita aloqa', "Ustoz bilan to'g'ridan-to'g'ri bog'lanish imkoniyati."], ['heart', "Shaxsiy e'tibor", "Kichik guruhlar — har bir o'quvchi ko'zdan qochmaydi."]];
  return `
  <section class="hero" id="bosh"><div class="hero-bg"><div class="aurora"><i></i><i></i><i></i></div></div><div class="container hero-grid">
    <div>
      <span class="pill reveal"><span class="dot"></span>${esc(t('Guruhlarga qabul ochiq'))}</span>
      <h1 class="reveal">${esc(t('Kimyoni tushunish'))} <span class="grad-text">${esc(t('endi ancha oson!'))}</span></h1>
      <p class="lead reveal">${esc(t('Akademiyamizdagi guruh darslari, tajribali ustozlar va tizimli tayyorgarlik bilan maqsadingizga birgalikda erishing.'))}</p>
      <div class="cta reveal"><a class="btn btn-primary btn-lg" href="/royxatdan-otish">${esc(t('Guruhga yozilish'))}${ic('arrow')}</a><a class="btn btn-outline btn-lg" href="#kurslar">${esc(t("Kurslarni ko'rish"))}</a></div>
      <div class="features reveal">${feats.map(([i, l]) => `<div><span class="ic">${ic(i)}</span>${esc(t(l))}</div>`).join('')}</div>
      ${DATA.stats && DATA.stats.results ? `<a class="proof reveal" href="/natijalar"><span class="proof-ic">${ic('trophy', 'icon-lg')}</span><span><b>${DATA.stats.results}</b> ${esc(t('ta milliy sertifikat natijasi'))}${DATA.stats.best != null ? ` · ${esc(t('eng yuqorisi'))} <b>${DATA.stats.best}%</b>` : ''}</span>${ic('arrow')}</a>` : ''}
    </div>
    <div class="teacher-card reveal">
      <div class="teacher-photo"><img src="${esc(teacher.photo_url || TEACHER_IMG)}" alt="${esc(tName)} — ${esc(tTitle)}"><div class="shade"></div>
        <span class="tag">${ic('users')}${esc(t('Oflayn guruhlar'))}</span>
        <div class="who"><p class="e">${ic('sparkles')}${esc(t('Sizning ustozingiz'))}</p><p class="n">${esc(tName)}</p><p style="opacity:.8;font-size:.9rem">${esc(t(tTitle))}</p></div></div>
      <div class="float-card b"><span class="ic">${ic('award')}</span><p class="t">${esc(t('Milliy sertifikat'))}</p><p class="muted">${esc(t('Test formatiga mos tayyorgarlik'))}</p></div>
      <div class="float-card a"><span class="ic">${ic('grad')}</span><p class="t">${esc(t("Shaxsiy e'tibor"))}</p><p class="muted">${esc(t("Kichik guruhlarda har bir o'quvchiga"))}</p></div>
    </div></div></section>

  <section class="sec" id="jarayon"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Qanday ishlaydi'))}</p><h2>${esc(t('Uch qadamda darslarni boshlang'))}</h2><p class="d">${esc(t("Ortiqcha murakkablik yo'q. Kursni tanlashdan birinchi darsgacha — hammasi sodda va tushunarli."))}</p></div>
    <div class="grid g3" style="margin-top:3rem">${steps.map(([i, ti, tx], n) => `<div class="card step reveal"><div class="top"><span class="ic-box">${ic(i, 'icon-lg')}</span><span class="num">0${n + 1}</span></div><h3>${esc(t(ti))}</h3><p>${esc(t(tx))}</p></div>`).join('')}</div>
  </div></section>

  ${coursesSection(false)}

  ${top.length ? `<section class="sec" style="padding-top:2rem"><div class="container">
    <div class="sec-head-row reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Natijalar'))}</p><h2>${esc(t('Eng yaxshi natijalar'))}</h2></div><a class="link-arrow" href="/natijalar">${esc(t('Barcha natijalar'))}${ic('arrow')}</a></div>
    <div class="grid g3" style="margin-top:2.5rem">${top.map((r, i) => `<div class="card res-card reveal"><button type="button" class="res-img cert" data-top="${i}" aria-label="${esc(r.student_name)} — ${esc(t('Sertifikatni ko\'rish'))}"><img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)}" loading="lazy"><span class="rank r${i + 1}">${ic('trophy')}#${i + 1}</span><span class="zoom-hint">${ic('search')}${esc(t('Sertifikatni ko\'rish'))}</span></button>
      <div class="res-body"><p class="n">${esc(r.student_name)}</p><p class="muted" style="font-size:.8rem">${esc(r.course_name || t('Milliy sertifikat'))}</p>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:.75rem"><span class="h" style="font-size:1.5rem;font-weight:800;color:var(--accent-deep)">${r.percent == null ? '—' : r.percent + '%'}</span><span class="mono muted" style="font-size:.8rem">${r.score ?? '—'}/${r.max_score}</span></div></div></div>`).join('')}</div>
  </div></section>` : ''}

  <section class="sec" id="afzalliklar"><div class="container why-grid">
    <div class="reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Nega biz'))}</p><h2>${esc(t('Natijaga olib boradigan tayyorgarlik'))}</h2><p class="d">${esc(t("Darslar shunchaki o'tilmaydi — har bir mavzu tushunilgunga qadar mashq qilinadi. Kimyo mantiqiy fan, shuning uchun dastur ham mantiqiy tuzilgan."))}</p></div>
      <div class="why-img"><img src="${LAB_IMG}" alt="Laboratoriya jihozlari va molekulalar tasviri" loading="lazy"><div class="cap"><p class="eyebrow" style="font-size:10px">${esc(t('amaliyot + nazariya'))}</p><p class="h" style="font-weight:700;margin-top:.2rem">${esc(t('Har darsda tushunish va mashq qilish'))}</p></div></div></div>
    <div class="grid g2">${why.map(([i, ti, tx]) => `<div class="card feat reveal"><span class="ic-box">${ic(i, 'icon-lg')}</span><h3>${esc(t(ti))}</h3><p>${esc(t(tx))}</p></div>`).join('')}</div>
  </div></section>

  <section class="sec" id="ustoz"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Ustoz'))}</p><h2>${esc(t('Darslarni kim olib boradi'))}</h2><p class="d">${esc(t("Har bir mavzu ustozning o'zi tomonidan tushuntiriladi va savollaringizga bevosita javob beriladi."))}</p></div>
    <div style="margin-top:3rem;display:grid;gap:1.25rem">${(DATA.teachers || []).map((tc) => `<div class="card teach reveal">
      <div class="ph"><img src="${esc(tc.photo_url || TEACHER_IMG)}" alt="${esc(tc.full_name)} — ${esc(tc.title || "kimyo o'qituvchisi")}" loading="lazy"><span class="tag">${ic('sparkles')}${esc(t("Kimyo o'qituvchisi"))}</span></div>
      <div class="bd"><h3>${esc(tc.full_name)}</h3><p style="color:var(--accent);font-weight:600;margin-top:.25rem">${esc(tc.title ? t(tc.title) : '')}</p><p class="muted" style="margin-top:1rem">${esc(tc.bio || '')}</p>
        <dl><div><dt>${esc(t('Mutaxassislik'))}</dt><dd>${esc(tc.specialization || '—')}</dd></div><div><dt>${esc(t('Tajriba'))}</dt><dd>${esc(tc.experience || t("Ma'lumot kiritilmagan"))}</dd></div><div><dt>${esc(t('Dars beradigan kurslar'))}</dt><dd>${esc(tc.courses || '—')}</dd></div></dl>
        <div class="links"><a class="btn btn-primary" href="${esc(tc.telegram_url || tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a><a class="btn btn-outline" href="${esc(tc.instagram_url || s.instagram_teacher_url || '#')}" target="_blank" rel="noopener noreferrer">${ic('instagram')}${esc(t('Ustoz Abbos — Instagram'))}</a></div></div></div>`).join('')}</div>
  </div></section>

  ${(DATA.testimonials || []).length ? `<section class="sec" id="fikrlar"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Fikrlar'))}</p><h2>${esc(t("O'quvchilar fikri"))}</h2></div>
    <div class="grid g3" style="margin-top:3rem">${DATA.testimonials.map((q) => `<figure class="card quote reveal">${q.is_sample ? `<span class="sample">${esc(t('Namuna'))}</span>` : ''}<span style="color:var(--accent)">${ic('quote', 'icon-lg')}</span><blockquote>${esc(q.text)}</blockquote>
      <figcaption>${q.photo_url ? `<img src="${esc(q.photo_url)}" alt="" style="width:2.5rem;height:2.5rem;border-radius:999px;object-fit:cover">` : `<span class="avatar">${esc((q.student_name || '?').trim().charAt(0).toUpperCase())}</span>`}<div><p style="font-weight:600;font-size:.9rem">${esc(q.student_name)}</p><p class="muted" style="font-size:.75rem">${esc(q.course_name || '')}</p></div></figcaption></figure>`).join('')}</div>
  </div></section>` : ''}

  ${(DATA.faqs || []).length ? `<section class="sec" id="savollar"><div class="container faq-grid">
    <div class="reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Savol-javob'))}</p><h2>${esc(t("Ko'p beriladigan savollar"))}</h2><p class="d">${esc(t("Javob topilmadimi? Telegram orqali yozing — ustozning o'zi javob beradi."))}</p></div><a class="btn btn-outline" style="margin-top:1.5rem" href="/royxatdan-otish">${esc(t("Ro'yxatdan o'tish"))}</a></div>
    <div class="reveal">${(DATA.faqs || []).length ? `<div class="acc">${DATA.faqs.map((f) => `<div class="acc-item"><button type="button">${esc(f.question)}${ic('down')}</button><div class="ans">${esc(f.answer)}</div></div>`).join('')}</div>` : ''}</div>
  </div></section>` : ''}

  <section class="sec" id="aloqa"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Aloqa'))}</p><h2>${esc(t("Savolingiz bormi? Bog'laning"))}</h2><p class="d">${esc(t("Kurs, guruh va to'lov bo'yicha savollaringizga tez javob beramiz."))}</p></div>
    <div class="grid g4" style="margin-top:3rem">${contacts.map(([i, ti, v, href, cta]) => `<div class="card contact-card reveal"><span class="ic-box">${ic(i, 'icon-lg')}</span><p class="muted" style="margin-top:1rem;font-size:.85rem">${esc(t(ti))}</p><p class="v">${esc(v)}</p>${href ? `<a class="go" href="${esc(href)}" ${href.startsWith('tel:') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${esc(t(cta))} →</a>` : `<span class="go muted">${esc(t('Tez orada'))}</span>`}</div>`).join('')}</div>
    <div class="card addr reveal"><div style="display:flex;gap:1rem;align-items:center"><span class="ic-box">${ic('pin', 'icon-lg')}</span><div><p class="muted" style="font-size:.85rem">${esc(t('Manzil'))}</p><p style="font-weight:600">${esc(s.address || t('Manzil admin panelda kiritiladi'))}</p></div></div>
      <a class="btn btn-primary" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a></div>
  </div></section>

  <section style="padding:0 0 5rem"><div class="container"><div class="parents reveal">
    <div><p class="eyebrow">${esc(t('Ota-onalar uchun'))}</p><h2 style="font-size:clamp(1.7rem,3vw,2.25rem);font-weight:800;margin-top:.75rem;line-height:1.2">${esc(t("Qarorni birgalikda qabul qilish oson bo'lsin"))}</h2><p class="muted" style="margin-top:1rem">${esc(t("Kurs shartlari, dars jadvali va ustoz bilan aloqa — hammasi ochiq. Savollaringizni to'g'ridan-to'g'ri yozishingiz mumkin."))}</p></div>
    <div style="display:grid;gap:.75rem">${parents.map(([i, ti, tx]) => `<div class="it"><span class="ic-box" style="width:2.5rem;height:2.5rem">${ic(i)}</span><div><p class="h" style="font-weight:700">${esc(t(ti))}</p><p class="muted" style="font-size:.875rem">${esc(t(tx))}</p></div></div>`).join('')}</div>
  </div></div></section>
  ${finalCta()}`;
}

function pageCourses() {
  const groups = DATA.groups || [];
  return `<section class="page-head"><div class="hero-bg"></div><div class="container reveal"><p class="eyebrow">${esc(t('Kurslar'))}</p><h1>${esc(t('Kurslar va guruhlar'))}</h1><p>${esc(t("Har bir kurs alohida daraja uchun tuzilgan. Guruhlarni solishtiring va o'zingizga qulay vaqtni tanlang."))}</p></div></section>
  ${coursesSection(true)}
  <section class="sec" style="padding-top:1rem"><div class="container">
    <div class="sec-head reveal"><h2 style="font-size:1.75rem">${esc(t('Guruhlar jadvali'))}</h2><p class="d">${esc(t("Bo'sh joylar soni real vaqtda admin panelda yangilanadi."))}</p></div>
    <div class="card table-wrap reveal" style="margin-top:2rem"><table class="t"><thead><tr><th>${esc(t('Guruh'))}</th><th>${esc(t('Kurs'))}</th><th>${esc(t('Jadval'))}</th><th>${esc(t('Joylar'))}</th><th></th></tr></thead><tbody>
      ${groups.length ? groups.map((g) => `<tr><td style="font-weight:600">${esc(g.name)}</td><td class="muted">${esc(g.course_name || '—')}</td><td><span style="display:inline-flex;gap:.4rem;align-items:center">${ic('cal')}${esc(g.schedule || '—')}</span></td><td><span style="display:inline-flex;gap:.4rem;align-items:center">${ic('users')}${Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0)} / ${g.seats_total || 0}</span></td><td style="text-align:right">${g.status === 'closed' ? `<span class="badge s-closed">${esc(t('Yopilgan'))}</span>` : `<a class="btn btn-primary btn-sm" href="/royxatdan-otish?kurs=${g.course_id}&guruh=${g.id}">${esc(t('Yozilish'))}</a>`}</td></tr>`).join('') : `<tr><td colspan="5" class="muted" style="text-align:center;padding:2rem">${esc(t('Guruhlar hozircha kiritilmagan.'))}</td></tr>`}
    </tbody></table></div></div></section>
  ${finalCta()}`;
}

let RES_STATE = { filter: 'all', q: '' };
async function pageResults() {
  const results = await api('/api/results');
  const pcts = results.map((r) => r.percent).filter((x) => x != null);
  const best = pcts.length ? Math.max(...pcts) : null; const avg = pcts.length ? Math.round((pcts.reduce((a, b) => a + b, 0) / pcts.length) * 10) / 10 : null;
  const s = S();
  setTimeout(() => {
    const draw = () => {
      const q = RES_STATE.q.trim().toLowerCase();
      const list = results.map((r, i) => ({ ...r, rank: i + 1 })).filter((r) => (RES_STATE.filter === 'all' || r.exam_type === RES_STATE.filter) && (!q || [r.student_name, r.course_name].some((x) => String(x || '').toLowerCase().includes(q))));
      $('#resGrid').innerHTML = list.length ? list.map((r) => `<article class="card res-card" style="overflow:hidden">
        <button type="button" class="res-img cert" data-lb="${r.id}" aria-label="${esc(r.student_name)} — ${esc(t('Sertifikatni ko\'rish'))}"><img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)}" loading="lazy"><span class="rank ${r.rank <= 3 ? 'r' + r.rank : ''}">${r.rank}</span>${r.percent != null ? `<span class="pct">${r.percent}%</span>` : ''}${r.grade ? `<span class="grade">${esc(r.grade)}</span>` : ''}<span class="zoom-hint">${ic('search')}${esc(t('Sertifikatni ko\'rish'))}</span></button>
        <div class="res-body"><p class="n">${esc(r.student_name)}</p><p class="muted" style="font-size:.8rem">${esc(t(labelOf(EXAM, r.exam_type) || 'Milliy sertifikat imtihoni'))}</p>
          ${r.percent != null ? `<div class="pbar"><div style="width:${Math.min(100, r.percent)}%"></div></div><p class="mono muted" style="font-size:.72rem;margin-top:.4rem">${r.score}${r.max_score ? ' / ' + r.max_score : ''} · ${esc(t('Maksimal ballga nisbatan'))}</p>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem;font-size:.75rem" class="muted"><span style="display:inline-flex;gap:.3rem;align-items:center">${ic('cal')}${fmtDate(r.exam_date)}</span>${r.course_name ? `<span class="badge lvl" style="font-size:9px">${esc(r.course_name)}</span>` : ''}</div>
          ${r.note ? `<p class="muted" style="font-size:.8rem;margin-top:.5rem">${esc(r.note)}</p>` : ''}
          ${r.rank <= 3 ? `<p style="margin-top:.6rem;font-size:.75rem;font-weight:700;color:#a5610a;display:flex;gap:.3rem;align-items:center">${ic('award')}${esc(t('Eng yuqori natija'))}</p>` : ''}</div></article>`).join('')
        : `<div class="empty" style="grid-column:1/-1"><p class="h" style="font-weight:700">${esc(t('Natija topilmadi'))}</p><p class="muted" style="font-size:.9rem;margin-top:.3rem">${esc(t("Filtrlarni o'zgartirib ko'ring yoki boshqa ismni kiriting."))}</p></div>`;
      const items = list.map((r) => ({ src: r.image_url, title: `${r.rank}. ${r.student_name}`, sub: [r.score != null ? `${r.score}${r.max_score ? ' / ' + r.max_score : ''}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || '', fmtDate(r.exam_date)].filter(Boolean).join(' · ') }));
      $$('[data-lb]').forEach((b) => (b.onclick = () => openLightbox(items, list.findIndex((r) => r.id === b.dataset.lb), { share: shareResult })));
    };
    const inp = $('#resQ'); if (inp) { inp.value = RES_STATE.q; inp.oninput = () => { RES_STATE.q = inp.value; draw(); }; }
    $$('[data-ef]').forEach((b) => (b.onclick = () => { RES_STATE.filter = b.dataset.ef; $$('[data-ef]').forEach((x) => x.classList.toggle('on', x === b)); draw(); }));
    if ($('#resGrid')) draw();
  });
  return `<section class="page-head"><div class="hero-bg"></div><div class="container reveal"><p class="eyebrow">${esc(t('Natijalar'))}</p><h1>${esc(t('Sertifikat natijalari'))}</h1><p>${esc(t("O'quvchilarimizning milliy sertifikatdan erishgan natijalari."))}</p></div></section>
  <section style="padding-bottom:4rem"><div class="container">
    ${results.length === 0 ? `<div class="empty">${ic('award', 'icon-lg')}<p style="margin-top:.5rem">${esc(t('Hozircha natijalar yuklanmagan.'))}</p></div>` : `
    <div class="stat-tiles">${[['trophy', 'Jami natijalar', results.length, 'var(--tint-soft)'], ['trend', 'Eng yuqori natija', best == null ? '—' : best + '%', '#e8fbf3'], ['trend', "O'rtacha natija", avg == null ? '—' : avg + '%', 'var(--tint)']].map(([i, l, v, bg]) => `<div class="card stat-tile"><span class="ic-box" style="background:${bg}">${ic(i, 'icon-lg')}</span><div><p class="v">${v}</p><p class="muted" style="font-size:.8rem">${esc(t(l))}</p></div></div>`).join('')}</div>
    <div class="card" style="margin-top:1rem;padding:1rem 1.25rem"><p class="h" style="font-weight:700">${esc(t('Reyting'))}</p><p class="muted" style="font-size:.85rem">${esc(t("Natijalar maksimal ballga nisbatan foiz bo'yicha saralanadi — eng yuqori natija birinchi o'rinda turadi."))}</p></div>
    <div style="display:flex;flex-wrap:wrap;gap:.75rem;justify-content:space-between;align-items:center;margin:1.5rem 0">
      <div class="search" style="flex:1;min-width:15rem;max-width:24rem">${ic('search')}<input class="in" id="resQ" placeholder="${esc(t("O'quvchi yoki kursni qidiring"))}"></div>
      <div class="chips">${[{ value: 'all', label: 'Barchasi' }, ...EXAM].map((e) => `<button class="chip ${RES_STATE.filter === e.value ? 'on' : ''}" data-ef="${e.value}" type="button">${esc(t(e.label))}</button>`).join('')}</div></div>
    <div class="grid g3" id="resGrid"></div>`}
    <div class="card" style="margin-top:2rem;padding:1.25rem;display:flex;flex-wrap:wrap;gap:1rem;justify-content:space-between;align-items:center">
      <div style="display:flex;gap:.75rem;align-items:center"><span class="ic-box">${ic('award', 'icon-lg')}</span><p class="muted" style="font-size:.875rem;max-width:36rem">${esc(t("Natijalar admin panel orqali rasm ko'rinishida yuklanadi. Savol bo'lsa, akademiya bilan bog'laning."))}</p></div>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem">${s.phone ? `<a class="btn btn-outline" href="tel:${esc(s.phone.replace(/\s/g, ''))}">${ic('phone')}${esc(s.phone)}</a>` : ''}<a class="btn btn-primary" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a></div></div>
  </div></section>`;
}

function pageRegister() {
  const params = new URLSearchParams(location.search);
  const minis = [['clock', '1 daqiqada', "Forma qisqa — faqat kerakli ma'lumotlar so'raladi."], ['users', 'Kichik guruhlar', "Har bir o'quvchiga ustozning e'tibori yetadi."], ['badge', 'Aniq javob', "Administrator tasdiqlash uchun o'zi bog'lanadi."], ['msg', 'Savollar?', 'Telegram orqali tez javob olasiz.']];
  setTimeout(() => setupForm(params.get('kurs') || '', params.get('guruh') || ''));
  return `<section class="page-head" style="padding-bottom:5rem"><div class="hero-bg"></div><div class="container reg-grid">
    <div class="reveal"><p class="eyebrow">${esc(t("Ro'yxatdan o'tish"))}</p><h1>${esc(t('Guruhga yozilish'))}</h1><p>${esc(t("Formani to'ldiring — arizangiz to'g'ridan-to'g'ri akademiya ma'lumotlar bazasiga tushadi. Administrator tasdiqlagach, guruh va dars jadvali haqida bog'lanadi."))}</p>
      <div class="mini-feats">${minis.map(([i, ti, tx]) => `<div><span class="ic-box" style="width:2.25rem;height:2.25rem">${ic(i)}</span><p class="t">${esc(t(ti))}</p><p class="x">${esc(t(tx))}</p></div>`).join('')}</div>
      <div class="card" style="margin-top:1rem;padding:1.25rem"><p class="h" style="font-weight:700">${esc(t('Ota-onalar uchun'))}</p><p class="muted" style="font-size:.85rem;margin-top:.3rem">${esc(t("Dars jadvali, oylik to'lov va ustoz bilan bevosita aloqa — hammasi ochiq. Savollaringizni to'g'ridan-to'g'ri ustozga yuborishingiz mumkin."))}</p><a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:.75rem;font-weight:600;color:var(--accent);font-size:.875rem">${esc(t("Telegram orqali bog'lanish"))} →</a></div></div>
    <div class="reveal">${MK().weekSignups >= 3 ? `<p class="live-proof"><span class="dot"></span>${esc(t('So\'nggi 7 kunda {n} kishi ariza qoldirdi', { n: MK().weekSignups }))}</p>` : ''}<div class="card" style="padding:1.75rem;border-radius:2rem" id="regBox"></div></div>
  </div></section>`;
}
function setupForm(defCourse, defGroup) {
  const box = $('#regBox'); if (!box) return;
  const courses = DATA.courses || []; const groups = DATA.groups || [];
  const state = { source: '', full_name: '', phone: '+998 ', course_id: courses.some((c) => c.id === defCourse) ? defCourse : '', group_id: '', level: '', age: '', school: '', comment: '', consent: false };
  if (defGroup && groups.some((g) => g.id === defGroup && g.course_id === state.course_id)) state.group_id = defGroup;
  const avail = () => groups.filter((g) => g.course_id === state.course_id && g.status !== 'closed');
  const errMsg = (k, errs) => (errs[k] ? `<p class="ferr">${ic('alert')}${esc(errs[k])}</p>` : '');
  function draw(errs = {}, general = '', busy = false) {
    const ag = avail();
    box.innerHTML = `<form class="form" novalidate>
      <div><label class="l" for="full_name">${esc(t('Ism va familiya'))} <span class="req">*</span></label><input class="in ${errs.full_name ? 'err' : ''}" id="full_name" name="full_name" autocomplete="name" placeholder="${esc(t('Masalan: Ali Valiyev'))}" value="${esc(state.full_name)}">${errMsg('full_name', errs)}</div>
      <div><label class="l" for="phone">${esc(t('Telefon raqam'))} <span class="req">*</span></label><input class="in ${errs.phone ? 'err' : ''}" id="phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" value="${esc(state.phone)}">${errMsg('phone', errs)}</div>
      <div class="row2"><div><label class="l" for="course_id">${esc(t('Kurs'))} <span class="req">*</span></label><select class="in ${errs.course_id ? 'err' : ''}" id="course_id" name="course_id"><option value="">${esc(t('Kursni tanlang'))}</option>${courses.map((c) => `<option value="${c.id}" ${c.id === state.course_id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</select>${errMsg('course_id', errs)}</div>
        <div><label class="l" for="group_id">${esc(t('Guruh'))} <span class="req">*</span></label><select class="in ${errs.group_id ? 'err' : ''}" id="group_id" name="group_id" ${!state.course_id || !ag.length ? 'disabled' : ''}><option value="">${esc(state.course_id ? t('Guruhni tanlang') : t('Avval kursni tanlang'))}</option>${ag.map((g) => `<option value="${g.id}" ${g.id === state.group_id ? 'selected' : ''}>${esc(g.name)} · ${esc(g.schedule || '')} · ${Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0)}</option>`).join('')}</select>${errMsg('group_id', errs)}${state.course_id && !ag.length ? `<p class="hint">${esc(t('Bu kurs uchun guruhlar hozircha kiritilmagan.'))}</p>` : ''}</div></div>
      <div class="row2"><div><label class="l" for="level">${esc(t('Bilim darajasi'))} <span class="req">*</span></label><select class="in ${errs.level ? 'err' : ''}" id="level" name="level"><option value="">${esc(t('Darajani tanlang'))}</option>${KNOW.map((k) => `<option value="${k.value}" ${k.value === state.level ? 'selected' : ''}>${esc(t(k.label))}</option>`).join('')}</select>${errMsg('level', errs)}</div>
        <div><label class="l" for="age">${esc(t('Yosh'))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></label><input class="in ${errs.age ? 'err' : ''}" id="age" name="age" inputmode="numeric" placeholder="${esc(t('Masalan: 17'))}" value="${esc(state.age)}">${errMsg('age', errs)}</div></div>
      <div><label class="l" for="source">${esc(t('Biz haqimizda qayerdan eshitdingiz?'))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></label><select class="in" id="source" name="source"><option value="">${esc(t('Tanlang'))}</option>${SOURCES.map((x) => `<option value="${esc(x)}" ${state.source === x ? 'selected' : ''}>${esc(t(x))}</option>`).join('')}</select></div>
      <div><label class="l" for="school">${esc(t('Maktab yoki universitet'))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></label><input class="in" id="school" name="school" placeholder="${esc(t('Masalan: 12-maktab, 11-sinf'))}" value="${esc(state.school)}"></div>
      <div><label class="l" for="comment">${esc(t("Qo'shimcha izoh"))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></label><textarea class="in" id="comment" name="comment" rows="3" placeholder="${esc(t("Qulay dars vaqti yoki qo'shimcha savolingiz"))}">${esc(state.comment)}</textarea></div>
      <div class="hp" aria-hidden="true"><label>Website<input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
      <div><label class="check"><input type="checkbox" id="consent" ${state.consent ? 'checked' : ''}><span>${esc(t("Shaxsiy ma'lumotlarim administrator bilan bog'lanish uchun qayta ishlanishiga roziman."))}</span></label>${errMsg('consent', errs)}</div>
      ${general ? `<div class="alert">${ic('alert')}<p>${esc(general)}</p></div>` : ''}
      <button class="btn btn-primary btn-lg btn-block" type="submit" ${busy ? 'disabled' : ''}>${busy ? `${ic('loader', 'spin')}${esc(t('Yuborilmoqda...'))}` : `${ic('check')}${esc(t('Arizani yuborish'))}`}</button>
      <p class="muted" style="font-size:.78rem;text-align:center">${esc(t("Arizani yuborish orqali siz hech qanday to'lov qilmaysiz. Administrator tasdiqlagach bog'lanadi."))}</p></form>`;
    const f = $('form', box);
    ['full_name', 'school', 'comment'].forEach((k) => ($('#' + k, f).oninput = (e) => (state[k] = e.target.value)));
    $('#phone', f).oninput = (e) => { state.phone = maskPhone(e.target.value); e.target.value = state.phone; };
    $('#age', f).oninput = (e) => { state.age = e.target.value.replace(/\D/g, '').slice(0, 2); e.target.value = state.age; };
    $('#course_id', f).onchange = (e) => { state.course_id = e.target.value; state.group_id = ''; draw(); };
    $('#group_id', f).onchange = (e) => (state.group_id = e.target.value);
    $('#level', f).onchange = (e) => (state.level = e.target.value);
    $('#source', f).onchange = (e) => (state.source = e.target.value);
    $('#consent', f).onchange = (e) => (state.consent = e.target.checked);
    f.onsubmit = async (e) => {
      e.preventDefault();
      const errs = {};
      if (state.full_name.trim().length < 3) errs.full_name = t("Ism va familiyani to'liq kiriting.");
      if (phoneDigits(state.phone).length !== 9) errs.phone = t("Telefon raqam +998 XX XXX XX XX ko'rinishida bo'lishi kerak.");
      if (!state.course_id) errs.course_id = t('Kursni tanlang.');
      if (!state.group_id) errs.group_id = t('Guruhni tanlang.');
      if (!state.level) errs.level = t('Bilim darajasini tanlang.');
      if (state.age && (Number(state.age) < 6 || Number(state.age) > 99)) errs.age = t("Yoshni to'g'ri kiriting.");
      if (!state.consent) errs.consent = t("Ma'lumotlarni qayta ishlashga rozilik bering.");
      if (Object.keys(errs).length) return draw(errs);
      draw({}, '', true);
      try {
        const r = await api('/api/apply', { method: 'POST', body: { ...state, utm: sessionStorage.getItem('ba-utm') || '', website: ($('#website') || {}).value || '', full_name: state.full_name.trim(), age: state.age ? Number(state.age) : null, consent: true } });
        if (r && r.reason === 'too_many') return draw({}, t("Juda ko'p ariza yuborildi. Birozdan so'ng qayta urinib ko'ring yoki Telegram orqali yozing."));
        if (r && r.ok) { track.lead((DATA.courses.find((c) => c.id === state.course_id) || {}).title || ''); return success(r.applicationId); }
        if (r && r.reason === 'duplicate') return draw({}, t("Siz bu kursga allaqachon ariza topshirgansiz ({id}). Administrator tez orada bog'lanadi.", { id: r.applicationId }));
        if (r && (r.reason === 'group_missing' || r.reason === 'course_missing')) return draw({}, t("Tanlangan kurs yoki guruh topilmadi. Sahifani yangilab, qaytadan urinib ko'ring."));
        if (r && r.fields) { const tr = {}; for (const k in r.fields) tr[k] = t(r.fields[k]); return draw(tr); }
        draw({}, t("Arizani yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring."));
      } catch { draw({}, t('Internet aloqasi uzildi. Arizani qaytadan yuborishga harakat qiling.')); }
    };
  }
  function success(id) {
    localStorage.setItem('ba-last-app', JSON.stringify({ id, phone: state.phone }));
    box.innerHTML = `<div class="success"><span class="big">${ic('checkc', 'icon-lg')}</span><h3 class="h" style="margin-top:1.25rem;font-size:1.35rem;font-weight:800">${esc(t('Tabriklaymiz! Arizangiz muvaffaqiyatli yuborildi.'))}</h3><p class="muted" style="margin-top:.5rem">${esc(t("Tez orada administrator siz bilan bog'lanadi."))}</p>
      <div style="margin-top:1.5rem;background:var(--tint-soft);border:1px solid var(--border);border-radius:1.25rem;padding:1.25rem"><p class="price-l">${esc(t('Ariza raqami'))}</p><div class="appid"><span>${esc(id)}</span><button class="icon-btn" type="button" id="copyId" aria-label="${esc(t('Ariza raqami'))}">${ic('copy')}</button></div><p class="muted" style="font-size:.8rem;margin-top:.4rem" id="copyMsg">${esc(t("Bu raqamni saqlab qo'ying — u orqali arizangizni tekshirish mumkin."))}</p></div>
      <div style="display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;margin-top:1.5rem"><a class="btn btn-primary" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a><button class="btn btn-outline" type="button" id="again">${esc(t('Yana ariza topshirish'))}</button></div>
      <p class="muted" style="font-size:.85rem;margin-top:1.25rem">${esc(t('Kabinetingiz bormi?'))} <a href="/kabinet" style="color:var(--accent);font-weight:600">${esc(t("Arizalar holatini ko'rish"))}</a></p></div>`;
    $('#copyId').onclick = async () => { try { await navigator.clipboard.writeText(id); $('#copyMsg').textContent = t('Nusxalandi!'); setTimeout(() => ($('#copyMsg').textContent = t("Bu raqamni saqlab qo'ying — u orqali arizangizni tekshirish mumkin.")), 2000); } catch {} };
    $('#again').onclick = () => { Object.assign(state, { full_name: '', phone: '+998 ', course_id: '', group_id: '', level: '', age: '', school: '', comment: '', consent: false }); draw(); };
    bindLinks(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (typeof FX !== 'undefined') setTimeout(() => FX.sparks($('.success .big', box), 36), 350);
  }
  draw();
}

function pageCabinet() {
  const last = JSON.parse(localStorage.getItem('ba-last-app') || 'null');
  setTimeout(() => {
    const f = $('#cabForm'); if (!f) return;
    f.onsubmit = async (e) => {
      e.preventDefault(); const btn = $('button', f); btn.disabled = true;
      try {
        const r = await api('/api/status', { method: 'POST', body: { application_id: $('#cabId').value, phone: $('#cabPhone').value } });
        if (!r.ok) { $('#cabErr').innerHTML = `<div class="alert" style="margin-top:1rem">${ic('alert')}<p>${esc(t("Ariza topilmadi. Raqamlarni tekshirib qaytadan urinib ko'ring."))}</p></div>`; return; }
        localStorage.setItem('ba-last-app', JSON.stringify({ id: $('#cabId').value, phone: $('#cabPhone').value }));
        showCabinet(r);
      } finally { btn.disabled = false; }
    };
    $('#cabPhone').oninput = (e) => (e.target.value = maskPhone(e.target.value));
    if (last && last.phone) f.requestSubmit();
  });
  return `<section class="page-head" style="padding-bottom:5rem"><div class="hero-bg"></div><div class="container" id="cabRoot">
    <div style="max-width:30rem;margin:0 auto" class="card" ><div style="padding:2rem">
      <span class="ic-box">${ic('atom', 'icon-lg')}</span><h1 style="font-size:1.6rem;margin-top:1rem">${esc(t('Arizangiz holatini tekshiring'))}</h1>
      <p style="font-size:.9rem">${esc(t("Ariza raqami va telefon raqamingizni kiriting — ariza holati, to'lov va administrator izohini ko'rasiz."))}</p>
      <form class="form" id="cabForm" style="margin-top:1.5rem"><div><label class="l" for="cabId">${esc(t('Ariza raqami (ixtiyoriy)'))}</label><input class="in mono" id="cabId" placeholder="BA-100001" value="${esc(last?.id || '')}"></div>
        <div><label class="l" for="cabPhone">${esc(t('Telefon raqam'))} <span class="req">*</span></label><input class="in" id="cabPhone" inputmode="tel" placeholder="+998 90 123 45 67" value="${esc(last?.phone || '+998 ')}" required></div>
        <button class="btn btn-primary btn-block" style="height:3rem" type="submit">${ic('search')}${esc(t('Tekshirish'))}</button></form><div id="cabErr"></div>
    </div></div></div></section>`;
}
function showCabinet(r) {
  const a0 = r.applications[0];
  $('#cabRoot').innerHTML = `<div style="display:grid;gap:1.25rem" class="reg-grid">
    <div style="display:grid;gap:1rem;align-content:start">
      <div class="card" style="padding:1.5rem"><span class="ic-box">${ic('user', 'icon-lg')}</span><p class="h" style="font-weight:800;font-size:1.15rem;margin-top:1rem">${esc(a0.full_name)}</p><p class="muted" style="font-size:.8rem">${esc(t('Shaxsiy kabinet'))}</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:.75rem;padding:0" id="cabOut">${ic('logout')}${esc(t('Chiqish'))}</button></div>
      <div class="card" style="padding:1.5rem"><p class="h" style="font-weight:700;display:flex;gap:.5rem;align-items:center"><span style="color:var(--accent)">${ic('mega')}</span>${esc(t("E'lonlar"))}</p>
        <div style="display:grid;gap:.75rem;margin-top:.75rem">${r.announcements.length ? r.announcements.map((n) => `<div style="background:var(--tint-soft);border-radius:1rem;padding:1rem"><p style="font-weight:600;font-size:.9rem">${esc(n.title)}</p><p class="muted" style="font-size:.8rem;margin-top:.25rem;white-space:pre-line">${esc(n.body)}</p><p class="mono muted" style="font-size:10px;margin-top:.5rem">${fmtDateTime(n.created_date)}</p></div>`).join('') : `<p class="muted" style="font-size:.8rem">${esc(t("Hozircha e'lonlar yo'q."))}</p>`}</div></div>
      <div class="card" style="padding:1.5rem"><p class="h" style="font-weight:700">${esc(t("Bog'lanish"))}</p><a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer" style="display:flex;gap:.5rem;align-items:center;margin-top:.75rem;color:var(--accent);font-weight:600;font-size:.9rem">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a>${S().phone ? `<a class="muted" style="display:block;margin-top:.4rem;font-size:.9rem" href="tel:${esc(S().phone.replace(/\s/g, ''))}">${esc(S().phone)}</a>` : ''}</div>
    </div>
    <div><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:1.35rem;font-weight:800">${esc(t('Mening arizalarim'))}</h2><a href="/royxatdan-otish" style="color:var(--accent);font-weight:600;font-size:.9rem">${esc(t('Yangi ariza'))}</a></div>
      <div style="display:grid;gap:.75rem;margin-top:1rem">${r.applications.map((a) => `<div class="card" style="padding:1.25rem">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;align-items:center"><span class="mono" style="font-size:.8rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</span><div style="display:flex;gap:.4rem"><span class="badge st-${a.status}">${esc(t(STATUS[a.status] || a.status))}</span><span class="badge pay-${a.payment_status}">${esc(t(PAY[a.payment_status] || ''))}</span></div></div>
        <p class="h" style="font-weight:700;margin-top:.75rem">${esc(a.course_name)}</p>
        <div class="row2" style="margin-top:.75rem;gap:.5rem">${[['users', a.group_name || t('Guruh tanlanmagan')], ['grad', t(labelOf(KNOW, a.level) || '—')]].map(([i, v]) => `<div style="display:flex;gap:.5rem;align-items:center;background:var(--tint-soft);border-radius:.75rem;padding:.5rem .75rem;font-size:.8rem" class="muted"><span style="color:var(--accent)">${ic(i)}</span>${esc(v)}</div>`).join('')}</div>
        <div style="display:flex;gap:.5rem;align-items:center;background:var(--tint-soft);border-radius:.75rem;padding:.5rem .75rem;font-size:.8rem;margin-top:.5rem" class="muted"><span style="color:var(--accent)">${ic('cal')}</span>${esc(t('Ariza yuborilgan'))}: ${fmtDateTime(a.created_date)}</div>
        ${a.admin_note ? `<p style="margin-top:.75rem;background:#fff9ec;color:#7a4a08;border-radius:.75rem;padding:.75rem;font-size:.8rem">${esc(a.admin_note)}</p>` : ''}</div>`).join('')}</div>
      <p class="muted" style="font-size:.8rem;margin-top:1rem">${esc(t("Ariza holati administrator tomonidan yangilanadi. Savollar bo'lsa, Telegram orqali yozing."))}</p></div></div>`;
  $('#cabOut').onclick = () => { localStorage.removeItem('ba-last-app'); go('/kabinet'); };
  bindLinks($('#cabRoot'));
}

// ---------------- router ----------------
const ROUTES = { '/': pageHome, '/kurslar': pageCourses, '/natijalar': pageResults, '/royxatdan-otish': pageRegister, '/kabinet': pageCabinet };
const DESCS = {
  '/': "Best Academy — kimyo fanini noldan milliy sertifikatgacha o'rgatuvchi o'quv markazi. Oflayn guruhlar, tajribali ustoz, muntazam testlar.",
  '/kurslar': "Best Academy kimyo kurslari va guruhlar jadvali: narx, dars vaqti, bo'sh joylar. Onlayn ro'yxatdan o'ting.",
  '/natijalar': "Best Academy o'quvchilarining kimyo fanidan milliy sertifikat natijalari va to'liq sertifikat rasmlari.",
  '/royxatdan-otish': "Best Academy kimyo guruhlariga onlayn yozilish — 1 daqiqada ariza qoldiring.",
  '/kabinet': "Best Academy: ariza holatini ariza raqami va telefon orqali tekshirish.",
};
const TITLES = { '/': 'Best Academy — Kimyo guruh darslari va sertifikatga tayyorgarlik', '/kurslar': 'Kurslar va guruhlar — Best Academy', '/natijalar': 'Sertifikat natijalari — Best Academy', '/royxatdan-otish': "Ro'yxatdan o'tish — Best Academy", '/kabinet': 'Shaxsiy kabinet — Best Academy' };
async function renderPage() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  const fn = ROUTES[path] || pageHome;
  document.title = TITLES[path] || TITLES['/'];
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = DESCS[path] || DESCS['/'];
  $('#app').innerHTML = await fn();
  afterRender();
  track.page();
  if (typeof FX !== 'undefined') FX.Snow.refresh();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView(), 30); } else window.scrollTo(0, 0);
}
function afterRender() {
  bindLinks(document);
  $$('[data-course]').forEach((b) => (b.onclick = () => openCourse(b.dataset.course)));
  $$('.acc-item button').forEach((b) => (b.onclick = () => b.parentElement.classList.toggle('open')));
  const top = (DATA && DATA.topResults) || [];
  $$('[data-top]').forEach((b) => (b.onclick = () => openLightbox(top.map((r, i) => ({ src: r.image_url, title: `#${i + 1} ${r.student_name}`, sub: [r.score != null ? `${r.score}/${r.max_score}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || ''].filter(Boolean).join(' · ') })), Number(b.dataset.top), { share: shareResult })));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
  revealCheck();
}
function revealCheck() { // fallback so content always appears (e.g. when the observer is throttled)
  const h = window.innerHeight;
  $$('.reveal:not(.shown)').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < h + 40) el.classList.add('shown'); });
}
window.addEventListener('scroll', revealCheck, { passive: true });
window.addEventListener('resize', revealCheck);
function go(href) { history.pushState({}, '', href); renderPage(); }
function bindLinks(root) {
  $$('a[href^="/"]', root).forEach((a) => {
    if (a.dataset.bound) return; a.dataset.bound = '1';
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      const u = new URL(a.href);
      if (!(u.pathname.replace(/\/$/, '') in ROUTES) && u.pathname !== '/') return;
      e.preventDefault(); $$('.modal-back').forEach((m) => m.remove());
      if (u.pathname === location.pathname && u.search === location.search && u.hash) { const el = document.getElementById(u.hash.slice(1)); if (el) { history.replaceState({}, '', u.href); el.scrollIntoView({ behavior: 'smooth' }); return; } }
      go(u.pathname + u.search + u.hash);
    });
  });
  $$('a[href^="#"]', root).forEach((a) => a.addEventListener('click', (e) => { const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); } }));
}
function renderAll() { renderHeader(); renderFooter(); renderMobileBar(); renderPage(); }
window.addEventListener('popstate', renderPage);
window.addEventListener('scroll', () => $('#header').classList.toggle('scrolled', window.scrollY > 12), { passive: true });

(async function init() {
  document.documentElement.lang = I18N.lang;
  await loadI18n();
  for (const l of ['ru', 'en']) I18N.dict[l] = { ...(I18N.dict[l] || {}), ...EXTRA[l] };
  try { DATA = await api('/api/public'); } catch { DATA = { settings: {}, courses: [], groups: [], teachers: [], faqs: [], testimonials: [], topResults: [] }; }
  applyTheme();
  setupTracking();
  if (typeof FX !== 'undefined') { if (!(MK().fx && MK().fx.intro === false)) FX.intro(); FX.ripples(); }
  renderAll();
  startFx();
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!localStorage.getItem('ba-mode')) { applyTheme(); renderHeader(); } });
})();
