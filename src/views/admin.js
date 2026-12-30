import { esc, icon, initial, adminShell, getLang } from './layout.js';
import { FEAT_EN } from '../i18n.js';
import { label as statusLabel, chipOf, choices } from '../status.js';

const feat = (s) => (getLang() === 'en' ? FEAT_EN[s] || s : s);
import { num, money, pct, arShortDate, arDay, arCount } from '../format.js';

// T picks the language at render time: the Arabic source string stays the key for AR,
// the English is written out in full so the English page reads as English, not word by word.
const T = (ar, en) => (getLang() === 'en' ? en : ar);

const chip = (t, k) => `<span class="chip ${k || ''}">${esc(t)}</span>`;
// a status chip reads the code from the row and prints the label for this language
const statusChip = (kind, code) => chip(statusLabel(kind, code, getLang()), chipOf(kind, code));

const kpi = (l, v, h, cls = '') => `<div class="kpi"><div class="l">${esc(l)}</div><div class="v">${v}</div><div class="hint ${cls}">${esc(h)}</div></div>`;

function bars(series, alt) {
  const max = Math.max(...series.map((d) => d.billed), 1);
  const last = series.length - 1;
  const marks = [...new Set([0, Math.floor(last / 2), last])];
  return `<div class="chart">${series.map((d, i) => `<div class="col" title="${money(d.billed)}">
    ${d.billed > 0
      ? `<div class="bar${alt && i % 2 ? ' bar-alt' : ''}" style="height:${Math.max(6, Math.round((d.billed / max) * 100))}%"></div>`
      : '<div class="bar-zero" title="0 EGP"></div>'}
  </div>`).join('')}</div>
  <div class="chart-axis">${marks.map((i, n) => `<span${n === 1 ? ' class="mid"' : ''}>${arShortDate(series[i].day)}</span>`).join('')}</div>
  <div class="chart-name"><i></i>${T('إيراد مُفوتر يوميًا', 'Revenue billed per day')}</div>`;
}

export function dashboardPage({ user, kpis, series, tstats, istats, activity, recent, flash, error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('عميل على النظام', 'Customers on the system'), num(kpis.total), T(`${num(kpis.active)} منهم نشط`, `${num(kpis.active)} of them active`))}
    ${kpi(T('فاتورة صادرة', 'Invoices issued'), num(kpis.invoices), T(`${money(kpis.collected)} محصّلة`, `${money(kpis.collected)} collected`))}
    ${kpi(T('إيراد شهري', 'Monthly revenue'), money(kpis.mrr), T(`من ${num(kpis.active)} مستأجرًا مشتركًا`, `From ${num(kpis.active)} paying tenants`), 'up')}
  </div>

  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('الأداء خلال ١٤ يوم', 'Performance over 14 days')}</h3></div>
      <div class="card-body">${bars(series, true)}</div>
    </section>
    <section class="card">
      <div class="card-head"><h3>${T('حالة المنصة', 'Platform status')}</h3><span class="muted">${T('الآن', 'Now')}</span></div>
      <div class="card-body">
        <div class="stat-line"><span>${T('مستأجرون نشطون', 'Active tenants')}</span><b>${num(tstats.active)}</b></div>
        <div class="stat-line"><span>${T('تحت التهيئة', 'Onboarding')}</span><b>${num(tstats.trial)}</b></div>
        <div class="stat-line"><span>${T('متوقفون', 'Suspended')}</span><b>${num(tstats.stopped)}</b></div>
        <div class="stat-line"><span>${T('فواتير محصّلة', 'Invoices collected')}</span><b>${money(istats.collected)}</b></div>
        <div class="stat-line"><span>${T('مستحق لم يُحصّل', 'Outstanding')}</span><b>${money(istats.outstanding)}</b></div>
      </div>
    </section>
  </div>

  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('آخر النشاط', 'Latest activity')}</h3><a class="muted" href="/app/tenants">${T('كل المستأجرين', 'All tenants')}</a></div>
      ${activity.map((r) => `<div class="activity-row">
        <img class="thumb" src="/img/${esc(r.photo)}" alt="${esc(r.title)}" />
        <div class="grow"><div class="name">${esc(r.title)}</div><div class="meta">${esc(r.sub)}</div></div>
        ${statusChip('onboarding', r.meta)}
        <a class="btn btn-sm btn-outline" href="${esc(r.href)}">${T('عرض', 'View')}</a>
      </div>`).join('')}
    </section>
    <section class="card">
      <div class="card-head"><h3>${T('أحدث المستأجرين', 'Newest tenants')}</h3><span class="muted">${T(`${num(tstats.trial)} تحت التهيئة`, `${num(tstats.trial)} onboarding`)}</span></div>
      ${recent.slice(0, 5).map((t) => `<div class="queue-row">
        <div class="who"><b>${esc(t.name)}</b><div class="meta">${esc(t.domain)} · ${esc(t.plan)} · ${arShortDate(t.created_at)}</div></div>
        ${statusChip('tenants', t.status)}
      </div>`).join('')}
    </section>
  </div>`;
  return adminShell({ user, title: T('لوحة التحكم', 'Dashboard'), active: '/app', content, flash, error });
}

export function marketingPage({ user, kpis, plans, caps, settings , flash = '', error = ''}) {
  const get = (k) => (settings.find((s) => s.key === k) || {}).value || '';
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('عميل على النظام', 'Customers on the system'), num(kpis.total), T(`${num(kpis.active)} منهم نشط`, `${num(kpis.active)} of them active`))}
    ${kpi(T('أقسام الصفحة', 'Page sections'), '4', T('بصور وقدرات حقيقية', 'With real photos and capabilities'))}
    ${kpi(T('إيراد', 'Revenue'), money(kpis.mrr), T(`من ${num(kpis.active)} حساب نشط`, `From ${num(kpis.active)} active accounts`))}
  </div>
  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('أقسام الصفحة العامة', 'Public page sections')}</h3><span class="muted">${T('ما يراه الزائر', 'What a visitor sees')}</span></div>
      ${caps.map((c) => `<div class="activity-row">
        <img class="thumb" src="/img/${esc(c.photo)}" alt="${esc(c.title)}" />
        <div class="grow"><div class="name">${esc(c.title)}</div><div class="meta">${esc(c.sub)}</div></div>
        ${chip(T('مفعّل', 'On'), 'green')}
        <a class="btn btn-sm btn-outline" href="/#features">${T('معاينة', 'Preview')}</a>
      </div>`).join('')}
    </section>
    <aside class="card">
      <div class="card-head"><h3>${T('إعدادات الصفحة', 'Page settings')}</h3></div>
      <div class="card-body">
        <div class="stat-line"><span>${T('اسم المنصة', 'Platform name')}</span><b>${esc(get('brand_name'))}</b></div>
        <div class="stat-line"><span>${T('يوم الفوترة', 'Billing day')}</span><b>${esc(get('billing_day'))}</b></div>
        <div class="stat-line"><span>${T('الفئات', 'Categories')}</span><b>${num(plans.length)}</b></div>
        <div class="m-note" style="margin-top:10px">${T('الصفحة العامة تقرأ نفس بيانات اللوحة، فالرقام فيها هي أرقام اللوحة.', 'The public page reads the same data as this console, so its numbers are these numbers.')}</div>
      </div>
    </aside>
  </div>
  <section class="card">
    <div class="card-head"><h3>${T('فئات العملاء', 'Customer categories')}</h3></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('الفئة', 'Category')}</th><th>${T('ما تشمله', 'What it covers')}</th><th>${T('عملاء', 'Customers')}</th><th>${T('إيراد', 'Revenue')}</th></tr></thead>
      <tbody>${plans.map((p) => `<tr><td class="cell-strong">${esc(p.name)}</td>
        <td class="cell-muted">${esc(p.features.split('|').map(feat).join(' · '))}</td><td>${num(p.tenants)}</td><td class="money">${money(p.mrr)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
  return adminShell({ user, title: T('محتوى الموقع', 'Site content'), active: '/app/marketing', content, flash, error });
}

// A pager that carries the filters and the language, so page 3 is still page 3 of the same
// filtered list. It names the page it is on and how many there are, and the last page shows
// the true remainder rather than a padded one.
// the noun after a number, in the form that number takes in each language
export function counted(n, lang, forms) {
  const [one, two, few, many] = forms;
  if (lang === 'en') return n === 1 ? one : many;
  return n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10 ? few : many);
}

export function pager({ page, pages, makeHref }) {
  if (!(pages > 1)) return '';
  const en = getLang() === 'en';
  const cell = (target, label, off) => (off
    ? `<span class="page-btn is-off">${label}</span>`
    : `<a class="page-btn" href="${esc(makeHref(target))}">${label}</a>`);
  return `<div class="pager">
    ${cell(page - 1, en ? 'Previous' : 'السابق', page <= 1)}
    <span class="page-info">${en ? `Page ${page} of ${pages}` : `صفحة ${page} من ${pages}`}</span>
    ${cell(page + 1, en ? 'Next' : 'التالي', page >= pages)}
  </div>`;
}

export function tenantsPage({ user, rows, total = 0, page = 1, pages = 1, stats, onb, onbStats, opts, filters, flash = '', error = '' }) {
  const en = getLang() === 'en';
  const content = `
  <div class="kpi-grid">
    ${kpi(T('إجمالي المستأجرين', 'Total tenants'), num(stats.total), T(`${num(stats.trial)} تحت التهيئة`, `${num(stats.trial)} onboarding`))}
    ${kpi(T('نشط', 'Active'), num(stats.active), T('حساب نشط', 'Active account'), 'up')}
    ${kpi(T('قيد التهيئة', 'Onboarding'), num(onbStats.working), T(`متوسط التقدم ${pct(onbStats.avg)}`, `${pct(onbStats.avg)} average progress`))}
    ${kpi(T('متوقف', 'Suspended'), num(stats.stopped), T('أُوقف أو انتهى', 'Stopped or expired'), 'down')}
  </div>
  <div class="card"><div class="card-body">
    <form class="filter-bar" method="get" action="/app/tenants">
      <input name="q" value="${esc(filters.q)}" placeholder="${T('ابحث بالاسم أو النطاق أو المالك', 'Search by name, domain or owner')}" />
      <select name="status"><option value="">${T('كل الحالات', 'All statuses')}</option>${opts.statuses.map((s) => `<option value="${esc(s.code)}"${filters.status === s.code ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
      <select name="plan"><option value="">${T('كل الفئات', 'All categories')}</option>${opts.plans.map((s) => `<option value="${esc(s)}"${filters.plan === s ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select>
      <button class="btn" type="submit">${T('تصفية', 'Filter')}</button>
      <a class="btn btn-outline" href="/app/tenants">${T('إعادة ضبط', 'Reset')}</a>
    </form>
  </div></div>
  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('المستأجرون', 'Tenants')}</h3><span class="muted">${T(`${num(rows.length)} من ${num(total)} ${counted(total, 'ar', ['صف واحد', 'صفّان', 'صفوف', 'صف'])}`, `${num(rows.length)} of ${num(total)} ${counted(total, 'en', ['row', '', '', 'rows'])}`)}</span></div>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>${T('المستأجر', 'Tenant')}</th><th>${T('النطاق', 'Domain')}</th><th>${T('الفئة', 'Category')}</th><th>${T('المستخدمون', 'Users')}</th><th>${T('الإيراد الشهري', 'Monthly revenue')}</th><th>${T('المنطقة', 'Region')}</th><th>${T('الحالة', 'Status')}</th><th></th></tr></thead>
        <tbody>${rows.map((t) => `<tr>
          <td><div class="who-cell"><span class="avatar" style="background:${esc(t.color)};color:#fff">${esc(initial(t.name))}</span><b>${esc(t.name)}</b></div></td>
          <td class="cell-muted" data-label="${T('النطاق', 'Domain')}">${esc(t.domain)}</td>
          <td data-label="${T('الفئة', 'Category')}">${chip(t.plan, 'navy')}</td>
          <td data-label="${T('المستخدمون', 'Users')}">${num(t.users)}</td>
          <td class="money" data-label="${T('الإيراد الشهري', 'Monthly revenue')}">${t.mrr ? money(t.mrr)
            : `<span class="cell-muted">${t.status === 'active' ? T('لم تُصدر فاتورة هذا الشهر', 'Not billed this month') : T('تحت التهيئة، لم تُصدر فاتورة', 'Onboarding, not billed yet')}</span>`}</td>
          <td class="cell-muted" data-label="${T('المنطقة', 'Region')}">${esc(t.region)}</td>
          <td data-label="${T('الحالة', 'Status')}">${statusChip('tenants', t.status)}</td>
          <td class="row-actions">${t.status === 'suspended'
            ? `<form method="post" action="/app/tenants/${t.id}/activate" data-confirm="${T('تفعيل هذا المستأجر من جديد؟', 'Reactivate this tenant?')}">
            <button class="btn btn-sm btn-primary" type="submit">${T('تفعيل', 'Activate')}</button></form>`
            : `<form method="post" action="/app/tenants/${t.id}/suspend" data-confirm="${T('إيقاف هذا المستأجر؟ يمكن إعادة تفعيله لاحقًا.', 'Suspend this tenant? It can be reactivated later.')}">
            <button class="btn btn-sm btn-outline" type="submit">${T('إيقاف', 'Suspend')}</button></form>`}
            <form method="post" action="/app/tenants/${t.id}/delete" data-confirm="${T('حذف هذا المستأجر؟ يُرفض الحذف إذا كانت عليه فواتير أو استخدام.', 'Delete this tenant? It is refused if it has invoices or usage.')}">
            <button class="btn btn-sm btn-outline" type="submit">${T('حذف', 'Delete')}</button></form></td>
        </tr>`).join('')}</tbody>
        <tfoot><tr>
          <td colspan="4" class="cell-strong" data-label="${T('المجموع', 'Total')}">${T(`${num(stats.active)} مستأجرًا مشتركًا`, `${num(stats.active)} paying tenants`)}</td>
          <td class="money cell-strong" data-label="${T('الإيراد الشهري', 'Monthly revenue')}">${money(stats.mrr)}</td>
          <td colspan="3" class="cell-muted">${T('مطابق لإيراد اللوحة', 'Matches the console total')}</td>
        </tr></tfoot>
      </table></div>
      ${pager({ page, pages, makeHref: (p) => `/app/tenants?${new URLSearchParams({ ...(filters.q ? { q: filters.q } : {}), ...(filters.status ? { status: filters.status } : {}), ...(filters.plan ? { plan: filters.plan } : {}), page: String(p), lang: getLang() })}` })}
    </section>
    <aside class="card">
      <div class="card-head"><h3>${T('تهيئة المستأجرين', 'Tenant onboarding')}</h3><span class="muted">${T(`${num(onbStats.ready)} جاهز`, `${num(onbStats.ready)} ready`)}</span></div>
      ${onb.map((o) => `<div class="queue-row">
        <div class="who"><b>${esc(o.tenant)} · ${esc(o.step)}</b><div class="meta">${esc(o.owner)} · ${T('استحقاق', 'Due')} ${arShortDate(o.due_day)}</div>
          <div class="progress" style="margin-top:5px"><i style="width:${o.progress}%"></i></div></div>
        ${statusChip('onboarding', o.status)}
      </div>`).join('')}
    </aside>
  </div>
  <section class="card"><div class="card-body">
    <h3 style="margin:0 0 10px">${T('إضافة مستأجر', 'Add a tenant')}</h3>
    <form class="filter-bar" method="post" action="/app/tenants">
      <input name="name" placeholder="${T('اسم المستأجر', 'Tenant name')}" required />
      <input name="domain" placeholder="${T('النطاق، مثال app.example.com', 'Domain, for example app.example.com')}" required />
      <input name="owner" placeholder="${T('اسم المالك', 'Owner name')}" required />
      <select name="plan">${(opts.plans || []).map((pl) => `<option value="${esc(pl)}">${esc(pl)}</option>`).join('')}</select>
      <button class="btn" type="submit">${T('إضافة', 'Add')}</button>
    </form>
  </div></section>`;
  return adminShell({ user, title: T('المستأجرون', 'Tenants'), active: '/app/tenants', content, flash, error });
}

export function rbacPage({ user, rows , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('أدوار', 'Roles'), num(rows.length), T('جاهزة للتخصيص', 'Ready to customise'))}
    ${kpi(T('أعضاء بأدوار', 'Members with roles'), num(rows.reduce((a, r) => a + r.members, 0)), T('على كل المنصة', 'Across the platform'))}
    ${kpi(T('أدوار بقيود', 'Roles with limits'), num(rows.filter((r) => r.note !== 'صلاحية كاملة').length), T('بدون وصول كامل', 'No full access'))}
  </div>
  <div class="grid-2">
    ${rows.map((r) => `<section class="card">
      <div class="card-head"><h3>${esc(r.role)}</h3>${chip(T(arCount(r.members, 'عضو', 'عضوان', 'أعضاء', 'عضو'), `${num(r.members)} members`), 'navy')}</div>
      <div class="card-body">
        <div class="stat-line"><span>${T('النطاق', 'Scope')}</span><b>${esc(r.scope)}</b></div>
        <div class="stat-line"><span>${T('ملاحظة', 'Note')}</span><b>${esc(r.note)}</b></div>
      </div>
    </section>`).join('')}
  </div>`;
  return adminShell({ user, title: T('الصلاحيات', 'RBAC'), active: '/app/rbac', content, flash, error });
}

export function billingPage({ user, plans, inv, total = 0, page = 1, pages = 1, istats, opts, filters , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid">
    ${kpi(T('فواتير', 'Invoices'), num(istats.total), T(`${num(istats.paid)} مدفوعة`, `${num(istats.paid)} paid`))}
    ${kpi(T('محصّل', 'Collected'), money(istats.collected), T(`من ${money(istats.billed)} مفوترة`, `Of ${money(istats.billed)} billed`), 'up')}
    ${kpi(T('معلّق', 'Pending'), money(istats.outstanding), T(`${num(istats.pending)} فاتورة معلقة`, `${num(istats.pending)} pending invoices`))}
    ${kpi(T('متأخر', 'Overdue'), num(istats.overdue), T('تحتاج متابعة', 'Needs follow-up'), 'down')}
  </div>
  <div class="grid-3">
    ${plans.map((p, i) => `<section class="card">
      <div class="card-head"><h3>${esc(p.name)}</h3>${chip(T(arCount(p.tenants, 'عميل', 'عميلان', 'عملاء', 'عميل'), `${num(p.tenants)} customers`), i === 1 ? 'navy' : 'grey')}</div>
      <div class="card-body">
        <div class="stat-line"><span>${T('عملاء', 'Customers')}</span><b>${num(p.tenants)}</b></div>
        <div class="stat-line"><span>${T('إيراد', 'Revenue')}</span><b>${money(p.mrr)}</b></div>
        <div class="stat-line"><span>${T('المميزات', 'Features')}</span><b>${p.features.split('|').length}</b></div>
      </div>
    </section>`).join('')}
  </div>
  <div class="card"><div class="card-body">
    <form class="filter-bar" method="get" action="/app/billing">
      <input name="q" value="${esc(filters.q)}" placeholder="${T('ابحث برقم الفاتورة أو اسم المستأجر', 'Search by invoice number or tenant')}" />
      <select name="status"><option value="">${T('كل حالات الفواتير', 'All invoice statuses')}</option>${opts.statuses.map((s) => `<option value="${esc(s.code)}"${filters.status === s.code ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
      <button class="btn" type="submit">${T('تصفية', 'Filter')}</button>
      <a class="btn btn-outline" href="/app/billing">${T('إعادة ضبط', 'Reset')}</a>
    </form>
  </div></div>
  <section class="card">
    <div class="card-head"><h3>${T('الفواتير', 'Invoices')}</h3><span class="muted">${T(`${num(inv.length)} من ${num(total)} ${counted(total, 'ar', ['فاتورة واحدة', 'فاتورتان', 'فواتير', 'فاتورة'])}`, `${num(inv.length)} of ${num(total)} ${counted(total, 'en', ['invoice', '', '', 'invoices'])}`)}</span></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('المرجع', 'Reference')}</th><th>${T('المستأجر', 'Tenant')}</th><th>${T('المبلغ', 'Amount')}</th><th>${T('الإصدار', 'Issued')}</th><th>${T('الاستحقاق', 'Due')}</th><th>${T('الحالة', 'Status')}</th></tr></thead>
      <tbody>${inv.map((i) => `<tr>
        <td class="cell-muted" data-label="${T('المرجع', 'Reference')}">${esc(i.ref)}</td>
        <td class="cell-strong" data-label="${T('المستأجر', 'Tenant')}">${esc(i.tenant)}</td>
        <td class="money" data-label="${T('المبلغ', 'Amount')}">${money(i.amount)}</td>
        <td class="cell-muted" data-label="${T('الإصدار', 'Issued')}">${arShortDate(i.issued_at)}</td>
        <td class="cell-muted" data-label="${T('الاستحقاق', 'Due')}">${arShortDate(i.due_at)}</td>
        <td data-label="${T('الحالة', 'Status')}">${statusChip('invoices', i.status)}</td>
      </tr>`).join('')}</tbody>
    </table></div>
    ${pager({ page, pages, makeHref: (p) => `/app/billing?${new URLSearchParams({ ...(filters.q ? { q: filters.q } : {}), ...(filters.status ? { status: filters.status } : {}), page: String(p), lang: getLang() })}` })}
  </section>`;
  return adminShell({ user, title: T('الفوترة', 'Billing'), active: '/app/billing', content, flash, error });
}

export function usagePage({ user, rows, top, kpis, metered, total , flash = '', error = ''}) {
  const max = Math.max(...top.map((t) => t.qty), 1);
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('طلبات API', 'API requests'), num(rows[0] ? rows[0].qty : 0), T('ديسمبر ٢٠٢٦', 'December 2026'))}
    ${kpi(T('مستخدمون نشطون', 'Active users'), num((rows.find((r) => r.metric === 'مستخدمون نشطون') || {}).qty || 0), T('على كل المستأجرين', 'Across all tenants'))}
    ${kpi(T('مستأجرون مقيسون', 'Tenants metered'), T(`${num(metered)} من ${num(total)}`, `${num(metered)} of ${num(total)}`), T('عليهم قياس استخدام هذا الشهر', 'With usage recorded this month'), 'up')}
  </div>
  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('أعلى المستأجرين استخدامًا', 'Top tenants by usage')}</h3><span class="muted">${T('طلبات API', 'API requests')}</span></div>
      <div class="card-body agent-bars">
        ${top.map((t, i) => `<div class="agent-bar">
          <span class="nm">${esc(t.name)}</span>
          <span class="track"><i class="fill${i % 2 ? ' alt' : ''}" style="width:${Math.round((t.qty / max) * 100)}%"></i></span>
          <span class="vl">${num(t.qty)}</span>
          <span class="dl">${esc(t.plan)}</span>
        </div>`).join('')}
      </div>
    </section>
    <aside class="card">
      <div class="card-head"><h3>${T('مقاييس الاستخدام', 'Usage metrics')}</h3></div>
      <div class="card-body">
        ${rows.map((r) => `<div class="stat-line"><span>${esc(r.metric)}</span><b>${num(r.qty)}</b></div>`).join('')}
        <div class="m-note" style="margin-top:10px">${T('القياس يحسب الزائد عن حدود الفئة تلقائيًا.', 'Metering bills whatever runs past the category limits.')}</div>
      </div>
    </aside>
  </div>`;
  return adminShell({ user, title: T('قياس الاستخدام', 'Usage'), active: '/app/usage', content, flash, error });
}

export function flagsPage({ user, rows , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('أعلام ميزات', 'Feature flags'), num(rows.length), T(`${num(rows.filter((r) => r.status === 'on').length)} مفعّل`, `${num(rows.filter((r) => r.status === 'on').length)} on`))}
    ${kpi(T('إطلاق تدريجي', 'Rolling out'), num(rows.filter((r) => r.status === 'rolling_out').length), T('نسب إطلاق جزئية', 'Partial rollout'))}
    ${kpi(T('متوقف', 'Off'), num(rows.filter((r) => r.status === 'off').length), T('مخفي عن المستأجرين', 'Hidden from tenants'))}
  </div>
  <section class="card">
    <div class="card-head"><h3>${T('أعلام الميزات', 'Feature flags')}</h3><span class="muted">${T('إطلاق تدريجي', 'Gradual rollout')}</span></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('الميزة', 'Feature')}</th><th>${T('المفتاح', 'Key')}</th><th>${T('نسبة الإطلاق', 'Rollout')}</th><th>${T('مستأجرون', 'Tenants')}</th><th>${T('آخر تحديث', 'Updated')}</th><th>${T('الحالة', 'Status')}</th></tr></thead>
      <tbody>${rows.map((f) => `<tr>
        <td class="cell-strong" data-label="${T('الميزة', 'Feature')}">${esc(f.name)}</td>
        <td class="cell-muted" data-label="${T('المفتاح', 'Key')}">${esc(f.key)}</td>
        <td data-label="${T('نسبة الإطلاق', 'Rollout')}"><div style="display:flex;align-items:center;gap:8px"><div class="progress" style="width:90px"><i style="width:${f.rollout}%"></i></div><span class="cell-strong">${f.rollout}%</span></div></td>
        <td data-label="${T('مستأجرون', 'Tenants')}">${num(f.tenants)}</td>
        <td class="cell-muted" data-label="${T('آخر تحديث', 'Updated')}">${arShortDate(f.updated_at)}</td>
        <td data-label="${T('الحالة', 'Status')}">${statusChip('flags', f.status)}</td>
      </tr>`).join('')}</tbody>
    </table></div>
  </section>`;
  return adminShell({ user, title: T('أعلام الميزات', 'Feature flags'), active: '/app/flags', content, flash, error });
}

export function brandingPage({ user, settings, kpis , flash = '', error = ''}) {
  const get = (k) => (settings.find((s) => s.key === k) || {}).value || '';
  const content = `
  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('الهوية والتخصيص', 'Branding and customisation')}</h3><span class="muted">${T('هوية بيضاء', 'White label')}</span></div>
      <div class="card-body">
        <form class="form-grid" method="post" action="/app/branding">
          <label class="field"><span>${T('اسم المنصة', 'Platform name')}</span><input name="brand_name" value="${esc(get('brand_name'))}" /></label>
          <label class="field"><span>${T('بريد الدعم', 'Support email')}</span><input name="support_email" value="${esc(get('support_email'))}" /></label>
          <label class="field"><span>${T('هاتف الدعم', 'Support phone')}</span><input name="support_phone" value="${esc(get('support_phone'))}" /></label>
          <label class="field"><span>${T('يوم الفوترة', 'Billing day')}</span><input name="billing_day" value="${esc(get('billing_day'))}" /></label>
          <button class="btn btn-cta" type="submit">${T('حفظ الهوية', 'Save branding')}</button>
        </form>
        <div class="grid-3" style="margin-top:16px">
          <div class="listing-card"><div class="listing-thumb"><img src="/img/cat-brand.jpg" alt="${T('لوحة ألوان', 'Colour palette')}" /></div>
            <div class="listing-body"><h3>${T('لوحة الألوان', 'Colour palette')}</h3><div class="sub">${T('بنفسجي أساسي + كحلي داكن', 'Violet primary and deep navy')}</div></div></div>
          <div class="listing-card"><div class="listing-thumb"><img src="/img/cap-dash.jpg" alt="${T('لوحة التحكم', 'Dashboard')}" /></div>
            <div class="listing-body"><h3>${T('شعار ولوحة', 'Logo and dashboard')}</h3><div class="sub">${T('يُطبَّق على كل الصفحات', 'Applied on every page')}</div></div></div>
          <div class="listing-card"><div class="listing-thumb"><img src="/img/cat-tenants.jpg" alt="${T('مستأجرون', 'Tenants')}" /></div>
            <div class="listing-body"><h3>${T('نطاق مخصص', 'Custom domain')}</h3><div class="sub">${T(`${num(kpis.total)} مستأجرًا بهوية واحدة`, `${num(kpis.total)} tenants, one identity`)}</div></div></div>
        </div>
      </div>
    </section>
    <aside class="card">
      <div class="card-head"><h3>${T('الحالة', 'Status')}</h3></div>
      <div class="card-body">
        <div class="stat-line"><span>${T('الشعار', 'Logo')}</span><b>${T('مُطبَّق', 'Applied')}</b></div>
        <div class="stat-line"><span>${T('الألوان', 'Colours')}</span><b>${T('مُطبَّقة', 'Applied')}</b></div>
        <div class="stat-line"><span>${T('النطاق', 'Domain')}</span><b dir="ltr">app.bunyan.app</b></div>
        <div class="stat-line"><span>${T('بريد الدعم', 'Support email')}</span><b dir="ltr">${esc(get('support_email'))}</b></div>
      </div>
    </aside>
  </div>`;
  return adminShell({ user, title: T('الهوية والتخصيص', 'Branding'), active: '/app/branding', content, flash, error });
}

export function apiKeysPage({ user, rows , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('مفاتيح', 'Keys'), num(rows.length), T(`${num(rows.filter((r) => r.status === 'active').length)} متاح`, `${num(rows.filter((r) => r.status === 'active').length)} active`))}
    ${kpi(T('مفاتيح ملغاة', 'Revoked keys'), num(rows.filter((r) => r.status === 'revoked').length), T('غير قابلة للاستخدام', 'No longer usable'))}
    ${kpi(T('آخر استخدام', 'Last used'), arShortDate(rows[0].last_used), T('على مفتاح الإنتاج', 'On the production key'))}
  </div>
  <section class="card">
    <div class="card-head"><h3>${T('مفاتيح API', 'API keys')}</h3><span class="muted">${T('لا تُعرض القيمة الكاملة بعد الإنشاء', 'The full value is shown once, at creation')}</span></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('الاسم', 'Name')}</th><th>${T('المفتاح', 'Key')}</th><th>${T('الصلاحية', 'Scope')}</th><th>${T('أُنشئ', 'Created')}</th><th>${T('آخر استخدام', 'Last used')}</th><th>${T('الحالة', 'Status')}</th></tr></thead>
      <tbody>${rows.map((k) => `<tr>
        <td class="cell-strong" data-label="${T('الاسم', 'Name')}">${esc(k.name)}</td>
        <td class="cell-muted" dir="ltr" data-label="${T('المفتاح', 'Key')}">${esc(k.prefix)}••••</td>
        <td data-label="${T('الصلاحية', 'Scope')}">${chip(statusLabel('keyScope', k.scope, getLang()), 'navy')}</td>
        <td class="cell-muted" data-label="${T('أُنشئ', 'Created')}">${arShortDate(k.created_at)}</td>
        <td class="cell-muted" data-label="${T('آخر استخدام', 'Last used')}">${arShortDate(k.last_used)}</td>
        <td data-label="${T('الحالة', 'Status')}">${statusChip('keys', k.status)}</td>
      </tr>`).join('')}</tbody>
    </table></div>
  </section>`;
  return adminShell({ user, title: T('مفاتيح API', 'API keys'), active: '/app/apikeys', content, flash, error });
}

export function notificationsPage({ user, rows , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('تنبيهات', 'Notifications'), num(rows.length), T(`${num(rows.filter((r) => r.status === 'sent').length)} مُرسل`, `${num(rows.filter((r) => r.status === 'sent').length)} sent`))}
    ${kpi(T('مجدولة', 'Scheduled'), num(rows.filter((r) => r.status === 'scheduled').length), T('تُرسل تلقائيًا', 'Sent automatically'))}
    ${kpi(T('مسودات', 'Drafts'), num(rows.filter((r) => r.status === 'draft').length), T('تحتاج مراجعة', 'Need a review'))}
  </div>
  <section class="card">
    <div class="card-head"><h3>${T('التنبيهات', 'Notifications')}</h3><span class="muted">${T('بريد وداخل التطبيق', 'Email and in-app')}</span></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('العنوان', 'Title')}</th><th>${T('القناة', 'Channel')}</th><th>${T('الجمهور', 'Audience')}</th><th>${T('التاريخ', 'Date')}</th><th>${T('الحالة', 'Status')}</th></tr></thead>
      <tbody>${rows.map((n) => `<tr>
        <td class="cell-strong" data-label="${T('العنوان', 'Title')}">${esc(n.title)}</td>
        <td data-label="${T('القناة', 'Channel')}">${chip(statusLabel('notificationChannel', n.channel, getLang()), 'navy')}</td>
        <td class="cell-muted" data-label="${T('الجمهور', 'Audience')}">${esc(statusLabel('notificationAudience', n.audience, getLang()))}</td>
        <td class="cell-muted" data-label="${T('التاريخ', 'Date')}">${arShortDate(n.sent_at)}</td>
        <td data-label="${T('الحالة', 'Status')}">${statusChip('notifications', n.status)}</td>
      </tr>`).join('')}</tbody>
    </table></div>
  </section>`;
  return adminShell({ user, title: T('التنبيهات', 'Notifications'), active: '/app/notifications', content, flash, error });
}

export function logsPage({ user, rows , flash = '', error = ''}) {
  const content = `
  <div class="kpi-grid three">
    ${kpi(T('أحداث', 'Events'), num(rows.length), T('آخر ١٠ أيام', 'Last 10 days'))}
    ${kpi(T('أخطاء', 'Errors'), num(rows.filter((r) => r.level === 'error').length), T('تحتاج مراجعة', 'Need a review'), 'down')}
    ${kpi(T('تحذيرات', 'Warnings'), num(rows.filter((r) => r.level === 'warn').length), T('مراقبة', 'Watched'))}
  </div>
  <section class="card">
    <div class="card-head"><h3>${T('سجلات المنصة', 'Platform logs')}</h3><span class="muted">${T('الأحدث أولًا', 'Newest first')}</span></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>${T('الوقت', 'Time')}</th><th>${T('المستوى', 'Level')}</th><th>${T('المصدر', 'Source')}</th><th>${T('الحدث', 'Event')}</th></tr></thead>
      <tbody>${rows.map((l) => `<tr>
        <td class="cell-muted" data-label="${T('الوقت', 'Time')}">${arDay(l.created_at)} ${arShortDate(l.created_at)}</td>
        <td data-label="${T('المستوى', 'Level')}">${chip(l.level === 'error' ? T('خطأ', 'Error') : l.level === 'warn' ? T('تحذير', 'Warning') : T('معلومة', 'Info'), l.level === 'error' ? 'red' : l.level === 'warn' ? 'amber' : 'green')}</td>
        <td data-label="${T('المصدر', 'Source')}">${chip(l.source, 'navy')}</td>
        <td data-label="${T('الحدث', 'Event')}">${esc(l.message)}</td>
      </tr>`).join('')}</tbody>
    </table></div>
  </section>`;
  return adminShell({ user, title: T('السجلات', 'Logs'), active: '/app/logs', content, flash, error });
}

export function docsPage({ user, kpis , flash = '', error = ''}) {
  const endpoints = [
    ['GET', '/v1/tenants', T('قائمة المستأجرين مع الفئة والحالة', 'List tenants with category and status')],
    ['POST', '/v1/tenants', T('إنشاء عميل جديد وربطه بفئة', 'Create a customer and attach a category')],
    ['GET', '/v1/usage', T('استخدام المستأجر للشهر الحالي', 'Current month usage for a tenant')],
    ['POST', '/v1/invoices', T('إصدار فاتورة لمستأجر', 'Issue an invoice for a tenant')],
    ['GET', '/v1/flags', T('أعلام الميزات ونسب الإطلاق', 'Feature flags and rollout percentages')],
    ['POST', '/v1/keys', T('إنشاء مفتاح API بنطاق محدد', 'Create an API key with a fixed scope')],
  ];
  const content = `
  <div class="split-2-1">
    <section class="card">
      <div class="card-head"><h3>${T('نقاط النهاية', 'Endpoints')}</h3><span class="muted">v1</span></div>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>${T('الطريقة', 'Method')}</th><th>${T('المسار', 'Path')}</th><th>${T('الوصف', 'Description')}</th></tr></thead>
        <tbody>${endpoints.map(([m, p, d]) => `<tr>
          <td data-label="${T('الطريقة', 'Method')}">${chip(m, m === 'GET' ? 'green' : 'navy')}</td>
          <td class="cell-muted" dir="ltr" data-label="${T('المسار', 'Path')}">${esc(p)}</td>
          <td data-label="${T('الوصف', 'Description')}">${esc(d)}</td>
        </tr>`).join('')}</tbody>
      </table></div>
    </section>
    <aside class="card">
      <div class="card-head"><h3>${T('بداية سريعة', 'Quick start')}</h3></div>
      <div class="card-body">
        <div class="msg-row" dir="ltr" style="font-family:ui-monospace,monospace;font-size:12px">
          <div class="body">curl https://api.bunyan.app/v1/tenants \\<br>&nbsp;&nbsp;-H "Authorization: Bearer sk_live_••••"</div>
        </div>
        <div class="stat-line" style="margin-top:10px"><span>${T('المصادقة', 'Authentication')}</span><b>Bearer token</b></div>
        <div class="stat-line"><span>${T('الحد', 'Rate limit')}</span><b>${T('٦٠ طلبًا / دقيقة', '60 requests / minute')}</b></div>
        <div class="stat-line"><span>${T('الصيغة', 'Format')}</span><b>JSON</b></div>
        <div class="stat-line"><span>${T('مستأجرون', 'Tenants')}</span><b>${num(kpis.total)}</b></div>
      </div>
    </aside>
  </div>`;
  return adminShell({ user, title: T('وثائق المطورين', 'Docs'), active: '/app/docs', content, flash, error });
}

export function adminPage({ user, settings, accounts, flash, error }) {
  const get = (k) => (settings.find((s) => s.key === k) || {}).value || '';
  const content = `
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h3>${T('إعدادات المنصة', 'Platform settings')}</h3><span class="muted">${T('تظهر في الصفحة العامة', 'Shown on the public page')}</span></div>
      <div class="card-body">
        <form class="form-grid" method="post" action="/app/admin">
          <label class="field full"><span>${T('اسم المنصة', 'Platform name')}</span><input name="brand_name" value="${esc(get('brand_name'))}" /></label>
          <label class="field"><span>${T('هاتف الدعم', 'Support phone')}</span><input name="support_phone" value="${esc(get('support_phone'))}" /></label>
          <label class="field"><span>${T('بريد الدعم', 'Support email')}</span><input name="support_email" value="${esc(get('support_email'))}" /></label>
          <label class="field"><span>${T('يوم الفوترة', 'Billing day')}</span><input name="billing_day" value="${esc(get('billing_day'))}" /></label>
          <button class="btn btn-cta" type="submit">${T('حفظ الإعدادات', 'Save settings')}</button>
        </form>
      </div>
    </section>
    <section class="card">
      <div class="card-head"><h3>${T('مستخدمو النظام', 'Console users')}</h3><span class="muted">${T(arCount(accounts.length, 'حساب', 'حسابان', 'حسابات', 'حساب'), `${num(accounts.length)} accounts`)}</span></div>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>${T('الاسم', 'Name')}</th><th>${T('البريد', 'Email')}</th><th>${T('الدور', 'Role')}</th></tr></thead>
        <tbody>${accounts.map((a) => `<tr>
          <td class="cell-strong">${esc(a.name)}</td><td class="cell-muted" dir="ltr">${esc(a.email)}</td>
          <td>${chip(a.role === 'admin' ? T('مالك المنصة', 'Platform owner') : a.role === 'agent' ? T('فريق التهيئة', 'Onboarding team') : T('مستأجر', 'Tenant'), a.role === 'admin' ? 'navy' : 'grey')}</td>
        </tr>`).join('')}</tbody>
      </table></div>
    </section>
  </div>`;
  return adminShell({ user, title: T('الإدارة', 'Admin'), active: '/app/admin', content, flash, error });
}
