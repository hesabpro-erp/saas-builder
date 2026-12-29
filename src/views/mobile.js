import { esc, icon, doc, brandName, T, getLang } from './layout.js';
import { num, money, pct, arShortDate } from '../format.js';

import { label as statusLabel, chipOf } from '../status.js';
const statusChip = (kind, code) => `<span class="chip ${chipOf(kind, code)}">${esc(statusLabel(kind, code, getLang()))}</span>`;

export function agentApp({ user, mine, stats, tenants, flash }) {
  const body = `<div class="mobile-stage"><div class="device"><div class="device-screen">
  <div class="m-head">
    <div class="t">${T('تهيئة المستأجرين', 'Tenant onboarding')}</div>
    <div class="s">${esc(user.name)} · ${esc(user.job_title)}</div>
  </div>
  <div class="m-body">
    ${flash ? `<div class="m-note">${esc(flash)}</div>` : ''}
    <div class="m-kpis">
      <div class="m-kpi"><b>${num(stats.trial)}</b><span>${T('تحت التهيئة', 'Onboarding')}</span></div>
      <div class="m-kpi"><b>${num(stats.working)}</b><span>${T('قيد التهيئة', 'In progress')}</span></div>
      <div class="m-kpi"><b>${num(stats.ready)}</b><span>${T('جاهز', 'Ready')}</span></div>
    </div>
    <div class="m-list-title">${T(`خطوات تحتاج متابعة (${num(mine.length)})`, `Steps to follow up (${num(mine.length)})`)}</div>
    ${mine.map((o) => `<div class="m-row">
      <div class="grow"><b>${esc(o.tenant)} · ${esc(o.step)}</b><span>${esc(o.owner)} · ${o.progress}% · ${esc(o.status)}</span></div>
      ${statusChip('onboarding', o.status)}
    </div>`).join('')}
    <div class="m-list-title">${T('عملاء جدد', 'New customers')}</div>
    ${tenants.map((t) => `<div class="m-row plain"><div class="grow"><b>${esc(t.name)}</b><span>${esc(t.domain)} · ${esc(t.plan)} · ${arShortDate(t.created_at)}</span></div></div>`).join('')}
    <form class="m-form" method="post" action="/m/agent/step">
      <label>${T('تحديث خطوة التهيئة', 'Update an onboarding step')}
        <select name="status"><option value="in_progress">${T('قيد التنفيذ', 'In progress')}</option><option value="ready">${T('جاهز', 'Ready')}</option></select>
      </label>
      <button class="m-btn" type="submit">${T('حفظ', 'Save')}</button>
    </form>
  </div>
  <nav class="m-tabs">
    <a href="/m/agent" class="on">${icon('users', 15)}<br>${T('التهيئة', 'Onboarding')}</a>
    <a href="/app">${icon('chart', 15)}<br>${T('اللوحة', 'Console')}</a>
    <a href="/logout">${icon('user', 15)}<br>${T('خروج', 'Sign out')}</a>
  </nav>
</div></div></div>`;
  return doc({ title: `${T('تطبيق فريق المنصة', 'Platform team app')} · ${brandName()}`, description: T('تطبيق فريق التهيئة', 'Onboarding team app'), body });
}

export function clientApp({ user, me, bills, use, plans, flash }) {
  const body = `<div class="mobile-stage"><div class="device"><div class="device-screen">
  <div class="m-head">
    <div class="t">${T('حسابي', 'My account')}</div>
    <div class="s">${esc(user.name)} · ${me ? esc(me.name) : ''}</div>
  </div>
  <div class="m-body">
    ${flash ? `<div class="m-note">${esc(flash)}</div>` : ''}
    <div class="m-kpis">
      <div class="m-kpi"><b>${me ? esc(me.plan) : '—'}</b><span>${T('الفئة', 'Category')}</span></div>
      <div class="m-kpi"><b>${me ? num(me.mrr) : 0}</b><span>${T('هذا الشهر', 'This month')}</span></div>
      <div class="m-kpi"><b>${me ? num(me.users) : 0}</b><span>${T('مستخدم', 'Users')}</span></div>
    </div>
    <div class="m-list-title">${T('فواتيري', 'My invoices')}</div>
    ${bills.map((b) => `<div class="m-row">
      <div class="grow"><b>${esc(b.ref)} · ${money(b.amount)}</b><span>${arShortDate(b.issued_at)} · ${T('استحقاق', 'Due')} ${arShortDate(b.due_at)}</span></div>
      ${statusChip('invoices', b.status)}
    </div>`).join('')}
    <div class="m-list-title">${T('الاستخدام هذا الشهر', 'Usage this month')}</div>
    ${use.map((u) => `<div class="m-row plain"><div class="grow"><b>${esc(u.metric)}</b><span>${num(u.qty)} · ${esc(u.period)}</span></div></div>`).join('')}
    <form class="m-form" method="post" action="/m/client/upgrade">
      <label>${T('طلب ترقية', 'Request an upgrade')}
        <select name="plan">${plans.map((p) => `<option>${esc(p.name)}</option>`).join('')}</select>
      </label>
      <button class="m-btn" type="submit">${T('أرسل الطلب', 'Send the request')}</button>
    </form>
  </div>
  <nav class="m-tabs">
    <a href="/m/client" class="on">${icon('card', 15)}<br>${T('اشتراكي', 'Subscription')}</a>
    <a href="/">${icon('home', 15)}<br>${T('المنصة', 'Platform')}</a>
    <a href="/logout">${icon('user', 15)}<br>${T('خروج', 'Sign out')}</a>
  </nav>
</div></div></div>`;
  return doc({ title: `${T('تطبيق المستأجر', 'Tenant app')} · ${brandName()}`, description: T('تطبيق المستأجر', 'Tenant app'), body });
}
