import { getSetting } from '../db.js';
import { translateHtml, dirFor, setLangState, DATA_EN, DICT, pick } from '../i18n.js';

export function esc(value) {
  return String(pick(value))
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

let CURRENT_LANG = 'ar';
export function setLang(lang) { CURRENT_LANG = lang === 'en' ? 'en' : 'ar'; setLangState(CURRENT_LANG); }
export function getLang() { return CURRENT_LANG; }
export const T = (ar, en) => (CURRENT_LANG === 'en' ? en : ar);

export function initial(name) {
  const bare = String(name || '').trim();
  const first = bare.split(' ')[0];
  if (getLang() !== 'en') return first.slice(0, 1);
  return (DATA_EN[first] || DATA_EN[bare] || DICT[first] || DICT[bare] || first).slice(0, 1);
}

export function doc({ title, description = '', body, bodyClass = '', lang = CURRENT_LANG }) {
  const html = `<!doctype html>
<html lang="${lang}" dir="${dirFor(lang)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="preload" href="/fonts/Tajawal-700.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/styles.css" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</head>
<body class="${esc(bodyClass)} lang-${lang}">
${body}
</body>
</html>`;
  return translateHtml(html, lang);
}

const ICONS = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
  inbox: '<path d="M3 12l3-7h12l3 7v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 12h5l1 2h6l1-2h5"/>',
  ticket: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M12 9v6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v18h6a2 2 0 0 0 2-2z"/>',
  chat: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  zap: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  star: '<path d="M12 4l2.4 5 5.6.8-4 4 .9 5.6L12 16.8 7.1 19.4 8 13.8l-4-4 5.6-.8z"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4M12.5 16V8M17 16v-6"/>',
  shield: '<path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.5a3.4 3.4 0 0 1 0 6.6"/><path d="M18 20a5.6 5.6 0 0 0-2-4.3"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.5 20a2 2 0 0 0 3 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
  bolt: '<path d="M12 3v6l5 3-5 3v6"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V8a4 4 0 0 1 8 0v2"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  bug: '<circle cx="12" cy="13" r="5"/><path d="M12 8V5M8 6l1.5 2M16 6l-1.5 2M6 13H3M21 13h-3M7 18l-2 2M17 18l2 2"/>',
  megaphone: '<path d="M4 10v4l12 5V5z"/><path d="M16 9h3a2 2 0 0 1 0 4h-3"/><path d="M7 14v4a2 2 0 0 0 4 0v-2"/>',
  flag: '<path d="M5 21V4h9l-1 3h6l-2 5 2 5h-6l-1-3H5"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9.5" cy="15" r="1.2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M17 4h3v3"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v18h6a2 2 0 0 0 2-2z"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};

export function icon(name, size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

export function globeIcon() {
  return `<svg class="globe" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>`;
}

export function logoMark(size = 30) {
  return `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#1b1f3b"/><path d="M11 34V15l13-6 13 6v19" fill="none" stroke="#f08a3c" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 34V22h14v12" fill="none" stroke="#f08c3c" stroke-width="3.2" stroke-linejoin="round"/><path d="M22 34v-6h4v6" fill="none" stroke="#ffc79a" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
}

export function brandName() { return getLang() === 'en' ? 'Bunyan' : 'بُنيان'; }

// One page for every failure: a title, a sentence and a way back. Never an exception,
// never a database string, never a bare paragraph.
export function errorPage({ code = 500, title, body }) {
  const en = getLang() === 'en';
  const html = `<div class="err-wrap"><div class="err-card">
  <div class="err-brand"><a class="brand" href="/">${brand()}</a></div>
  <div class="err-code">${code}</div>
  <h1>${esc(title)}</h1>
  <p>${esc(body)}</p>
  <div class="err-actions">
    <a class="btn btn-cta" href="/app">${en ? 'Back to the console' : 'العودة إلى اللوحة'}</a>
    <a class="btn btn-outline" href="/">${en ? 'Back to the site' : 'العودة إلى الموقع'}</a>
  </div>
</div></div>`;
  return doc({ title: `${title} · ${brandName()}`, description: title, body: html });
}
export const BRAND = 'بُنيان';

export function brand({ light = false } = {}) {
  const sub = getLang() === 'en' ? 'Customer and operations system' : 'نظام إدارة العملاء والتشغيل';
  return `${logoMark(28)}<span class="brand-text"><span class="brand-word">${brandName()}</span><span class="brand-sub">${sub}</span></span>`;
}

export function langSwitch(lang = CURRENT_LANG) {
  const other = lang === 'en' ? 'ar' : 'en';
  const label = lang === 'en' ? 'عربي' : 'EN';
  return `<a class="lang-pill" href="/lang/${other}" aria-label="Switch language">${globeIcon()}<span>${label}</span></a>`;
}

export function publicNav({ active = '' } = {}) {
  const en = getLang() === 'en';
  const links = en
    ? [['/', 'Home'], ['/#features', 'Capabilities'], ['/#tenants', 'Tenants'], ['/#docs', 'Developers']]
    : [['/', 'الرئيسية'], ['/#features', 'القدرات'], ['/#tenants', 'المستأجرون'], ['/#docs', 'المطورون']];
  return `<header class="nav">
  <div class="nav-inner">
    <a class="brand" href="/">${brand()}</a>
    <nav class="nav-links">
      ${links.map(([href, label]) => `<a href="${href}"${active === label ? ' class="on"' : ''}>${label}</a>`).join('\n      ')}
    </nav>
    <div class="nav-actions">
      ${langSwitch()}
      <a class="btn btn-cta" href="/login">${getLang() === 'en' ? 'Sign in' : 'دخول'}</a>
    </div>
  </div>
</header>`;
}

export function publicFooter() {
  const en = getLang() === 'en';
  const F = en ? {
    lead: 'Customers and their workspaces, invoices, usage and permissions in one place, on desktop and mobile.',
    c1: 'Platform', l1: ['Tenants', '/#tenants'], l2: ['Capabilities', '/#features'], l3: ['Developers', '/#docs'], l4: ['Sign in', '/login'],
    c2: 'Contact', c3: 'Support',
    s1: 'User guide', s2: 'FAQ', s3: 'Service agreement',
    hours: '9 AM to 6 PM',
    note: `© 2026 Bunyan. All rights reserved.`,
  } : {
    lead: 'عملاء ومساحاتهم، فواتير واستخدام وصلاحيات في مكان واحد، على الكمبيوتر والموبايل.',
    c1: 'المنصة', l1: ['المستأجرون', '/#tenants'], l2: ['القدرات', '/#features'], l3: ['المطورون', '/#docs'], l4: ['تسجيل الدخول', '/login'],
    c2: 'التواصل', c3: 'الدعم',
    s1: 'دليل الاستخدام', s2: 'الأسئلة الشائعة', s3: 'اتفاقية الخدمة',
    hours: esc(getSetting('work_hours', '٩ ص — ٦ م')),
    note: `© 2026 بُنيان. جميع الحقوق محفوظة.`,
  };
  return `<footer class="footer">
  <div class="footer-inner">
    <div>
      <a class="brand" href="/">${brand()}</a>
      <p style="color:#5f6785;font-size:13.5px;max-width:320px;margin-top:8px">${F.lead}</p>
    </div>
    <div><h4>${F.c1}</h4><ul>
      <li><a href="${F.l1[1]}">${F.l1[0]}</a></li><li><a href="${F.l2[1]}">${F.l2[0]}</a></li>
      <li><a href="${F.l3[1]}">${F.l3[0]}</a></li><li><a href="${F.l4[1]}">${F.l4[0]}</a></li>
    </ul></div>
    <div><h4>${F.c2}</h4><ul>
      <li>${esc(getSetting('support_email', 'support@bunyan.app'))}</li>
      <li dir="ltr" style="text-align:${en ? 'left' : 'right'}">${esc(getSetting('support_phone', '0100 774 2211'))}</li>
      <li>${F.hours}</li>
    </ul></div>
    <div><h4>${F.c3}</h4><ul><li>${F.s1}</li><li>${F.s2}</li><li>${F.s3}</li></ul></div>
  </div>
  <div class="note">${F.note}</div>
</footer>`;
}

const NAV = [
  ['/app', 'لوحة التحكم', 'Dashboard', 'home'],
  ['/app/marketing', 'محتوى الموقع', 'Site content', 'megaphone'],
  ['/app/tenants', 'المستأجرون', 'Tenants', 'users'],
  ['/app/rbac', 'الصلاحيات', 'RBAC', 'shield'],
  ['/app/billing', 'الفوترة', 'Billing', 'card'],
  ['/app/usage', 'قياس الاستخدام', 'Usage', 'chart'],
  ['/app/flags', 'أعلام الميزات', 'Feature flags', 'flag'],
  ['/app/branding', 'الهوية والتخصيص', 'Branding', 'palette'],
  ['/app/apikeys', 'مفاتيح API', 'API keys', 'key'],
  ['/app/notifications', 'التنبيهات', 'Notifications', 'bell'],
  ['/app/logs', 'السجلات', 'Logs', 'list'],
  ['/app/docs', 'وثائق المطورين', 'Docs', 'book'],
  ['/app/admin', 'الإدارة', 'Admin', 'settings'],
];

function confirmModal() {
  const en = getLang() === 'en';
  return `
<div class="modal-back" id="cmodal" hidden>
  <div class="modal-card" role="dialog" aria-modal="true">
    <h3>${en ? 'Please confirm' : 'تأكيد العملية'}</h3>
    <p id="cmodal-text"></p>
    <div class="modal-actions">
      <button class="btn btn-outline" type="button" id="cmodal-cancel">${en ? 'Cancel' : 'إلغاء'}</button>
      <button class="btn btn-danger" type="button" id="cmodal-ok">${en ? 'Delete' : 'حذف'}</button>
    </div>
  </div>
</div>
<script>
(function () {
  var back = document.getElementById('cmodal');
  if (!back) return;
  var text = document.getElementById('cmodal-text');
  var ok = document.getElementById('cmodal-ok');
  var cancel = document.getElementById('cmodal-cancel');
  var pending = null;
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.dataset || !form.dataset.confirm) return;
    if (form.dataset.confirmed === '1') return;
    e.preventDefault();
    pending = form;
    text.textContent = form.dataset.confirm;
    back.hidden = false;
    ok.focus();
  });
  function close() { back.hidden = true; pending = null; }
  ok.addEventListener('click', function () {
    if (!pending) return close();
    var form = pending;
    form.dataset.confirmed = '1';
    close();
    form.submit();
  });
  cancel.addEventListener('click', close);
  back.addEventListener('click', function (e) { if (e.target === back) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !back.hidden) close(); });
})();
</script>`;
}

export function adminShell({ user, title, active, content, flash = '', error = '' }) {
  const shell = `<div class="shell">
  <aside class="sidebar">
    <a class="side-brand" href="/app">${brand()}</a>
    <nav class="side-nav">
      ${NAV.map(([href, ar, en, ico]) => `<a href="${href}"${href === active ? ' class="active"' : ''}><span class="ico">${icon(ico, 16)}</span><span class="lbl">${T(ar, en)}</span></a>`).join('\n      ')}
    </nav>
    <div class="side-foot">
      <div class="who">${esc(user.name)}</div>
      <div>${esc(user.job_title)}</div>
      <form method="post" action="/logout" style="margin-top:8px">
        <button class="btn btn-sm btn-outline" type="submit" style="width:100%">${T('تسجيل الخروج', 'Sign out')}</button>
      </form>
    </div>
  </aside>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn topbar-toggle" type="button" onclick="document.body.classList.toggle('drawer-open')" aria-label="${T('القائمة', 'Menu')}">${icon('list', 18)}</button>
      <h1>${esc(title)}</h1>
      <span class="spacer"></span>
      <button class="icon-btn" type="button" title="${T('التنبيهات', 'Notifications')}">${icon('bell', 18)}<span class="dot">5</span></button>
      ${langSwitch()}
      <span class="user-chip"><span class="avatar">${icon('user', 15)}</span>${esc(user.name)}</span>
    </header>
    <div class="content">
      ${flash ? `<div class="alert alert-ok">${esc(flash)}</div>` : ''}
      ${error ? `<div class="alert alert-error">${esc(error)}</div>` : ''}
      ${content}
    </div>
  </div>
</div>`;
  return doc({ title: `${title} · ${brandName()}`, description: title, body: shell + confirmModal() });
}
