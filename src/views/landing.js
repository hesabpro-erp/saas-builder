import { esc, icon, publicNav, publicFooter, doc, brandName, getLang } from './layout.js';
import { num, money, arShortDate } from '../format.js';

const CARDS = {
  ar: [
    { title: 'تسجيل ودخول', sub: 'جاهز', photo: 'cat-signup.jpg', meta: 'دعوة مستخدمين وأدوار جاهزة' },
    { title: 'تعدد العملاء', sub: 'جاهز', photo: 'cat-tenants.jpg', meta: 'كل عميل بمساحته ونطاقه' },
    { title: 'الفوترة', sub: 'قابلة للتعديل', photo: 'cat-invoice.jpg', meta: 'فواتير شهرية وتذكير تلقائي' },
    { title: 'هوية مخصصة', sub: 'White Label', photo: 'cat-brand.jpg', meta: 'شعارك وألوانك على نطاقك' },
  ],
  en: [
    { title: 'Sign-up and sign-in', sub: 'Ready', photo: 'cat-signup.jpg', meta: 'Invite users and assign roles' },
    { title: 'Multiple tenants', sub: 'Ready', photo: 'cat-tenants.jpg', meta: 'Each customer with its own space and domain' },
    { title: 'Billing', sub: 'Configurable', photo: 'cat-invoice.jpg', meta: 'Monthly invoices with automatic reminders' },
    { title: 'Your own brand', sub: 'White label', photo: 'cat-brand.jpg', meta: 'Your logo and colours on your domain' },
  ],
};

const C = {
  ar: {
    h1: 'نظام بُنيان لإدارة العملاء والتشغيل',
    lead: 'نظام واحد على الكمبيوتر والموبايل، بالعربي والإنجليزي: عملاء ومساحاتهم، فواتير، صلاحيات وسجلات، جاهز من أول يوم.',
    cta1: 'دخول', seriesName: 'إيراد مُفوتر يوميًا',
    kpi: ['عميل على النظام', 'فاتورة صادرة', 'إيراد مُحصّل'],
    phoneHead: 'مساحة العمل',
    phoneRows: [['تسجيل ودخول', 'جاهز'], ['تعدد العملاء', 'جاهز'], ['الفوترة', 'قابلة للتعديل'], ['هوية مخصصة', 'White Label']],
    tenantsHead: 'كل ما يحتاجه تشغيل العملاء',
    tenantsLead: (k) => `${num(k.total)} عميلًا على النظام، ${num(k.active)} منهم نشط.`,
    features: [
      ['صلاحيات RBAC', 'أدوار ونطاقات لكل فريق، بدون مشاركة بيانات الدفع.'],
      ['فواتير ومتابعة', (k) => `${num(k.invoices)} فاتورة صادرة، مع تذكير تلقائي للمتأخرة.`],
      ['قياس الاستخدام', 'طلبات API ومستخدمون وتخزين لكل عميل.'],
      ['إطلاق تدريجي', 'تفعيل الميزات بنسب مئوية لكل عميل.'],
    ],
    capsHead: 'قدرات جاهزة للتفعيل',
    capsLead: 'كل قدرة صورة حقيقية لها، وتُدار من اللوحة.',
    docsHead: 'للمطورين',
    docsLead: 'مفاتيح API ووثائق جاهزة، وتكامل مع الفوترة والنشر.',
    docs: [
      ['واجهة برمجية كاملة', 'مفاتيح لكل بيئة ونطاقات صلاحيات', 'API'],
      ['سجلات ومراقبة', 'كل حدث على المنصة قابل للتتبع', 'سجلات'],
      ['وثائق المطورين', 'أمثلة جاهزة لكل نقطة نهاية', 'وثائق'],
    ],
    ctaHead: 'ادخل على النظام',
    ctaLead: (k) => `${num(k.total)} عميل على النظام و${num(k.invoices)} فاتورة صادرة.`,
    ctaBtn: 'دخول اللوحة',
    title: 'بُنيان · نظام إدارة العملاء والتشغيل',
    desc: 'نظام بُنيان: عملاء ومساحاتهم، فواتير، استخدام وصلاحيات.',
  },
  en: {
    h1: 'Bunyan, the system we run our business on',
    lead: 'One system on desktop and mobile, in Arabic and English: customers and their workspaces, invoices, permissions and logs, ready from day one.',
    cta1: 'Sign in',
    kpi: ['Customers on the system', 'Invoices issued', 'Revenue collected'],
    phoneHead: 'Workspace',
    phoneRows: [['Sign-up and sign-in', 'Ready'], ['Multiple tenants', 'Ready'], ['Billing', 'Configurable'], ['Your own brand', 'White label']],
    tenantsHead: 'Everything running customers needs',
    tenantsLead: (k) => `${num(k.total)} customers on the system, ${num(k.active)} of them active.`,
    features: [
      ['RBAC permissions', 'Roles and scopes for every team, without sharing payment data.'],
      ['Invoices and follow-up', (k) => `${num(k.invoices)} invoices issued, with automatic reminders for late ones.`],
      ['Usage metering', 'API calls, users and storage for every customer.'],
      ['Gradual rollout', 'Switch features on by percentage for each customer.'],
    ],
    capsHead: 'Capabilities you can switch on',
    capsLead: 'Every capability has a real photo of its own and is managed from the dashboard.',
    docsHead: 'For developers',
    docsLead: 'API keys and ready documentation, with billing and deployment built in.',
    docs: [
      ['A complete API', 'A key per environment, with scoped permissions', 'API'],
      ['Logs and monitoring', 'Every event on the platform can be traced', 'Logs'],
      ['Developer docs', 'Ready examples for every endpoint', 'Docs'],
    ],
    ctaHead: 'Open the system',
    ctaLead: (k) => `${num(k.total)} customers on the system and ${num(k.invoices)} invoices issued.`,
    ctaBtn: 'Open the dashboard',
    seriesName: 'Revenue billed per day',
    title: 'Bunyan · Customer and operations system',
    desc: 'Bunyan: customers and their workspaces, invoices, usage and permissions.',
  },
};
function copy() { return C[getLang() === 'en' ? 'en' : 'ar']; }

export function landingPage({ kpis, series, plans, onboarding, caps }) {
  const t = copy();
  const cards = CARDS[getLang() === 'en' ? 'en' : 'ar'];
  const max = Math.max(...series.map((d) => d.billed), 1);
  const bars = series.map((d, i) => (d.billed > 0
    ? `<span class="${i % 2 ? 'alt' : ''}" style="height:${Math.max(10, Math.round((d.billed / max) * 100))}%" title="${money(d.billed)}"></span>`
    : '<span class="zero" title="0 EGP"></span>')).join('');
  const last = series.length - 1;
  const marks = [...new Set([0, Math.floor(last / 2), last])];

  const body = `${publicNav({ active: getLang() === 'en' ? 'Home' : 'الرئيسية' })}
<section class="hero">
  <div class="hero-inner">
    <div>
      <h1>${t.h1}</h1>
      <p>${t.lead}</p>
      <div class="hero-actions">
        <a class="btn btn-cta" href="/login">${t.cta1}</a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="hero-card">
        <div class="mini-grid">
          <div class="mini-kpi"><div class="v">${num(kpis.total)}</div><div class="l">${t.kpi[0]}</div></div>
          <div class="mini-kpi"><div class="v">${num(kpis.invoices)}</div><div class="l">${t.kpi[1]}</div></div>
          <div class="mini-kpi"><div class="v">${money(kpis.collected)}</div><div class="l">${t.kpi[2]}</div></div>
        </div>
        <div class="aq-bars">${bars}</div>
        <div class="aq-axis">${marks.map((i, n) => `<span${n === 1 ? ' class="mid"' : ''}>${arShortDate(series[i].day)}</span>`).join('')}</div>
        <div class="aq-name"><i></i>${t.seriesName}</div>
      </div>
      <div class="phone-mock">
        <div class="phone-screen">
          <div class="phone-head">${t.phoneHead}</div>
          <div class="phone-rows">
            ${t.phoneRows.map(([a, b]) => `<div class="phone-row">${a} <span>${b}</span></div>`).join('\n            ')}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="tenants">
  <div class="section-head"><h2>${t.tenantsHead}</h2><p>${t.tenantsLead(kpis)}</p></div>
  <div class="cards-4">
    ${cards.map((c) => `<article class="listing-card">
      <div class="listing-thumb"><img src="/img/${c.photo}" alt="${esc(c.title)}" loading="lazy" /><span class="tag">${esc(c.sub)}</span></div>
      <div class="listing-body"><h3>${esc(c.title)}</h3><div class="sub">${esc(c.meta)}</div></div>
    </article>`).join('\n    ')}
  </div>
</section>

<section class="section" id="features" style="padding-top:0">
  <div class="feature-grid">
    ${t.features.map(([h, p], i) => `<div class="feature"><div class="ico">${icon(['shield', 'card', 'chart', 'flag'][i] || 'shield', 20)}</div><h3>${h}</h3><p>${typeof p === 'function' ? p(kpis) : p}</p></div>`).join('\n    ')}
  </div>
</section>

<section class="section" style="background:#fff;max-width:none;padding:44px 0">
  <div style="max-width:1200px;margin:0 auto;padding:0 22px">
    <div class="section-head"><h2>${t.capsHead}</h2><p>${t.capsLead}</p></div>
    <div class="cards-6">
      ${caps.map((c) => `<article class="listing-card">
        <div class="listing-thumb"><img src="/img/${c.photo}" alt="${esc(c.title)}" loading="lazy" /></div>
        <div class="listing-body"><h3>${esc(c.title)}</h3><div class="sub">${esc(c.sub)}</div></div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="docs" style="padding-top:0">
  <div class="section-head"><h2>${t.docsHead}</h2><p>${t.docsLead}</p></div>
  <div class="cards-3">
    ${['cap-api.jpg', 'cap-logs.jpg', 'cap-docs.jpg'].map((photo, i) => `<article class="listing-card">
      <div class="listing-thumb"><img src="/img/${photo}" alt="${esc(t.docs[i][0])}" loading="lazy" /><span class="tag">${esc(t.docs[i][2])}</span></div>
      <div class="listing-body"><h3>${t.docs[i][0]}</h3><div class="sub">${t.docs[i][1]}</div></div>
    </article>`).join('\n    ')}
  </div>
</section>

<div class="cta-band"><div class="section">
  <div><h2>${t.ctaHead}</h2><p>${t.ctaLead(kpis)}</p></div>
  <a class="btn btn-cta" href="/login">${t.ctaBtn}</a>
</div></div>
${publicFooter()}`;

  return doc({ title: t.title, description: t.desc, body });
}
