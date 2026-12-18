// Best Academy — public website
// Pages: / (home), /kurslar, /natijalar, /royxatdan-otish, /kabinet, /maxfiylik, /shartlar
const TEACHER_IMG = 'https://base44.app/api/apps/6b223e6f5b98c6c2fe043c68/files/mp/public/6b223e6f5b98c6c2fe043c68/68fa4243622c19717edc5e44bce290d7_best-academy-teacher.png';
const SOURCES = ['Instagram', 'Telegram', 'Tanishlar / do\'stlar', 'Instagram yoki Facebook reklamasi', 'Google', 'Maktab / o\'qituvchi', 'Boshqa'];
const NAV = [
  { label: 'Bosh sahifa', href: '/' }, { label: 'Kurslar', href: '/#kurslar' }, { label: 'Ustoz haqida', href: '/#ustoz' },
  { label: 'Natijalar', href: '/natijalar' }, { label: 'Savollar', href: '/#savollar' }, { label: 'Aloqa', href: '/#aloqa' },
];
// Translations for strings added in this version (Uzbek is the main language; RU/EN for visitors who switch).
const EXTRA = {
  ru: {
    'Bosh sahifa': 'Главная', 'Ustoz haqida': 'О преподавателе', 'Kursga yozilish': 'Записаться на курс', 'Kurslar bilan tanishish': 'Посмотреть курсы',
    "Kimyoni chuqur o'rganing.": 'Изучайте химию глубоко.', 'Maqsadingizga bilim bilan erishing.': 'Достигайте цели знаниями.',
    "Boshlang'ich darajadan milliy sertifikatgacha — tizimli darslar, masala yechish va muntazam nazorat bilan kimyo kurslari.": 'Курсы химии от начального уровня до национального сертификата — системные уроки, решение задач и регулярный контроль.',
    "Maktab o'quvchilari": 'Школьники', 'Abituriyentlar': 'Абитуриенты', 'Milliy sertifikatga tayyorlanayotganlar': 'Готовящиеся к национальному сертификату',
    'Kimlar uchun:': 'Для кого:', 'ta milliy sertifikat natijasi': 'результатов национального сертификата', 'eng yuqori natija': 'лучший результат', 'Oflayn guruhlar': 'Офлайн-группы',
    'Kurslar': 'Курсы', 'Maqsadingizga mos kursni tanlang': 'Выберите курс под свою цель', 'Kimlar uchun': 'Для кого', 'Davomiyligi': 'Длительность', 'Jadval': 'Расписание', 'Oylik to\'lov': 'Оплата в месяц',
    'Batafsil': 'Подробнее', 'Guruhlarda {n} ta bo\'sh joy': 'В группах {n} свободных мест', 'Guruhlar to\'lgan': 'Группы заполнены', 'Qabul ochiq': 'Набор открыт', 'Joy kam qoldi': 'Мест мало', 'Navbat': 'Лист ожидания', 'Qabul yopilgan': 'Набор закрыт',
    'Nega Best Academy?': 'Почему Best Academy?', 'Tizimli ta\'lim': 'Системное обучение', 'Tushunarli tushuntirish': 'Понятные объяснения', 'Amaliy masalalar': 'Практические задачи', 'Muntazam nazorat': 'Регулярный контроль', 'Imtihonga yo\'naltirilgan tayyorgarlik': 'Подготовка к экзамену', 'Ustoz ko\'magi': 'Поддержка преподавателя',
    'Ustoz': 'Преподаватель', 'Malaka va yutuqlar': 'Квалификация', 'O\'qitish falsafasi': 'Философия обучения', 'Mutaxassislik': 'Специализация', 'Tajriba': 'Опыт', 'Dars beradigan kurslar': 'Курсы',
    "O'qish jarayoni": 'Процесс обучения', 'Ariza qoldirasiz': 'Оставляете заявку', 'Dastlabki suhbat': 'Первичная консультация', 'Mos guruh tanlanadi': 'Подбираем группу', 'Darslar boshlanadi': 'Начинаются занятия', 'Natija kuzatib boriladi': 'Отслеживаем прогресс',
    'Natijalar va fikrlar': 'Результаты и отзывы', 'Barcha natijalar': 'Все результаты', 'Savol-javob': 'Вопросы и ответы', 'Ko\'p beriladigan savollar': 'Частые вопросы', 'Aloqa': 'Контакты',
    'Bugunoq kursga yoziling': 'Запишитесь на курс сегодня', 'Arizani yuborish': 'Отправить заявку', 'Ism va familiya': 'Имя и фамилия', 'Telefon raqam': 'Телефон', 'Kurs': 'Курс', 'Qanday bog\'lanaylik?': 'Как с вами связаться?', 'Telefon qo\'ng\'irog\'i': 'Звонок', 'Xabar': 'Сообщение', '(ixtiyoriy)': '(необязательно)',
    'Maxfiylik siyosati': 'Политика конфиденциальности', 'Foydalanish shartlari': 'Условия использования', 'Yopish': 'Закрыть', 'Qo\'shimcha ma\'lumot': 'Дополнительно',
    'Arizangiz qabul qilindi': 'Ваша заявка принята', 'Keyingi qadam': 'Следующий шаг',
  },
  en: {
    'Bosh sahifa': 'Home', 'Ustoz haqida': 'About the teacher', 'Kursga yozilish': 'Enroll', 'Kurslar bilan tanishish': 'Explore courses',
    "Kimyoni chuqur o'rganing.": 'Learn chemistry in depth.', 'Maqsadingizga bilim bilan erishing.': 'Reach your goal with knowledge.',
    "Boshlang'ich darajadan milliy sertifikatgacha — tizimli darslar, masala yechish va muntazam nazorat bilan kimyo kurslari.": 'Chemistry courses from beginner level to the national certificate — structured lessons, problem solving and regular progress checks.',
    "Maktab o'quvchilari": 'School students', 'Abituriyentlar': 'University applicants', 'Milliy sertifikatga tayyorlanayotganlar': 'National certificate candidates',
    'Kimlar uchun:': 'Who it is for:', 'ta milliy sertifikat natijasi': 'national certificate results', 'eng yuqori natija': 'best result', 'Oflayn guruhlar': 'In-person groups',
    'Kurslar': 'Courses', 'Maqsadingizga mos kursni tanlang': 'Choose the course for your goal', 'Kimlar uchun': 'Who it is for', 'Davomiyligi': 'Duration', 'Jadval': 'Schedule', 'Oylik to\'lov': 'Monthly fee',
    'Batafsil': 'Details', 'Guruhlarda {n} ta bo\'sh joy': '{n} free places in groups', 'Guruhlar to\'lgan': 'Groups are full', 'Qabul ochiq': 'Enrolment open', 'Joy kam qoldi': 'Few places left', 'Navbat': 'Waiting list', 'Qabul yopilgan': 'Enrolment closed',
    'Nega Best Academy?': 'Why Best Academy?', 'Tizimli ta\'lim': 'Structured learning', 'Tushunarli tushuntirish': 'Clear explanations', 'Amaliy masalalar': 'Practical problems', 'Muntazam nazorat': 'Regular progress checks', 'Imtihonga yo\'naltirilgan tayyorgarlik': 'Exam-focused preparation', 'Ustoz ko\'magi': 'Teacher support',
    'Ustoz': 'Teacher', 'Malaka va yutuqlar': 'Qualifications', 'O\'qitish falsafasi': 'Teaching philosophy', 'Mutaxassislik': 'Specialisation', 'Tajriba': 'Experience', 'Dars beradigan kurslar': 'Courses taught',
    "O'qish jarayoni": 'How it works', 'Ariza qoldirasiz': 'You apply', 'Dastlabki suhbat': 'First consultation', 'Mos guruh tanlanadi': 'We pick a group', 'Darslar boshlanadi': 'Lessons start', 'Natija kuzatib boriladi': 'Progress is tracked',
    'Natijalar va fikrlar': 'Results and reviews', 'Barcha natijalar': 'All results', 'Savol-javob': 'FAQ', 'Ko\'p beriladigan savollar': 'Frequently asked questions', 'Aloqa': 'Contact',
    'Bugunoq kursga yoziling': 'Enroll today', 'Arizani yuborish': 'Send request', 'Ism va familiya': 'Full name', 'Telefon raqam': 'Phone number', 'Kurs': 'Course', 'Qanday bog\'lanaylik?': 'How should we contact you?', 'Telefon qo\'ng\'irog\'i': 'Phone call', 'Xabar': 'Message', '(ixtiyoriy)': '(optional)',
    'Maxfiylik siyosati': 'Privacy policy', 'Foydalanish shartlari': 'Terms of use', 'Yopish': 'Close', 'Qo\'shimcha ma\'lumot': 'More details',
    'Arizangiz qabul qilindi': 'Your request has been received', 'Keyingi qadam': 'Next step',
    'Tungi rejim': 'Dark mode', "Yorug' rejim": 'Light mode', 'Qor': 'Snow', "Qorni o'chirish": 'Turn snow off', 'Qorni yoqish': 'Turn snow on', 'kun': 'd', "Qo'ng'iroq": 'Call', 'Biz haqimizda qayerdan eshitdingiz?': 'How did you hear about us?', 'Tanlang': 'Select', "Sertifikatni ko'rish": 'View certificate', 'Ulashish': 'Share', 'kimyodan milliy sertifikat natijalari': 'national chemistry certificate results',
  },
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
  document.documentElement.classList.toggle('premium', !info.fonts && !info.dark); // the 5 colour themes use the premium editorial layout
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
const tgHandle = () => '@' + (tgUrl().split('/').pop() || 'Hamdamovabbos');
const igHandle = (u, def) => '@' + ((String(u || '').split('instagram.com/')[1] || def).split(/[/?]/)[0]);
const isMobile = () => window.innerWidth < 768;

// ---------------- campaigns (managed in admin → Reklama va kampaniyalar) ----------------
const MK = () => (DATA && DATA.marketing) || {};
// The highest-priority live campaign for a placement that fits this device.
function campaignFor(placement) {
  return (MK().campaigns || []).find((c) => c.placement === placement && (c.device === 'all' || !c.device || (c.device === 'mobile') === isMobile()) && !sessionStorage.getItem(`ba-cmp-closed-${c.id}`)) || null;
}
// Impressions are counted once per visit when at least half of the ad is on screen; clicks once per click.
const seenCampaigns = new Set(JSON.parse(sessionStorage.getItem('ba-cmp-seen') || '[]'));
function trackEvent(id, kind) {
  if (!id || id === 'legacy') return;
  if (kind === 'impression') { if (seenCampaigns.has(id)) return; seenCampaigns.add(id); sessionStorage.setItem('ba-cmp-seen', JSON.stringify([...seenCampaigns])); }
  const body = JSON.stringify({ id, t: kind });
  if (navigator.sendBeacon && kind === 'click') navigator.sendBeacon('/api/ev', new Blob([body], { type: 'application/json' }));
  else fetch('/api/ev', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
}
let adObserver = null;
function watchCampaigns(root = document) {
  if (!adObserver) adObserver = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { trackEvent(e.target.dataset.cmp, 'impression'); adObserver.unobserve(e.target); } }), { threshold: 0.5 });
  $$('[data-cmp]', root).forEach((el) => {
    if (el.dataset.watched) return; el.dataset.watched = '1';
    adObserver.observe(el);
    $$('[data-cmp-cta]', el).forEach((a) => a.addEventListener('click', () => trackEvent(el.dataset.cmp, 'click')));
    $$('[data-cmp-x]', el).forEach((b) => b.addEventListener('click', (ev) => { ev.preventDefault(); sessionStorage.setItem(`ba-cmp-closed-${el.dataset.cmp}`, '1'); el.remove(); if (el.classList.contains('topbar')) document.body.classList.remove('has-promo'); }));
  });
}
const ctaLink = (c, cls = 'btn btn-primary') => (c.cta_text ? `<a class="${cls}" data-cmp-cta href="${esc(c.cta_url || '/royxatdan-otish')}" ${/^https?:/.test(c.cta_url || '') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(c.cta_text)}${ic('arrow')}</a>` : '');
const deadlineHtml = (c) => (c.end_at ? `<span class="cmp-timer" data-deadline="${esc(c.end_at)}">${ic('clock')}<b></b></span>` : '');
function tickDeadlines() {
  $$('[data-deadline]').forEach((el) => {
    const left = new Date(el.dataset.deadline).getTime() - Date.now();
    if (!(left > 0)) { el.remove(); return; }
    const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s2 = Math.floor(left / 1e3) % 60; const p2 = (n) => String(n).padStart(2, '0');
    $('b', el).textContent = `${d > 0 ? `${d} ${t('kun')} ` : ''}${p2(h)}:${p2(m)}:${p2(s2)}`;
  });
}
setInterval(tickDeadlines, 1000);
function bannerHtml(c, variant) {
  if (!c) return '';
  return `<aside class="cmp cmp-${variant}" data-cmp="${esc(c.id)}" aria-label="${esc(t('Aksiya'))}">
    ${c.image_url ? `<img class="cmp-img" src="${esc(c.image_url)}" alt="" loading="lazy">` : `<span class="cmp-ic">${ic(c.kind === 'trial' ? 'sparkles' : c.kind === 'deadline' ? 'clock' : 'mega', 'icon-lg')}</span>`}
    <div class="cmp-body"><p class="cmp-title">${esc(c.title)}</p>${c.description ? `<p class="cmp-desc">${esc(c.description)}</p>` : ''}${deadlineHtml(c)}</div>
    ${ctaLink(c)}</aside>`;
}
// Optional popup: never on page load — only after 25 s or after reading 60 % of the page; once per visit, at most every 3 days.
function setupPopup() {
  const c = campaignFor('popup'); if (!c) return;
  if (sessionStorage.getItem('ba-popup-shown') || Date.now() - Number(localStorage.getItem(`ba-popup-${c.id}`) || 0) < 3 * 864e5) return;
  let done = false;
  const show = () => {
    if (done || location.pathname.startsWith('/royxatdan-otish') || $('.modal-back') || $('.lb')) return;
    done = true; sessionStorage.setItem('ba-popup-shown', '1'); localStorage.setItem(`ba-popup-${c.id}`, String(Date.now()));
    window.removeEventListener('scroll', onScroll);
    const m = openModal(`<div class="popup" data-cmp="${esc(c.id)}"><button class="icon-btn x" data-close aria-label="${esc(t('Yopish'))}">${ic('x')}</button>
      ${c.image_url ? `<img class="popup-img" src="${esc(c.image_url)}" alt="">` : `<div class="popup-art">${ic(c.kind === 'trial' ? 'sparkles' : 'mega', 'icon-lg')}</div>`}
      <div class="popup-body"><h2>${esc(c.title)}</h2>${c.description ? `<p class="muted">${esc(c.description)}</p>` : ''}${deadlineHtml(c)}
      <div class="popup-acts">${ctaLink(c)}<button class="btn btn-ghost" data-close>${esc(t('Keyinroq'))}</button></div></div></div>`, { size: 'sm' });
    watchCampaigns(m.el); bindLinks(m.el); tickDeadlines();
    $$('[data-cmp-cta]', m.el).forEach((a) => a.addEventListener('click', () => m.close()));
  };
  const onScroll = () => { const h = document.documentElement; if ((h.scrollTop + innerHeight) / h.scrollHeight > 0.6) show(); };
  setTimeout(show, 25000);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Remember ad tags (utm_source / utm_campaign) from the first visit, so the inquiry shows which ad brought the student.
(function captureUtm() {
  const q = new URLSearchParams(location.search);
  const src = q.get('utm_source'); const camp = q.get('utm_campaign'); const med = q.get('utm_medium');
  if (src) sessionStorage.setItem('ba-utm', [src, med, camp].filter(Boolean).join(' / ').slice(0, 100));
})();
// Meta Pixel / Google Analytics: off unless their IDs are set in the admin panel.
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
  const sticky = campaignFor('mobile_sticky');
  bar.innerHTML = `${sticky ? `<div class="mob-promo" data-cmp="${esc(sticky.id)}"><span>${esc(sticky.title)}</span>${sticky.cta_text ? `<a data-cmp-cta href="${esc(sticky.cta_url)}">${esc(sticky.cta_text)} →</a>` : ''}<button type="button" data-cmp-x aria-label="${esc(t('Yopish'))}">${ic('x')}</button></div>` : ''}
    <div class="mob-row">${ph ? `<a href="tel:${esc(ph)}">${ic('phone')}<span>${esc(t("Qo'ng'iroq"))}</span></a>` : ''}<a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}<span>Telegram</span></a><a class="mob-main" href="/royxatdan-otish">${ic('check')}<span>${esc(t('Yozilish'))}</span></a></div>`;
  bindLinks(bar); watchCampaigns(bar);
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
  const lang = `<div class="lang" role="group" aria-label="Til">${[['uz', 'UZ', "O'zbekcha"], ['ru', 'RU', 'Русский'], ['en', 'EN', 'English']].map(([c, s, l]) => `<button type="button" data-lang="${c}" aria-label="${l}" aria-pressed="${I18N.lang === c}" class="${I18N.lang === c ? 'on' : ''}">${s}</button>`).join('')}</div>`;
  const top = campaignFor('top_bar');
  document.body.classList.toggle('has-promo', !!top);
  $('#header').innerHTML = `${top ? `<div class="topbar" data-cmp="${esc(top.id)}"><div class="container topbar-in"><span class="promo-dot" aria-hidden="true"></span><p class="promo-text">${esc(top.title)}${top.description ? ` <span class="topbar-desc">${esc(top.description)}</span>` : ''}</p>${deadlineHtml(top)}${top.cta_text ? `<a class="promo-cta" data-cmp-cta href="${esc(top.cta_url)}">${esc(top.cta_text)} →</a>` : ''}<button type="button" class="promo-x" data-cmp-x aria-label="${esc(t('Yopish'))}">${ic('x')}</button></div></div>` : ''}<div class="container bar">
    <a href="/" class="brand-link" aria-label="${esc(S().academy_name || 'Best Academy')} — ${esc(t('Bosh sahifa'))}">${brandHtml()}</a>
    <nav class="nav" aria-label="Asosiy navigatsiya">${navLinks}</nav>
    <div class="header-right">${themeIsDark() ? '' : `<button type="button" class="icon-toggle" id="modeBtn" aria-label="${esc(isDarkMode() ? t('Yorug\' rejim') : t('Tungi rejim'))}" title="${esc(isDarkMode() ? t('Yorug\' rejim') : t('Tungi rejim'))}">${ic(isDarkMode() ? 'sun' : 'moon')}</button>`}${snowAllowed() ? `<button type="button" class="icon-toggle desk-only ${snowOn() ? '' : 'off'}" id="snowBtn" aria-label="${esc(t('Qor'))}" aria-pressed="${snowOn()}" title="${esc(snowOn() ? t('Qorni o\'chirish') : t('Qorni yoqish'))}">${ic('snow')}</button>` : ''}${lang}
      <a class="btn btn-primary desk-only" href="/royxatdan-otish">${esc(t('Kursga yozilish'))}</a>
      <button class="menu-btn mob-only" type="button" aria-label="Menyu" aria-expanded="false" aria-controls="mobileMenu" id="menuBtn">${ic('menu', 'icon-lg')}</button>
    </div></div>`;
  $('#sheetRoot').innerHTML = `<div class="sheet-backdrop" data-sheet-close></div><aside class="sheet" id="mobileMenu" aria-label="Menyu">
    <div class="sheet-head">${brandHtml()}<button class="icon-btn" data-sheet-close aria-label="${esc(t('Yopish'))}">${ic('x')}</button></div>
    <nav class="sheet-nav">${NAV.map((n) => `<a href="${n.href}">${esc(t(n.label))}${ic('arrow')}</a>`).join('')}</nav>
    <a class="btn btn-primary btn-lg btn-block" href="/royxatdan-otish" style="margin-top:1.25rem">${esc(t('Kursga yozilish'))}</a>
    <div class="sheet-contacts"><a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}Telegram ${esc(tgHandle())}</a>${S().phone ? `<a href="tel:${esc(S().phone.replace(/\s/g, ''))}">${ic('phone')}${esc(S().phone)}</a>` : ''}</div>
    ${snowAllowed() ? `<button type="button" class="btn btn-ghost btn-block" id="snowBtnM">${ic('snow')}${esc(snowOn() ? t('Qorni o\'chirish') : t('Qorni yoqish'))}</button>` : ''}</aside>`;
  const openSheet = (o) => { document.body.classList.toggle('sheet-open', o); $('#menuBtn') && $('#menuBtn').setAttribute('aria-expanded', String(o)); if (o) setTimeout(() => $('.sheet-nav a')?.focus(), 50); };
  $('#menuBtn').onclick = () => openSheet(true);
  if ($('#modeBtn')) $('#modeBtn').onclick = toggleMode;
  if ($('#snowBtn')) $('#snowBtn').onclick = toggleSnow;
  if ($('#snowBtnM')) $('#snowBtnM').onclick = () => { openSheet(false); toggleSnow(); };
  if (typeof FX !== 'undefined') setTimeout(() => FX.Snow.refresh(), 0);
  $$('[data-sheet-close], .sheet a').forEach((el) => el.addEventListener('click', () => openSheet(false)));
  document.onkeydown = (e) => { if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) openSheet(false); };
  $$('[data-lang]').forEach((b) => (b.onclick = () => { I18N.lang = b.dataset.lang; localStorage.setItem('ba-lang', I18N.lang); document.documentElement.lang = I18N.lang; renderAll(); }));
  bindLinks($('#header')); bindLinks($('#sheetRoot')); watchCampaigns($('#header')); tickDeadlines();
}
function renderFooter() {
  const s = S(); const year = new Date().getFullYear();
  const fb = campaignFor('footer_banner');
  $('#footer').innerHTML = `${fb ? `<div class="container">${bannerHtml(fb, 'wide')}</div>` : ''}<div class="container"><div class="foot-grid">
    <div>${brandHtml()}<p class="muted foot-about">${esc(s.footer_note || "Kimyo fanini tushunarli va tizimli o'rganish uchun o'quv markazi.")}</p>
      <div class="foot-social"><a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer" aria-label="Telegram">${ic('send')}</a>${s.instagram_url ? `<a href="${esc(s.instagram_url)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${ic('instagram')}</a>` : ''}${s.phone ? `<a href="tel:${esc(s.phone.replace(/\s/g, ''))}" aria-label="${esc(t('Telefon'))}">${ic('phone')}</a>` : ''}</div></div>
    <div><h2 class="foot-h">${esc(t('Sahifalar'))}</h2><ul>${NAV.map((n) => `<li><a href="${n.href}">${esc(t(n.label))}</a></li>`).join('')}<li><a href="/kabinet">${esc(t('Ariza holatini tekshirish'))}</a></li></ul></div>
    <div><h2 class="foot-h">${esc(t('Kurslar'))}</h2><ul>${(DATA.courses || []).slice(0, 5).map((c) => `<li><a href="/royxatdan-otish?kurs=${c.id}">${esc(c.title)}</a></li>`).join('') || `<li class="muted">—</li>`}</ul></div>
    <div><h2 class="foot-h">${esc(t("Bog'lanish"))}</h2><ul>
      ${s.phone ? `<li><a href="tel:${esc(s.phone.replace(/\s/g, ''))}">${ic('phone')}${esc(s.phone)}</a></li>` : ''}
      <li><a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}Telegram ${esc(tgHandle())}</a></li>
      ${s.instagram_url ? `<li><a href="${esc(s.instagram_url)}" target="_blank" rel="noopener noreferrer">${ic('instagram')}Instagram ${esc(igHandle(s.instagram_url, 'abboshakimovich'))}</a></li>` : ''}
      ${s.instagram_teacher_url ? `<li><a href="${esc(s.instagram_teacher_url)}" target="_blank" rel="noopener noreferrer">${ic('instagram')}${esc(t('Ustoz'))} ${esc(igHandle(s.instagram_teacher_url, 'ustoz.abbos'))}</a></li>` : ''}
      ${s.address && !/admin panelda/i.test(s.address) ? `<li class="foot-addr">${ic('pin')}<span>${esc(s.address)}</span></li>` : ''}</ul></div>
  </div><div class="foot-bottom"><p>© ${year} ${esc(s.academy_name || 'Best Academy')}. ${esc(t('Barcha huquqlar himoyalangan.'))}</p>
    <div class="foot-legal"><a href="/maxfiylik">${esc(t('Maxfiylik siyosati'))}</a><a href="/shartlar">${esc(t('Foydalanish shartlari'))}</a></div></div></div>`;
  const f = $('#tgFloat'); f.href = tgUrl(); f.setAttribute('aria-label', t("Telegram orqali bog'lanish"));
  f.innerHTML = `<span class="ring">${ic('send')}</span><span class="lbl">${esc(t('Savollaringiz bormi? Telegram'))}</span>`;
  bindLinks($('#footer')); watchCampaigns($('#footer'));
}

// ---------------- course blocks ----------------
const LEVEL_TONE = { boshlangich: ['#0e7490', '#67e8f9'], orta: ['#1d4ed8', '#93c5fd'], milliy_sertifikat: ['#b45309', '#fcd34d'], intensiv: ['#be123c', '#fda4af'] };
function courseArt(c) {
  if (c.image_url) return `<img src="${esc(c.image_url)}" alt="${esc(c.title)}" loading="lazy">`;
  const [a, b] = LEVEL_TONE[c.level] || LEVEL_TONE.boshlangich;
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${esc(c.title)}"><defs><linearGradient id="g${esc(c.id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a}" stop-opacity=".78"/></linearGradient></defs>
    <rect width="320" height="150" fill="url(#g${esc(c.id)})"/><g fill="none" stroke="${b}" stroke-opacity=".55" stroke-width="2"><circle cx="250" cy="40" r="10"/><circle cx="290" cy="80" r="7"/><circle cx="215" cy="95" r="8"/><path d="M250 40 290 80M250 40 215 95M215 95 290 80"/></g>
    <g transform="translate(36 28)" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"><path d="M28 0h20M32 0v30L8 78c-4 8 2 16 10 16h40c8 0 14-8 10-16L44 30V0"/><path d="M16 64h44" stroke-opacity=".6"/></g>
    <text x="110" y="122" fill="#fff" fill-opacity=".85" font-family="Manrope,Inter,sans-serif" font-size="13" font-weight="700" letter-spacing="1.5">${esc((labelOf(LEVELS, c.level) || '').toUpperCase())}</text></svg>`;
}
const freeSeats = (c) => { const gs = (DATA.groups || []).filter((g) => g.course_id === c.id && g.status !== 'closed'); return gs.length ? gs.reduce((a, g) => a + Math.max((Number(g.seats_total) || 0) - (Number(g.seats_taken) || 0), 0), 0) : null; };
function courseCard(c) {
  const free = freeSeats(c); const price = Number(c.price_monthly) > 0;
  return `<article class="ccard reveal${c.featured ? ' featured' : ''}">
    <div class="ccard-art">${courseArt(c)}${c.featured ? `<span class="ccard-flag">${ic('sparkles')}${esc(t('Tavsiya etiladi'))}</span>` : ''}</div>
    <div class="ccard-body">
      <div class="ccard-top"><span class="badge lvl">${esc(t(labelOf(LEVELS, c.level) || c.level || ''))}</span>${c.enrollment_status ? `<span class="badge s-${esc(c.enrollment_status)}">${esc(t(labelOf(ENROLL, c.enrollment_status) || ''))}</span>` : ''}</div>
      <h3>${esc(c.title)}</h3>${c.short_description ? `<p class="ccard-desc">${esc(c.short_description)}</p>` : ''}
      <dl class="ccard-facts">
        ${c.audience ? `<div><dt>${ic('users')}${esc(t('Kimlar uchun'))}</dt><dd>${esc(c.audience)}</dd></div>` : ''}
        ${c.duration ? `<div><dt>${ic('clock')}${esc(t('Davomiyligi'))}</dt><dd>${esc(c.duration)}</dd></div>` : ''}
        ${c.schedule ? `<div><dt>${ic('cal')}${esc(t('Jadval'))}</dt><dd>${esc(c.schedule)}</dd></div>` : ''}
        ${c.teacher_name ? `<div><dt>${ic('user')}${esc(t("O'qituvchi"))}</dt><dd>${esc(c.teacher_name)}</dd></div>` : ''}
      </dl>
      <div class="ccard-foot">${price ? `<div><p class="price-l">${esc(t("Oylik to'lov"))}</p><p class="price">${money(c.price_monthly)}</p></div>` : '<div></div>'}
        ${free != null ? `<span class="seats ${free > 0 ? '' : 'none'}">${free > 0 ? esc(t("Guruhlarda {n} ta bo'sh joy", { n: free })) : esc(t("Guruhlar to'lgan"))}</span>` : ''}</div>
      <div class="ccard-acts"><button class="btn btn-outline" data-course="${c.id}" type="button">${esc(t('Batafsil'))}</button><a class="btn btn-primary" href="/royxatdan-otish?kurs=${c.id}">${esc(t('Kursga yozilish'))}</a></div>
    </div></article>`;
}
function coursesSection(compact) {
  const cs = [...(DATA.courses || [])].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const promo = campaignFor('course_card');
  return `<section class="sec" id="kurslar"><div class="container">
    <div class="sec-head-row reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Kurslar'))}</p><h2>${esc(t('Maqsadingizga mos kursni tanlang'))}</h2><p class="d">${esc(t("Kimyoni noldan o'rganishdan milliy sertifikat va imtihonga tayyorgarlikkacha — har bir daraja uchun alohida tizimli dastur."))}</p></div>
    ${compact ? '' : `<a class="link-arrow" href="/kurslar">${esc(t('Barcha kurslar va guruhlar'))}${ic('arrow')}</a>`}</div>
    ${cs.length ? `<div class="course-grid${cs.length === 1 ? ' one' : ''}${cs.length === 1 && promo ? ' with-promo' : ''}">${cs.map(courseCard).join('')}${promo ? `<div class="reveal">${bannerHtml(promo, 'card')}</div>` : ''}</div>`
      : `<div class="empty"><p class="h" style="font-weight:700">${esc(t("Kurslar tez orada qo'shiladi"))}</p><p class="muted" style="margin-top:.4rem;font-size:.9rem">${esc(t("Hozircha kurslar kiritilmagan. Telegram orqali bog'lanib, guruhlar haqida ma'lumot oling."))}</p></div>`}
  </div></section>`;
}
function openCourse(id) {
  const c = (DATA.courses || []).find((x) => x.id === id); if (!c) return;
  const groups = (DATA.groups || []).filter((g) => g.course_id === c.id);
  const info = [c.audience && ['users', 'Kimlar uchun', c.audience], c.duration && ['clock', 'Davomiyligi', c.duration], c.schedule && ['cal', 'Jadval', c.schedule], c.teacher_name && ['grad', "O'qituvchi", c.teacher_name]].filter(Boolean);
  openModal(`<div class="modal-hero"><button class="icon-btn x" data-close aria-label="${esc(t('Yopish'))}">${ic('x')}</button>
    <p class="mono" style="font-size:10px;letter-spacing:.22em;text-transform:uppercase;opacity:.75">${esc(t(labelOf(LEVELS, c.level) || ''))}</p>
    <h2 style="font-size:1.6rem;font-weight:800;margin-top:.5rem">${esc(c.title)}</h2>${c.short_description ? `<p style="margin-top:.5rem;opacity:.8;font-size:.9rem">${esc(c.short_description)}</p>` : ''}</div>
    <div style="padding:1.5rem 1.75rem 1.75rem;display:grid;gap:1.25rem">
      ${c.description ? `<div><p class="h" style="font-weight:700;font-size:.9rem">${esc(t('Dastur'))}</p><p class="muted" style="font-size:.9rem;white-space:pre-line;margin-top:.4rem">${esc(c.description)}</p></div>` : ''}
      ${info.length ? `<div class="info-grid">${info.map(([i, k, v]) => `<div class="info"><div class="k">${ic(i)}${esc(t(k))}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>` : ''}
      ${groups.length ? `<div><p class="h" style="font-weight:700;font-size:.9rem">${esc(t('Guruhlar'))}</p><ul class="glist">${groups.map((g) => `<li><div><p style="font-weight:600;font-size:.9rem">${esc(g.name)}</p><p class="muted" style="font-size:.8rem">${esc(g.schedule || '')}</p></div>${g.status === 'closed' ? `<span class="badge s-closed">${esc(t('Yopilgan'))}</span>` : `<span class="seats">${esc(t('{n} joy', { n: Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0) }))}</span>`}</li>`).join('')}</ul></div>` : ''}
      <div class="modal-cta">${Number(c.price_monthly) > 0 ? `<div><p class="price-l">${esc(t("Oylik to'lov"))}</p><p class="price" style="font-size:1.3rem">${money(c.price_monthly)}</p></div>` : '<div></div>'}
        <a class="btn btn-primary" href="/royxatdan-otish?kurs=${c.id}">${ic('check')}${esc(t('Kursga yozilish'))}</a></div></div>`);
  bindLinks($('.modal-back'));
}

// ---------------- quick inquiry form (home page final section) ----------------
function quickFormHtml() {
  const cs = DATA.courses || [];
  return `<form class="quick-form" id="quickForm" novalidate>
    <div class="qf-grid">
      <div><label class="l" for="qf-name">${esc(t('Ism va familiya'))}</label><input class="in" id="qf-name" autocomplete="name" placeholder="${esc(t('Masalan: Ali Valiyev'))}" required></div>
      <div><label class="l" for="qf-phone">${esc(t('Telefon raqam'))}</label><input class="in" id="qf-phone" inputmode="tel" autocomplete="tel" value="+998 " placeholder="+998 90 123 45 67" required></div>
      <div><label class="l" for="qf-course">${esc(t('Kurs'))}</label><select class="in" id="qf-course" required><option value="">${esc(t('Kursni tanlang'))}</option>${cs.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></div>
      <fieldset class="qf-method"><legend class="l">${esc(t("Qanday bog'lanaylik?"))}</legend><div class="seg">${[['phone', "Telefon qo'ng'irog'i"], ['telegram', 'Telegram']].map(([v, l], i) => `<label><input type="radio" name="qf-method" value="${v}" ${i === 0 ? 'checked' : ''}><span>${esc(t(l))}</span></label>`).join('')}</div></fieldset>
    </div>
    <div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label class="check"><input type="checkbox" id="qf-consent"><span>${esc(t("Ma'lumotlarim faqat men bilan bog'lanish uchun ishlatilishiga roziman"))} (<a href="/maxfiylik">${esc(t('Maxfiylik siyosati'))}</a>).</span></label>
    <div id="qf-msg" role="alert" aria-live="polite"></div>
    <button class="btn btn-white btn-lg" type="submit">${ic('check')}${esc(t('Arizani yuborish'))}</button>
  </form>`;
}
function setupQuickForm() {
  const f = $('#quickForm'); if (!f) return;
  let busy = false;
  $('#qf-phone', f).oninput = (e) => (e.target.value = maskPhone(e.target.value));
  f.onsubmit = async (e) => {
    e.preventDefault(); if (busy) return;
    const body = { full_name: $('#qf-name', f).value.trim(), phone: $('#qf-phone', f).value, course_id: $('#qf-course', f).value, contact_method: ($('input[name="qf-method"]:checked', f) || {}).value || '', consent: $('#qf-consent', f).checked, website: f.website.value, source: '', utm: sessionStorage.getItem('ba-utm') || '' };
    const errs = [];
    if (body.full_name.length < 3) errs.push(t("Ism va familiyani to'liq kiriting."));
    if (phoneDigits(body.phone).length !== 9) errs.push(t("Telefon raqam +998 XX XXX XX XX ko'rinishida bo'lishi kerak."));
    if (!body.course_id) errs.push(t('Kursni tanlang.'));
    if (!body.consent) errs.push(t("Ma'lumotlarni qayta ishlashga rozilik bering."));
    const msg = $('#qf-msg', f);
    if (errs.length) { msg.innerHTML = `<div class="alert">${ic('alert')}<p>${errs.map(esc).join('<br>')}</p></div>`; return; }
    busy = true; const btn = $('button[type=submit]', f); btn.disabled = true; btn.innerHTML = `${ic('loader', 'spin')}${esc(t('Yuborilmoqda...'))}`;
    try {
      const r = await api('/api/apply', { method: 'POST', body });
      if (r && r.ok) { track.lead((DATA.courses.find((c) => c.id === body.course_id) || {}).title || ''); localStorage.setItem('ba-last-app', JSON.stringify({ id: r.applicationId, phone: body.phone })); f.outerHTML = successHtml(r.applicationId, body.contact_method, true); afterSuccess($('#successBox')); return; }
      msg.innerHTML = `<div class="alert">${ic('alert')}<p>${esc(applyError(r))}</p></div>`;
    } catch { msg.innerHTML = `<div class="alert">${ic('alert')}<p>${esc(t('Internet aloqasi uzildi. Arizani qaytadan yuborishga harakat qiling.'))}</p></div>`; }
    busy = false; btn.disabled = false; btn.innerHTML = `${ic('check')}${esc(t('Arizani yuborish'))}`;
  };
}
function applyError(r) {
  if (!r) return t("Arizani yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
  if (r.reason === 'too_many') return t("Juda ko'p ariza yuborildi. Birozdan so'ng qayta urinib ko'ring yoki Telegram orqali yozing.");
  if (r.reason === 'duplicate') return t("Siz bu kursga allaqachon ariza topshirgansiz ({id}). Administrator tez orada bog'lanadi.", { id: r.applicationId });
  if (r.reason === 'group_missing' || r.reason === 'course_missing') return t("Tanlangan kurs yoki guruh topilmadi. Sahifani yangilab, qaytadan urinib ko'ring.");
  if (r.fields) return Object.values(r.fields).map((x) => t(x)).join(' ');
  return t("Arizani yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
}
// Shown only after the server has confirmed that the inquiry is saved.
function successHtml(id, method, onDark) {
  const how = method === 'telegram' ? t("Administrator siz bilan Telegram orqali bog'lanadi.") : t("Administrator ko'rsatgan raqamingizga qo'ng'iroq qiladi.");
  return `<div class="success ${onDark ? 'on-dark' : ''}" id="successBox" tabindex="-1">
    <span class="big">${ic('checkc', 'icon-lg')}</span>
    <h3 class="h">${esc(t('Arizangiz qabul qilindi'))}</h3>
    <p class="success-sub">${esc(t("So'rovingiz bazaga saqlandi."))} ${esc(how)}</p>
    <div class="appid-box"><p class="price-l">${esc(t('Ariza raqami'))}</p><div class="appid"><span>${esc(id)}</span><button class="icon-btn" type="button" data-copy="${esc(id)}" aria-label="${esc(t('Nusxalash'))}">${ic('copy')}</button></div></div>
    <div class="next-steps"><p class="price-l">${esc(t('Keyingi qadam'))}</p><ol><li>${esc(t("Administrator siz bilan bog'lanib, savollaringizga javob beradi."))}</li><li>${esc(t('Darajangiz va qulay vaqtingizga mos guruh tanlanadi.'))}</li><li>${esc(t('Darslar boshlanadi.'))}</li></ol></div>
    <div class="success-acts"><a class="btn btn-primary" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali yozish"))}</a><a class="btn btn-outline" href="/kabinet">${esc(t("Ariza holatini ko'rish"))}</a></div>
  </div>`;
}
function afterSuccess(box) {
  if (!box) return;
  bindLinks(box);
  $$('[data-copy]', box).forEach((b) => (b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast(t('Nusxalandi!')); } catch {} }));
  box.scrollIntoView({ behavior: 'smooth', block: 'center' }); box.focus({ preventScroll: true });
  if (typeof FX !== 'undefined') setTimeout(() => FX.sparks($('.big', box), 30), 350);
}

// ---------------- pages ----------------
const DEFAULT_FAQ = () => [ // shown only until the admin adds real questions
  { question: t('Kursga qanday yozilish mumkin?'), answer: t("Saytdagi formani to'ldiring yoki Telegram orqali yozing. Administrator siz bilan bog'lanib, mos guruh va dars vaqtini kelishib oladi.") },
  { question: t('Kurslar kimlar uchun?'), answer: t("Kimyoni noldan boshlayotganlar, maktab o'quvchilari va milliy sertifikat imtihoniga tayyorlanayotganlar uchun. Har bir kursning darajasi kurs kartochkasida ko'rsatilgan.") },
  { question: t('Dars jadvali qanday?'), answer: t("Har bir kurs va guruhning jadvali «Kurslar» bo'limida ko'rsatilgan. Ariza qoldirayotganda o'zingizga qulay vaqtni ham yozishingiz mumkin.") },
  { question: t("Ustoz bilan qanday bog'lanaman?"), answer: t("Telegram orqali yozing: {tg}. Savollaringizga ustozning o'zi javob beradi.", { tg: tgHandle() }) },
  { question: t("O'zlashtirish qanday baholanadi?"), answer: t("Bilim darajasi muntazam testlar va masala yechish orqali tekshirib boriladi.") },
];
function pageHome() {
  const s = S(); const teacher = (DATA.teachers || [])[0] || {};
  const tName = teacher.full_name || 'Abbos Hamdamov'; const tTitle = teacher.title || "Kimyo fani o'qituvchisi";
  const st = DATA.stats || {};
  const heroCard = campaignFor('hero_card'); const between = campaignFor('between_sections'); const mid = campaignFor('mid_banner');
  const why = [['workflow', "Tizimli ta'lim", "Mavzular ketma-ket, bir-biriga bog'langan holda o'tiladi — bilimda bo'shliq qolmaydi."], ['msg', 'Tushunarli tushuntirish', 'Murakkab mavzular sodda tilda, misollar bilan tushuntiriladi.'], ['beaker', 'Amaliy masalalar', 'Har bir mavzu masala va mashqlar bilan mustahkamlanadi.'], ['chart', 'Muntazam nazorat', "Bilim darajasi testlar orqali muntazam tekshiriladi, o'sish kuzatib boriladi."], ['award', "Imtihonga yo'naltirilgan tayyorgarlik", 'Milliy sertifikat test formatiga mos tayyorgarlik.'], ['heart', "Ustoz ko'magi", "Savollaringizga ustozning o'zi javob beradi, guruhlar kichik."]];
  const steps = [['clipcheck', 'Ariza qoldirasiz', "Saytdagi qisqa formani to'ldirasiz yoki Telegram orqali yozasiz."], ['phone', 'Dastlabki suhbat', "Administrator bog'lanib, maqsadingiz va darajangizni aniqlaydi."], ['users', 'Mos guruh tanlanadi', 'Darajangiz va qulay vaqtingizga mos guruh taklif qilinadi.'], ['book', 'Darslar boshlanadi', "Tizimli darslar, masala yechish va uy vazifalari bilan o'qiysiz."], ['trend', 'Natija kuzatib boriladi', "Muntazam testlar orqali o'sishingiz nazorat qilinadi."]];
  const top = DATA.topResults || []; const tests = DATA.testimonials || []; const faqs = (DATA.faqs || []).length ? DATA.faqs : DEFAULT_FAQ();
  return `
  <section class="hero2" id="bosh"><div class="hero-bg"><div class="aurora"><i></i><i></i><i></i></div></div><div class="container hero2-grid">
    <div class="hero2-copy">
      <p class="pill reveal"><span class="dot"></span>${esc(t('Guruhlarga qabul ochiq'))}</p>
      <h1 class="reveal">${esc(t("Kimyoni chuqur o'rganing."))} <span class="accent-line">${esc(t('Maqsadingizga bilim bilan erishing.'))}</span></h1>
      <p class="lead reveal">${esc(t("Boshlang'ich darajadan milliy sertifikatgacha — tizimli darslar, masala yechish va muntazam nazorat bilan kimyo kurslari."))}</p>
      <div class="aud reveal"><span class="aud-l">${esc(t('Kimlar uchun:'))}</span>${["Maktab o'quvchilari", 'Abituriyentlar', 'Milliy sertifikatga tayyorlanayotganlar'].map((x) => `<span class="aud-chip">${esc(t(x))}</span>`).join('')}</div>
      <div class="cta reveal"><a class="btn btn-primary btn-lg" href="/royxatdan-otish">${esc(t('Kursga yozilish'))}${ic('arrow')}</a><a class="btn btn-outline btn-lg" href="#kurslar">${esc(t('Kurslar bilan tanishish'))}</a></div>
      <ul class="trust reveal">
        ${st.results ? `<li><b>${st.results}</b><span>${esc(t('ta milliy sertifikat natijasi'))}</span></li>` : ''}
        ${st.best != null ? `<li><b>${st.best}%</b><span>${esc(t('eng yuqori natija'))}</span></li>` : ''}
        <li><b>${ic('users', 'icon-lg')}</b><span>${esc(t('Oflayn guruhlar'))}</span></li>
      </ul>
    </div>
    <div class="hero2-visual reveal">
      <figure class="portrait"><img src="${esc(teacher.photo_url || TEACHER_IMG)}" alt="${esc(tName)} — ${esc(t(tTitle))}" fetchpriority="high"><figcaption><span class="portrait-k">${esc(t('Sizning ustozingiz'))}</span><b>${esc(tName)}</b><span>${esc(t(tTitle))}</span></figcaption></figure>
      ${heroCard ? `<div class="hero-promo">${bannerHtml(heroCard, 'hero')}</div>` : ''}
    </div>
  </div></section>

  ${coursesSection(false)}
  ${between ? `<section class="sec-tight"><div class="container reveal">${bannerHtml(between, 'wide')}</div></section>` : ''}

  <section class="sec why2" id="afzalliklar"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Nega biz'))}</p><h2>${esc(t('Nega Best Academy?'))}</h2><p class="d">${esc(t("Darslar shunchaki o'tilmaydi — har bir mavzu tushunilgunga qadar mashq qilinadi. Kimyo mantiqiy fan, shuning uchun dastur ham mantiqiy tuzilgan."))}</p></div>
    <div class="why-list">${why.map(([i, ti, tx], n) => `<div class="why-item reveal"><span class="why-n">${String(n + 1).padStart(2, '0')}</span><span class="why-ic">${ic(i, 'icon-lg')}</span><div><h3>${esc(t(ti))}</h3><p>${esc(t(tx))}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="sec teacher2" id="ustoz"><div class="container">${(DATA.teachers || []).map((tc) => `<div class="teacher2-grid reveal">
      <figure class="teacher2-photo"><img src="${esc(tc.photo_url || TEACHER_IMG)}" alt="${esc(tc.full_name)} — ${esc(tc.title || "kimyo o'qituvchisi")}" loading="lazy"></figure>
      <div class="teacher2-body"><p class="eyebrow">${esc(t('Ustoz haqida'))}</p><h2>${esc(tc.full_name)}</h2><p class="teacher2-title">${esc(tc.title ? t(tc.title) : '')}</p>
        ${tc.bio ? `<p class="teacher2-bio">${esc(tc.bio)}</p>` : ''}
        ${tc.philosophy ? `<blockquote class="teacher2-quote">${ic('quote', 'icon-lg')}<p>${esc(tc.philosophy)}</p></blockquote>` : ''}
        <dl class="teacher2-facts">
          ${tc.specialization ? `<div><dt>${esc(t('Mutaxassislik'))}</dt><dd>${esc(tc.specialization)}</dd></div>` : ''}
          ${tc.experience ? `<div><dt>${esc(t('Tajriba'))}</dt><dd>${esc(tc.experience)}</dd></div>` : ''}
          ${tc.courses ? `<div><dt>${esc(t('Dars beradigan kurslar'))}</dt><dd>${esc(tc.courses)}</dd></div>` : ''}
          ${tc.qualifications ? `<div class="wide"><dt>${esc(t('Malaka va yutuqlar'))}</dt><dd style="white-space:pre-line">${esc(tc.qualifications)}</dd></div>` : ''}
        </dl>
        <div class="teacher2-links"><a class="btn btn-primary" href="${esc(tc.telegram_url || tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t("Telegram orqali bog'lanish"))}</a>${(tc.instagram_url || s.instagram_teacher_url) ? `<a class="btn btn-outline" href="${esc(tc.instagram_url || s.instagram_teacher_url)}" target="_blank" rel="noopener noreferrer">${ic('instagram')}Instagram</a>` : ''}</div>
      </div></div>`).join('')}
  </div></section>

  <section class="sec steps5" id="jarayon"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Qanday ishlaydi'))}</p><h2>${esc(t("O'qish jarayoni"))}</h2><p class="d">${esc(t("Ariza qoldirishdan birinchi darsgacha — hammasi sodda va tushunarli."))}</p></div>
    <ol class="timeline">${steps.map(([i, ti, tx], n) => `<li class="reveal"><span class="tl-n">${n + 1}</span><span class="tl-ic">${ic(i)}</span><h3>${esc(t(ti))}</h3><p>${esc(t(tx))}</p></li>`).join('')}</ol>
  </div></section>

  ${top.length || tests.length ? `<section class="sec results2" id="natijalar"><div class="container">
    <div class="sec-head-row reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Natijalar'))}</p><h2>${esc(t('Natijalar va fikrlar'))}</h2><p class="d">${esc(t("O'quvchilarimizning haqiqiy milliy sertifikatlari — ustiga bosib to'liq ko'rishingiz mumkin."))}</p></div><a class="link-arrow" href="/natijalar">${esc(t('Barcha natijalar'))}${st.results ? ` (${st.results})` : ''}${ic('arrow')}</a></div>
    ${top.length ? `<div class="grid g3" style="margin-top:2.25rem">${top.map((r, i) => `<div class="card res-card reveal"><button type="button" class="res-img cert" data-top="${i}" aria-label="${esc(r.student_name)} — ${esc(t('Sertifikatni ko\'rish'))}"><img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)} sertifikati" loading="lazy"><span class="rank r${i + 1}">${ic('trophy')}#${i + 1}</span><span class="zoom-hint">${ic('search')}${esc(t('Sertifikatni ko\'rish'))}</span></button>
      <div class="res-body"><p class="n">${esc(r.student_name)}</p><p class="muted" style="font-size:.8rem">${esc(r.course_name || t('Milliy sertifikat'))}${r.grade ? ` · ${esc(r.grade)}` : ''}</p>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:.6rem"><span class="h" style="font-size:1.4rem;font-weight:800;color:var(--accent-deep)">${r.percent == null ? '—' : r.percent + '%'}</span><span class="mono muted" style="font-size:.8rem">${r.score ?? '—'}/${r.max_score}</span></div></div></div>`).join('')}</div>` : ''}
    ${tests.length ? `<div class="grid g3" style="margin-top:1.25rem">${tests.map((q) => `<figure class="card quote reveal">${q.is_sample ? `<span class="sample">${esc(t('Namuna'))}</span>` : ''}<span style="color:var(--accent)">${ic('quote', 'icon-lg')}</span><blockquote>${esc(q.text)}</blockquote>${q.achievement ? `<p class="achv">${ic('award')}${esc(q.achievement)}</p>` : ''}
      <figcaption>${q.photo_url ? `<img src="${esc(q.photo_url)}" alt="${esc(q.student_name)}" loading="lazy" style="width:2.5rem;height:2.5rem;border-radius:999px;object-fit:cover">` : `<span class="avatar">${esc((q.student_name || '?').trim().charAt(0).toUpperCase())}</span>`}<div><p style="font-weight:600;font-size:.9rem">${esc(q.student_name)}</p><p class="muted" style="font-size:.75rem">${esc(q.course_name || '')}</p></div></figcaption></figure>`).join('')}</div>` : ''}
  </div></section>` : ''}

  ${mid ? `<section class="sec-tight"><div class="container reveal">${bannerHtml(mid, 'mid')}</div></section>` : ''}

  <section class="sec" id="savollar"><div class="container faq-grid">
    <div class="reveal"><div class="sec-head"><p class="eyebrow">${esc(t('Savol-javob'))}</p><h2>${esc(t("Ko'p beriladigan savollar"))}</h2><p class="d">${esc(t("Javob topilmadimi? Telegram orqali yozing — ustozning o'zi javob beradi."))}</p></div><a class="btn btn-outline" style="margin-top:1.5rem" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t('Savol berish'))}</a></div>
    <div class="reveal"><div class="acc">${faqs.map((f, i) => `<div class="acc-item"><h3><button type="button" aria-expanded="false" aria-controls="faq${i}" id="faqb${i}">${esc(f.question)}${ic('down')}</button></h3><div class="ans" id="faq${i}" role="region" aria-labelledby="faqb${i}">${esc(f.answer)}</div></div>`).join('')}</div></div>
  </div></section>

  <section class="sec contact2" id="aloqa"><div class="container">
    <div class="sec-head reveal"><p class="eyebrow">${esc(t('Aloqa'))}</p><h2>${esc(t("Savolingiz bormi? Bog'laning"))}</h2><p class="d">${esc(t("Kurs, guruh va to'lov bo'yicha savollaringizga tez javob beramiz."))}</p></div>
    <div class="contact-list reveal">
      <a class="contact-row" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer"><span class="ic-box">${ic('send', 'icon-lg')}</span><span><b>Telegram</b><span>${esc(tgHandle())}</span></span>${ic('arrow')}</a>
      ${s.phone ? `<a class="contact-row" href="tel:${esc(s.phone.replace(/\s/g, ''))}"><span class="ic-box">${ic('phone', 'icon-lg')}</span><span><b>${esc(t('Telefon'))}</b><span>${esc(s.phone)}</span></span>${ic('arrow')}</a>` : ''}
      ${s.instagram_url ? `<a class="contact-row" href="${esc(s.instagram_url)}" target="_blank" rel="noopener noreferrer"><span class="ic-box">${ic('instagram', 'icon-lg')}</span><span><b>Instagram</b><span>${esc(igHandle(s.instagram_url, 'abboshakimovich'))}</span></span>${ic('arrow')}</a>` : ''}
      ${s.instagram_teacher_url ? `<a class="contact-row" href="${esc(s.instagram_teacher_url)}" target="_blank" rel="noopener noreferrer"><span class="ic-box">${ic('instagram', 'icon-lg')}</span><span><b>${esc(t('Ustoz Instagram'))}</b><span>${esc(igHandle(s.instagram_teacher_url, 'ustoz.abbos'))}</span></span>${ic('arrow')}</a>` : ''}
      ${s.address && !/admin panelda/i.test(s.address) ? `<div class="contact-row"><span class="ic-box">${ic('pin', 'icon-lg')}</span><span><b>${esc(t('Manzil'))}</b><span>${esc(s.address)}</span></span></div>` : ''}
    </div>
  </div></section>

  <section class="final2" id="yozilish"><div class="container"><div class="final2-box reveal">
    <div class="final2-copy"><p class="eyebrow">${esc(t('Qabul ochiq'))}</p><h2>${esc(t('Bugunoq kursga yoziling'))}</h2><p>${esc(t("Qisqa formani to'ldiring — administrator siz bilan bog'lanib, mos guruhni tanlashga yordam beradi. Ariza qoldirish bepul va hech qanday majburiyat yuklamaydi."))}</p>
      <a class="final2-tg" href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">${ic('send')}${esc(t('Yoki Telegram orqali yozing'))}: ${esc(tgHandle())}</a></div>
    <div class="final2-form">${quickFormHtml()}</div>
  </div></div></section>`;
}

function pageCourses() {
  const groups = DATA.groups || [];
  return `<section class="page-head"><div class="hero-bg"></div><div class="container reveal"><p class="eyebrow">${esc(t('Kurslar'))}</p><h1>${esc(t('Kurslar va guruhlar'))}</h1><p>${esc(t("Har bir kurs alohida daraja uchun tuzilgan. Guruhlarni solishtiring va o'zingizga qulay vaqtni tanlang."))}</p></div></section>
  ${coursesSection(true)}
  <section class="sec" style="padding-top:0"><div class="container">
    <div class="sec-head reveal"><h2 style="font-size:1.6rem">${esc(t('Guruhlar jadvali'))}</h2><p class="d">${esc(t("Bo'sh joylar soni administrator tomonidan yangilanadi."))}</p></div>
    <div class="card table-wrap reveal" style="margin-top:1.5rem"><table class="t"><caption class="sr-only">${esc(t('Guruhlar jadvali'))}</caption><thead><tr><th scope="col">${esc(t('Guruh'))}</th><th scope="col">${esc(t('Kurs'))}</th><th scope="col">${esc(t('Jadval'))}</th><th scope="col">${esc(t('Joylar'))}</th><th scope="col"><span class="sr-only">${esc(t('Yozilish'))}</span></th></tr></thead><tbody>
      ${groups.length ? groups.map((g) => `<tr><td style="font-weight:600">${esc(g.name)}</td><td class="muted">${esc(g.course_name || '—')}</td><td>${esc(g.schedule || '—')}</td><td>${Math.max((g.seats_total || 0) - (g.seats_taken || 0), 0)} / ${g.seats_total || 0}</td><td style="text-align:right">${g.status === 'closed' ? `<span class="badge s-closed">${esc(t('Yopilgan'))}</span>` : `<a class="btn btn-primary btn-sm" href="/royxatdan-otish?kurs=${g.course_id}&guruh=${g.id}">${esc(t('Yozilish'))}</a>`}</td></tr>`).join('') : `<tr><td colspan="5" class="muted" style="text-align:center;padding:2rem">${esc(t('Guruhlar hozircha kiritilmagan.'))}</td></tr>`}
    </tbody></table></div></div></section>`;
}

let RES_STATE = { filter: 'all', q: '' };
async function pageResults() {
  const results = await api('/api/results');
  const pcts = results.map((r) => r.percent).filter((x) => x != null);
  const best = pcts.length ? Math.max(...pcts) : null; const avg = pcts.length ? Math.round((pcts.reduce((a, b) => a + b, 0) / pcts.length) * 10) / 10 : null;
  setTimeout(() => {
    const draw = () => {
      const q = RES_STATE.q.trim().toLowerCase();
      const list = results.map((r, i) => ({ ...r, rank: i + 1 })).filter((r) => (RES_STATE.filter === 'all' || r.exam_type === RES_STATE.filter) && (!q || [r.student_name, r.course_name].some((x) => String(x || '').toLowerCase().includes(q))));
      $('#resGrid').innerHTML = list.length ? list.map((r) => `<article class="card res-card" style="overflow:hidden">
        <button type="button" class="res-img cert" data-lb="${r.id}" aria-label="${esc(r.student_name)} — ${esc(t('Sertifikatni ko\'rish'))}"><img src="${esc(thumbOf(r.image_url))}" alt="${esc(r.student_name)} sertifikati" loading="lazy"><span class="rank ${r.rank <= 3 ? 'r' + r.rank : ''}">${r.rank}</span>${r.percent != null ? `<span class="pct">${r.percent}%</span>` : ''}${r.grade ? `<span class="grade">${esc(r.grade)}</span>` : ''}<span class="zoom-hint">${ic('search')}${esc(t('Sertifikatni ko\'rish'))}</span></button>
        <div class="res-body"><h2 class="n" style="font-size:1rem">${esc(r.student_name)}</h2><p class="muted" style="font-size:.8rem">${esc(t(labelOf(EXAM, r.exam_type) || 'Milliy sertifikat imtihoni'))}</p>
          ${r.percent != null ? `<div class="pbar" aria-hidden="true"><div style="width:${Math.min(100, r.percent)}%"></div></div><p class="mono muted" style="font-size:.72rem;margin-top:.4rem">${r.score}${r.max_score ? ' / ' + r.max_score : ''} · ${esc(t('Maksimal ballga nisbatan'))}</p>` : ''}
          <p class="muted" style="font-size:.75rem;margin-top:.6rem;display:flex;gap:.3rem;align-items:center">${ic('cal')}${fmtDate(r.exam_date)}</p>
          ${r.note ? `<p class="muted" style="font-size:.8rem;margin-top:.5rem">${esc(r.note)}</p>` : ''}</div></article>`).join('')
        : `<div class="empty" style="grid-column:1/-1"><p class="h" style="font-weight:700">${esc(t('Natija topilmadi'))}</p><p class="muted" style="font-size:.9rem;margin-top:.3rem">${esc(t("Filtrlarni o'zgartirib ko'ring yoki boshqa ismni kiriting."))}</p></div>`;
      const items = list.map((r) => ({ src: r.image_url, title: `${r.rank}. ${r.student_name}`, sub: [r.score != null ? `${r.score}${r.max_score ? ' / ' + r.max_score : ''}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || '', fmtDate(r.exam_date)].filter(Boolean).join(' · ') }));
      $$('[data-lb]').forEach((b) => (b.onclick = () => openLightbox(items, list.findIndex((r) => r.id === b.dataset.lb), { share: shareResult })));
    };
    const inp = $('#resQ'); if (inp) { inp.value = RES_STATE.q; inp.oninput = () => { RES_STATE.q = inp.value; draw(); }; }
    $$('[data-ef]').forEach((b) => (b.onclick = () => { RES_STATE.filter = b.dataset.ef; $$('[data-ef]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); draw(); }));
    if ($('#resGrid')) draw();
  });
  return `<section class="page-head"><div class="hero-bg"></div><div class="container reveal"><p class="eyebrow">${esc(t('Natijalar'))}</p><h1>${esc(t('Sertifikat natijalari'))}</h1><p>${esc(t("O'quvchilarimizning milliy sertifikatdan erishgan natijalari."))}</p></div></section>
  <section style="padding-bottom:4rem"><div class="container">
    ${results.length === 0 ? `<div class="empty">${ic('award', 'icon-lg')}<p style="margin-top:.5rem">${esc(t('Hozircha natijalar yuklanmagan.'))}</p></div>` : `
    <div class="stat-tiles">${[['trophy', 'Jami natijalar', results.length], ['trend', 'Eng yuqori natija', best == null ? '—' : best + '%'], ['chart', "O'rtacha natija", avg == null ? '—' : avg + '%']].map(([i, l, v]) => `<div class="card stat-tile"><span class="ic-box">${ic(i, 'icon-lg')}</span><div><p class="v">${v}</p><p class="muted" style="font-size:.8rem">${esc(t(l))}</p></div></div>`).join('')}</div>
    <p class="muted" style="font-size:.85rem;margin-top:1rem">${esc(t("Natijalar maksimal ballga nisbatan foiz bo'yicha saralanadi — eng yuqori natija birinchi o'rinda turadi."))}</p>
    <div class="res-tools"><div class="search">${ic('search')}<label class="sr-only" for="resQ">${esc(t("O'quvchi yoki kursni qidiring"))}</label><input class="in" id="resQ" placeholder="${esc(t("O'quvchi yoki kursni qidiring"))}"></div>
      <div class="chips" role="group">${[{ value: 'all', label: 'Barchasi' }, ...EXAM].map((e) => `<button class="chip ${RES_STATE.filter === e.value ? 'on' : ''}" aria-pressed="${RES_STATE.filter === e.value}" data-ef="${e.value}" type="button">${esc(t(e.label))}</button>`).join('')}</div></div>
    <div class="grid g3" id="resGrid"></div>`}
  </div></section>`;
}

function pageRegister() {
  const params = new URLSearchParams(location.search);
  setTimeout(() => setupForm(params.get('kurs') || '', params.get('guruh') || ''));
  return `<section class="page-head reg-head"><div class="hero-bg"></div><div class="container reg-grid">
    <div class="reveal"><p class="eyebrow">${esc(t("Ro'yxatdan o'tish"))}</p><h1>${esc(t('Kursga yozilish'))}</h1><p>${esc(t("Qisqa formani to'ldiring. Arizangiz akademiya bazasiga saqlanadi va administrator siz bilan bog'lanib, mos guruhni tanlashga yordam beradi."))}</p>
      <ul class="reg-points">${[['clock', "1 daqiqada to'ldiriladi"], ['shield', "Ma'lumotlaringiz faqat siz bilan bog'lanish uchun ishlatiladi"], ['check', "Ariza qoldirish bepul va majburiyat yuklamaydi"], ['send', `${t('Savollar uchun Telegram')}: ${tgHandle()}`]].map(([i, x]) => `<li>${ic(i)}<span>${esc(t(x))}</span></li>`).join('')}</ul></div>
    <div class="reveal">${MK().weekSignups >= 3 ? `<p class="live-proof"><span class="dot"></span>${esc(t('So\'nggi 7 kunda {n} kishi ariza qoldirdi', { n: MK().weekSignups }))}</p>` : ''}<div class="card reg-card" id="regBox"></div></div>
  </div></section>`;
}
function setupForm(defCourse, defGroup) {
  const box = $('#regBox'); if (!box) return;
  const courses = DATA.courses || []; const groups = DATA.groups || [];
  const state = { full_name: '', phone: '+998 ', course_id: courses.some((c) => c.id === defCourse) ? defCourse : '', contact_method: 'phone', comment: '', group_id: '', level: '', age: '', school: '', source: '', consent: false, more: !!defGroup };
  if (defGroup && groups.some((g) => g.id === defGroup && g.course_id === state.course_id)) state.group_id = defGroup;
  let busy = false;
  const avail = () => groups.filter((g) => g.course_id === state.course_id && g.status !== 'closed');
  const errMsg = (k, errs) => (errs[k] ? `<p class="ferr" id="err-${k}">${ic('alert')}${esc(errs[k])}</p>` : '');
  const aria = (k, errs) => (errs[k] ? `aria-invalid="true" aria-describedby="err-${k}"` : '');
  function draw(errs = {}, general = '') {
    const ag = avail();
    box.innerHTML = `<form class="form" novalidate>
      <div><label class="l" for="full_name">${esc(t('Ism va familiya'))} <span class="req" aria-hidden="true">*</span></label><input class="in ${errs.full_name ? 'err' : ''}" id="full_name" autocomplete="name" required ${aria('full_name', errs)} placeholder="${esc(t('Masalan: Ali Valiyev'))}" value="${esc(state.full_name)}">${errMsg('full_name', errs)}</div>
      <div><label class="l" for="phone">${esc(t('Telefon raqam'))} <span class="req" aria-hidden="true">*</span></label><input class="in ${errs.phone ? 'err' : ''}" id="phone" inputmode="tel" autocomplete="tel" required ${aria('phone', errs)} placeholder="+998 90 123 45 67" value="${esc(state.phone)}">${errMsg('phone', errs)}</div>
      <div><label class="l" for="course_id">${esc(t('Kurs'))} <span class="req" aria-hidden="true">*</span></label><select class="in ${errs.course_id ? 'err' : ''}" id="course_id" required ${aria('course_id', errs)}><option value="">${esc(t('Kursni tanlang'))}</option>${courses.map((c) => `<option value="${c.id}" ${c.id === state.course_id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</select>${errMsg('course_id', errs)}</div>
      <fieldset><legend class="l">${esc(t("Qanday bog'lanaylik?"))}</legend><div class="seg">${[['phone', "Telefon qo'ng'irog'i", 'phone'], ['telegram', 'Telegram', 'send']].map(([v, l, i]) => `<label><input type="radio" name="contact_method" value="${v}" ${state.contact_method === v ? 'checked' : ''}><span>${ic(i)}${esc(t(l))}</span></label>`).join('')}</div></fieldset>
      <div><label class="l" for="comment">${esc(t('Xabar'))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></label><textarea class="in" id="comment" rows="3" maxlength="1000" placeholder="${esc(t("Qulay dars vaqti yoki qo'shimcha savolingiz"))}">${esc(state.comment)}</textarea></div>
      <details class="more" ${state.more ? 'open' : ''}><summary>${esc(t("Qo'shimcha ma'lumot"))} <span class="opt">${esc(t('(ixtiyoriy)'))}</span></summary>
        <div class="row2" style="margin-top:.9rem">
          <div><label class="l" for="group_id">${esc(t('Guruh'))}</label><select class="in" id="group_id" ${!state.course_id || !ag.length ? 'disabled' : ''}><option value="">${esc(state.course_id ? (ag.length ? t('Keyinroq tanlayman') : t("Guruhlar hali e'lon qilinmagan")) : t('Avval kursni tanlang'))}</option>${ag.map((g) => `<option value="${g.id}" ${g.id === state.group_id ? 'selected' : ''}>${esc(g.name)} · ${esc(g.schedule || '')}</option>`).join('')}</select></div>
          <div><label class="l" for="level">${esc(t('Bilim darajasi'))}</label><select class="in" id="level"><option value="">${esc(t('Tanlang'))}</option>${KNOW.map((k) => `<option value="${k.value}" ${k.value === state.level ? 'selected' : ''}>${esc(t(k.label))}</option>`).join('')}</select></div>
          <div><label class="l" for="age">${esc(t('Yosh'))}</label><input class="in ${errs.age ? 'err' : ''}" id="age" inputmode="numeric" placeholder="${esc(t('Masalan: 17'))}" value="${esc(state.age)}">${errMsg('age', errs)}</div>
          <div><label class="l" for="source">${esc(t('Biz haqimizda qayerdan eshitdingiz?'))}</label><select class="in" id="source"><option value="">${esc(t('Tanlang'))}</option>${SOURCES.map((x) => `<option value="${esc(x)}" ${state.source === x ? 'selected' : ''}>${esc(t(x))}</option>`).join('')}</select></div>
          <div style="grid-column:1/-1"><label class="l" for="school">${esc(t('Maktab yoki universitet'))}</label><input class="in" id="school" placeholder="${esc(t('Masalan: 12-maktab, 11-sinf'))}" value="${esc(state.school)}"></div>
        </div></details>
      <div class="hp" aria-hidden="true"><label>Website<input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
      <div><label class="check"><input type="checkbox" id="consent" ${state.consent ? 'checked' : ''} ${aria('consent', errs)}><span>${esc(t("Ma'lumotlarim faqat men bilan bog'lanish uchun ishlatilishiga roziman"))} (<a href="/maxfiylik">${esc(t('Maxfiylik siyosati'))}</a>).</span></label>${errMsg('consent', errs)}</div>
      <div role="alert" aria-live="polite">${general ? `<div class="alert">${ic('alert')}<p>${esc(general)}</p></div>` : ''}</div>
      <button class="btn btn-primary btn-lg btn-block" type="submit" ${busy ? 'disabled aria-busy="true"' : ''}>${busy ? `${ic('loader', 'spin')}${esc(t('Yuborilmoqda...'))}` : `${ic('check')}${esc(t('Arizani yuborish'))}`}</button>
      <p class="muted form-note">${esc(t("Ariza qoldirish bepul. To'lov faqat guruh tanlanib, darslar kelishilgandan keyin."))}</p></form>`;
    const f = $('form', box);
    ['full_name', 'comment', 'school'].forEach((k) => ($('#' + k, f).oninput = (e) => (state[k] = e.target.value)));
    $('#phone', f).oninput = (e) => { state.phone = maskPhone(e.target.value); e.target.value = state.phone; };
    $('#age', f).oninput = (e) => { state.age = e.target.value.replace(/\D/g, '').slice(0, 2); e.target.value = state.age; };
    $('#course_id', f).onchange = (e) => { state.course_id = e.target.value; state.group_id = ''; draw(); };
    ['group_id', 'level', 'source'].forEach((k) => ($('#' + k, f).onchange = (e) => (state[k] = e.target.value)));
    $$('input[name="contact_method"]', f).forEach((r) => (r.onchange = () => (state.contact_method = r.value)));
    $('details', f).ontoggle = (e) => (state.more = e.target.open);
    $('#consent', f).onchange = (e) => (state.consent = e.target.checked);
    bindLinks(f);
    f.onsubmit = async (e) => {
      e.preventDefault(); if (busy) return;
      const errs = {};
      if (state.full_name.trim().length < 3) errs.full_name = t("Ism va familiyani to'liq kiriting.");
      if (phoneDigits(state.phone).length !== 9) errs.phone = t("Telefon raqam +998 XX XXX XX XX ko'rinishida bo'lishi kerak.");
      if (!state.course_id) errs.course_id = t('Kursni tanlang.');
      if (state.age && (Number(state.age) < 6 || Number(state.age) > 99)) errs.age = t("Yoshni to'g'ri kiriting.");
      if (!state.consent) errs.consent = t("Ma'lumotlarni qayta ishlashga rozilik bering.");
      if (Object.keys(errs).length) { if (errs.age) state.more = true; draw(errs); const first = $('[aria-invalid="true"]', box); first && first.focus(); return; }
      busy = true; draw();
      try {
        const r = await api('/api/apply', { method: 'POST', body: { ...state, utm: sessionStorage.getItem('ba-utm') || '', website: ($('#website') || {}).value || '', full_name: state.full_name.trim(), age: state.age ? Number(state.age) : null, consent: true } });
        busy = false;
        if (r && r.ok) { track.lead((DATA.courses.find((c) => c.id === state.course_id) || {}).title || ''); localStorage.setItem('ba-last-app', JSON.stringify({ id: r.applicationId, phone: state.phone })); box.innerHTML = successHtml(r.applicationId, state.contact_method); afterSuccess($('#successBox')); return; }
        if (r && r.fields && Object.keys(r.fields).length) { const tr = {}; for (const k in r.fields) tr[k] = t(r.fields[k]); return draw(tr); }
        draw({}, applyError(r));
      } catch { busy = false; draw({}, t('Internet aloqasi uzildi. Arizani qaytadan yuborishga harakat qiling.')); }
    };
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
    <div style="max-width:30rem;margin:0 auto" class="card"><div style="padding:2rem">
      <span class="ic-box">${ic('atom', 'icon-lg')}</span><h1 style="font-size:1.6rem;margin-top:1rem">${esc(t('Arizangiz holatini tekshiring'))}</h1>
      <p style="font-size:.9rem">${esc(t("Ariza raqami va telefon raqamingizni kiriting — ariza holati, to'lov va administrator izohini ko'rasiz."))}</p>
      <form class="form" id="cabForm" style="margin-top:1.5rem"><div><label class="l" for="cabId">${esc(t('Ariza raqami (ixtiyoriy)'))}</label><input class="in mono" id="cabId" placeholder="BA-100001" value="${esc(last?.id || '')}"></div>
        <div><label class="l" for="cabPhone">${esc(t('Telefon raqam'))} <span class="req">*</span></label><input class="in" id="cabPhone" inputmode="tel" placeholder="+998 90 123 45 67" value="${esc(last?.phone || '+998 ')}" required></div>
        <button class="btn btn-primary btn-block" style="height:3rem" type="submit">${ic('search')}${esc(t('Tekshirish'))}</button></form><div id="cabErr" role="alert"></div>
    </div></div></div></section>`;
}
function showCabinet(r) {
  const a0 = r.applications[0];
  $('#cabRoot').innerHTML = `<div class="reg-grid">
    <div style="display:grid;gap:1rem;align-content:start">
      <div class="card" style="padding:1.5rem"><span class="ic-box">${ic('user', 'icon-lg')}</span><p class="h" style="font-weight:800;font-size:1.15rem;margin-top:1rem">${esc(a0.full_name)}</p><p class="muted" style="font-size:.8rem">${esc(t('Shaxsiy kabinet'))}</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:.75rem;padding:0" id="cabOut">${ic('logout')}${esc(t('Chiqish'))}</button></div>
      <div class="card" style="padding:1.5rem"><p class="h" style="font-weight:700;display:flex;gap:.5rem;align-items:center"><span style="color:var(--accent)">${ic('mega')}</span>${esc(t("E'lonlar"))}</p>
        <div style="display:grid;gap:.75rem;margin-top:.75rem">${r.announcements.length ? r.announcements.map((n) => `<div style="background:var(--tint-soft);border-radius:1rem;padding:1rem"><p style="font-weight:600;font-size:.9rem">${esc(n.title)}</p><p class="muted" style="font-size:.8rem;margin-top:.25rem;white-space:pre-line">${esc(n.body)}</p><p class="mono muted" style="font-size:10px;margin-top:.5rem">${fmtDateTime(n.created_date)}</p></div>`).join('') : `<p class="muted" style="font-size:.8rem">${esc(t("Hozircha e'lonlar yo'q."))}</p>`}</div></div>
    </div>
    <div><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:1.35rem;font-weight:800">${esc(t('Mening arizalarim'))}</h2><a href="/royxatdan-otish" style="color:var(--accent);font-weight:600;font-size:.9rem">${esc(t('Yangi ariza'))}</a></div>
      <div style="display:grid;gap:.75rem;margin-top:1rem">${r.applications.map((a) => `<div class="card" style="padding:1.25rem">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;align-items:center"><span class="mono" style="font-size:.8rem;font-weight:600;color:var(--accent)">${esc(a.application_id)}</span><div style="display:flex;gap:.4rem"><span class="badge ${STATUS_CLS[a.status] || 'st-new'}">${esc(t(STATUS[a.status] || a.status))}</span><span class="badge pay-${a.payment_status}">${esc(t(PAY[a.payment_status] || ''))}</span></div></div>
        <p class="h" style="font-weight:700;margin-top:.75rem">${esc(a.course_name)}</p>
        <p class="muted" style="font-size:.8rem;margin-top:.4rem">${esc(a.group_name || t('Guruh hali tanlanmagan'))} · ${esc(t('Ariza yuborilgan'))}: ${fmtDateTime(a.created_date)}</p>
        ${a.admin_note ? `<p style="margin-top:.75rem;background:#fff9ec;color:#7a4a08;border-radius:.75rem;padding:.75rem;font-size:.8rem">${esc(a.admin_note)}</p>` : ''}</div>`).join('')}</div>
      <p class="muted" style="font-size:.8rem;margin-top:1rem">${esc(t("Ariza holati administrator tomonidan yangilanadi. Savollar bo'lsa, Telegram orqali yozing."))}</p></div></div>`;
  $('#cabOut').onclick = () => { localStorage.removeItem('ba-last-app'); go('/kabinet'); };
  bindLinks($('#cabRoot'));
}

// ---------------- legal pages ----------------
function legal(title, updated, sections) {
  return `<section class="page-head"><div class="hero-bg"></div><div class="container"><p class="eyebrow">${esc(S().academy_name || 'Best Academy')}</p><h1>${esc(title)}</h1><p>${esc(updated)}</p></div></section>
  <section class="legal"><div class="container legal-body">${sections.map(([h, p]) => `<h2>${esc(h)}</h2>${p.map((x) => `<p>${esc(x)}</p>`).join('')}`).join('')}
    <p class="legal-contact">${esc(t("Savollar bo'lsa:"))} <a href="${esc(tgUrl())}" target="_blank" rel="noopener noreferrer">Telegram ${esc(tgHandle())}</a>${S().phone ? ` · <a href="tel:${esc(S().phone.replace(/\s/g, ''))}">${esc(S().phone)}</a>` : ''}</p></div></section>`;
}
const pagePrivacy = () => legal('Maxfiylik siyosati', 'Oxirgi yangilanish: 2026-yil 18-dekabr', [
  ["Qanday ma'lumotlar yig'iladi", ["Ariza qoldirganingizda: ismingiz, telefon raqamingiz, tanlagan kursingiz, bog'lanish usuli va o'zingiz yozgan xabar. Ixtiyoriy ravishda: guruh, bilim darajasi, yosh, maktab va bizni qayerdan eshitganingiz.", "Saytda reklama ko'rsatilganda faqat kunlik umumiy sonlar (necha marta ko'rildi va bosildi) hisoblanadi — bu sizning shaxsingizga bog'lanmaydi."]],
  ["Ma'lumotlar nima uchun ishlatiladi", ["Faqat siz bilan bog'lanish, mos guruhni tanlash va o'qish jarayonini tashkil qilish uchun. Ma'lumotlaringiz sotilmaydi va reklama maqsadida uchinchi shaxslarga berilmaydi."]],
  ["Saqlash va himoya", ["Ma'lumotlar himoyalangan ma'lumotlar bazasida saqlanadi va faqat akademiya administratoriga ko'rinadi. Admin paneliga kirish maxfiy kod bilan himoyalangan."]],
  ["Analitika", ["Agar akademiya Meta Pixel yoki Google Analytics'ni yoqsa, bu xizmatlar sahifa ko'rishlari va ariza yuborilgani haqida anonim statistikani yig'adi. Ular o'chirilgan holatda hech qanday tashqi kuzatuv ishlamaydi."]],
  ["Sizning huquqlaringiz", ["Istalgan vaqtda ma'lumotlaringizni ko'rish, tuzatish yoki o'chirishni so'rashingiz mumkin — Telegram yoki telefon orqali murojaat qiling."]],
]);
const pageTerms = () => legal('Foydalanish shartlari', 'Oxirgi yangilanish: 2026-yil 18-dekabr', [
  ['Umumiy', ["Ushbu sayt Best Academy o'quv markazining kurslari haqida ma'lumot beradi va kursga yozilish uchun ariza qabul qiladi."]],
  ['Ariza', ["Ariza qoldirish bepul va hech qanday majburiyat yuklamaydi. Ariza — kursga qiziqish bildirish; guruhga qabul qilish administrator bilan kelishilgandan so'ng amalga oshadi."]],
  ["Narxlar va jadval", ["Saytdagi narxlar, jadval va bo'sh joylar soni ma'lumot uchun berilgan va o'zgarishi mumkin. Aniq shartlar administrator bilan kelishiladi."]],
  ['Natijalar', ["Natijalar bo'limidagi sertifikatlar o'quvchilarimizning haqiqiy natijalari. Ular ma'lumot uchun ko'rsatiladi va boshqa o'quvchilarning natijasini kafolatlamaydi."]],
  ['Mualliflik huquqi', ["Saytdagi matn, rasm va materiallar Best Academy'ga tegishli. Ruxsatsiz nusxa olish taqiqlanadi."]],
]);

// ---------------- router ----------------
const ROUTES = { '/': pageHome, '/kurslar': pageCourses, '/natijalar': pageResults, '/royxatdan-otish': pageRegister, '/kabinet': pageCabinet, '/maxfiylik': pagePrivacy, '/shartlar': pageTerms };
const DESCS = {
  '/': "Best Academy — boshlang'ich darajadan milliy sertifikatgacha kimyo kurslari. Oflayn guruhlar, tizimli darslar, muntazam nazorat. Kursga onlayn yoziling.",
  '/kurslar': "Best Academy kimyo kurslari va guruhlar jadvali: daraja, dars vaqti, bo'sh joylar. Kursga onlayn yoziling.",
  '/natijalar': "Best Academy o'quvchilarining kimyo fanidan milliy sertifikat natijalari va to'liq sertifikat rasmlari.",
  '/royxatdan-otish': "Best Academy kimyo kurslariga yozilish — 1 daqiqada bepul ariza qoldiring.",
  '/kabinet': "Best Academy: ariza holatini ariza raqami va telefon orqali tekshirish.",
  '/maxfiylik': "Best Academy maxfiylik siyosati: qanday ma'lumotlar yig'iladi va qanday himoyalanadi.",
  '/shartlar': 'Best Academy saytidan foydalanish shartlari.',
};
const TITLES = { '/': 'Best Academy — Kimyo kurslari va milliy sertifikatga tayyorgarlik', '/kurslar': 'Kurslar va guruhlar — Best Academy', '/natijalar': 'Sertifikat natijalari — Best Academy', '/royxatdan-otish': 'Kursga yozilish — Best Academy', '/kabinet': 'Ariza holati — Best Academy', '/maxfiylik': 'Maxfiylik siyosati — Best Academy', '/shartlar': 'Foydalanish shartlari — Best Academy' };
async function renderPage() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  const fn = ROUTES[path] || pageHome;
  document.title = TITLES[path] || TITLES['/'];
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = DESCS[path] || DESCS['/'];
  const can = document.querySelector('link[rel="canonical"]'); if (can) can.href = location.origin + (path === '/' ? '/' : path);
  $('#app').innerHTML = await fn();
  afterRender();
  track.page();
  if (typeof FX !== 'undefined') FX.Snow.refresh();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView(), 30); } else window.scrollTo(0, 0);
}
function afterRender() {
  bindLinks(document);
  $$('[data-course]').forEach((b) => (b.onclick = () => openCourse(b.dataset.course)));
  $$('.acc-item button').forEach((b) => (b.onclick = () => { const it = b.closest('.acc-item'); const open = !it.classList.contains('open'); it.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open)); }));
  const top = (DATA && DATA.topResults) || [];
  $$('[data-top]').forEach((b) => (b.onclick = () => openLightbox(top.map((r, i) => ({ src: r.image_url, title: `#${i + 1} ${r.student_name}`, sub: [r.score != null ? `${r.score}/${r.max_score}` : '', r.percent != null ? `${r.percent}%` : '', r.grade || ''].filter(Boolean).join(' · ') })), Number(b.dataset.top), { share: shareResult })));
  setupQuickForm(); watchCampaigns(); tickDeadlines();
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
  $$('a[href^="#"]', root).forEach((a) => { if (a.dataset.boundHash) return; a.dataset.boundHash = '1'; a.addEventListener('click', (e) => { const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); } }); });
}
function renderAll() { renderHeader(); renderFooter(); renderMobileBar(); renderPage(); }
window.addEventListener('popstate', renderPage);
window.addEventListener('scroll', () => $('#header').classList.toggle('scrolled', window.scrollY > 12), { passive: true });

(async function init() {
  document.documentElement.lang = I18N.lang;
  await loadI18n();
  for (const l of ['ru', 'en']) I18N.dict[l] = { ...(I18N.dict[l] || {}), ...EXTRA[l] };
  try { DATA = await api('/api/public'); } catch { DATA = { settings: {}, courses: [], groups: [], teachers: [], faqs: [], testimonials: [], topResults: [], marketing: {} }; }
  applyTheme();
  setupTracking();
  if (typeof FX !== 'undefined') { if (!(MK().fx && MK().fx.intro === false)) FX.intro(); FX.ripples(); }
  renderAll();
  startFx();
  setupPopup();
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!localStorage.getItem('ba-mode')) { applyTheme(); renderHeader(); } });
})();
