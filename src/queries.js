import { all, one } from './db.js';
import { cairoDay, parseInstant } from './format.js';
import { translateText } from './i18n.js';

export function kpis() {
  const trial = one("SELECT count(*) AS n FROM tenants WHERE status = 'trial'").n;
  const plans = one('SELECT count(*) AS n FROM plans').n;
  const mrr = one("SELECT sum(mrr) AS n FROM tenants WHERE status = 'active'").n;
  const active = one("SELECT count(*) AS n FROM tenants WHERE status = 'active'").n;
  const churn = one("SELECT count(*) AS n FROM tenants WHERE status = 'suspended'").n;
  const users = one('SELECT sum(users) AS n FROM tenants').n;
  // figures that belong to running the business, not to selling the product
  const invoices = one('SELECT count(*) AS n FROM invoices').n;
  const collected = one("SELECT coalesce(sum(amount),0) AS n FROM invoices WHERE status = 'paid'").n;
  return { trial, plans, mrr, active, churn, users, invoices, collected, total: trial + active + churn };
}

export function dailySeries(days = 14) {
  // group by the Cairo calendar day the moment actually falls on, not by the UTC date
  const keys = [];
  for (let i = days - 1; i >= 0; i--) keys.push(cairoDay(new Date(Date.now() - i * 86400000)));
  const from = keys[0];
  const out = keys.map((day) => ({ day, signups: 0, invoices: 0, billed: 0 }));
  const at = new Map(out.map((row) => [row.day, row]));
  for (const t of all('SELECT created_at FROM tenants')) {
    const k = cairoDay(parseInstant(t.created_at));
    if (k >= from && at.has(k)) at.get(k).signups += 1;
  }
  for (const i of all('SELECT issued_at, amount FROM invoices')) {
    const k = cairoDay(parseInstant(i.issued_at));
    if (k >= from && at.has(k)) { at.get(k).invoices += 1; at.get(k).billed += i.amount; }
  }
  return out;
}

// A search has to find what the row prints, in either language, and a name printed with
// tashkeel has to be findable without it. So the match runs over the stored text and its
// English rendering, both stripped of diacritics, instead of over the raw column.
const bare = (value) => String(value ?? '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').toLowerCase();

function tenantMatches(row, { q = '', status = '', plan = '' }) {
  // a filter value is accepted in either language, so a link copied from the English page
  // ("Growth") still filters instead of being dropped as unknown
  if (status && row.status !== status && translateText(row.status, 'en').toLowerCase() !== String(status).toLowerCase()) return false;
  if (plan && row.plan !== plan && translateText(row.plan, 'en') !== plan) return false;
  const needle = bare(q);
  if (!needle) return true;
  const hay = [row.name, translateText(row.name, 'en'), row.domain, row.owner, translateText(row.owner, 'en')].map(bare);
  return hay.some((field) => field.includes(needle));
}

export function tenants({ q = '', status = '', plan = '', limit = 40, offset = 0 } = {}) {
  return all('SELECT * FROM tenants ORDER BY created_at DESC').filter((row) => tenantMatches(row, { q, status, plan })).slice(offset, offset + limit);
}

// how many rows the filters really match, so a capped page never reads as the whole list
export function tenantsTotal({ q = '', status = '', plan = '' } = {}) {
  return all('SELECT * FROM tenants ORDER BY created_at DESC').filter((row) => tenantMatches(row, { q, status, plan })).length;
}
export function tenantStats() {
  return {
    total: one('SELECT count(*) AS n FROM tenants').n,
    trial: one("SELECT count(*) AS n FROM tenants WHERE status = 'trial'").n,
    active: one("SELECT count(*) AS n FROM tenants WHERE status = 'active'").n,
    stopped: one("SELECT count(*) AS n FROM tenants WHERE status = 'suspended'").n,
    mrr: one("SELECT sum(mrr) AS n FROM tenants WHERE status = 'active'").n,
  };
}
export function planStats() {
  // tenants on a plan card means paying tenants on that plan, so price × count is the card's revenue
  return all(`SELECT p.name, p.price, p.features,
      count(CASE WHEN t.status = 'active' THEN t.id END) AS tenants,
      coalesce(sum(CASE WHEN t.status = 'active' THEN t.mrr ELSE 0 END), 0) AS mrr
    FROM plans p LEFT JOIN tenants t ON t.plan = p.name GROUP BY p.id ORDER BY p.price`);
}

// how many invoices the filters really match, so a capped page never reads as the whole set
export function invoicesTotal({ status = '', q = '' } = {}) {
  const w = []; const a = [];
  if (status) { w.push('i.status = ?'); a.push(status); }
  if (q) { w.push('(i.ref LIKE ? OR t.name LIKE ?)'); a.push(`%${q}%`, `%${q}%`); }
  return one(`SELECT count(*) AS n FROM invoices i JOIN tenants t ON t.id = i.tenant_id ${w.length ? 'WHERE ' + w.join(' AND ') : ''}`, ...a).n;
}

export function invoices({ status = '', q = '', limit = 30, offset = 0 } = {}) {
  const w = []; const a = [];
  if (status) { w.push('i.status = ?'); a.push(status); }
  if (q) { w.push('(i.ref LIKE ? OR t.name LIKE ?)'); a.push(`%${q}%`, `%${q}%`); }
  return all(`SELECT i.*, t.name AS tenant FROM invoices i JOIN tenants t ON t.id = i.tenant_id
    ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY i.issued_at DESC LIMIT ? OFFSET ?`, ...a, limit, offset);
}
export function invoiceStats() {
  return {
    total: one('SELECT count(*) AS n FROM invoices').n,
    paid: one("SELECT count(*) AS n FROM invoices WHERE status = 'paid'").n,
    pending: one("SELECT count(*) AS n FROM invoices WHERE status = 'pending'").n,
    overdue: one("SELECT count(*) AS n FROM invoices WHERE status = 'overdue'").n,
    billed: one('SELECT sum(amount) AS n FROM invoices').n,
    collected: one("SELECT sum(amount) AS n FROM invoices WHERE status = 'paid'").n,
    outstanding: one("SELECT sum(amount) AS n FROM invoices WHERE status <> 'paid'").n,
  };
}

export function usageMetered() {
  return one('SELECT count(DISTINCT tenant_id) AS n FROM usage_metrics').n;
}

export function usage() {
  return all(`SELECT u.metric, sum(u.qty) AS qty, count(DISTINCT u.tenant_id) AS tenants
    FROM usage_metrics u GROUP BY u.metric ORDER BY qty DESC`);
}
export function usageTop(limit = 8) {
  return all(`SELECT t.name, t.plan, sum(u.qty) AS qty FROM usage_metrics u JOIN tenants t ON t.id = u.tenant_id
    WHERE u.metric = 'طلبات API' GROUP BY t.id ORDER BY qty DESC LIMIT ?`, limit);
}

export function flags() { return all('SELECT * FROM flags ORDER BY rollout DESC'); }
export function apiKeys() { return all('SELECT * FROM api_keys ORDER BY created_at DESC'); }
export function notifications() { return all('SELECT * FROM notifications ORDER BY sent_at DESC'); }
export function logs(limit = 24) { return all('SELECT * FROM logs ORDER BY created_at DESC LIMIT ?', limit); }
export function rbac() { return all('SELECT * FROM rbac ORDER BY members DESC'); }
export function onboarding() { return all('SELECT * FROM onboarding ORDER BY progress DESC'); }
export function onboardingStats() {
  return {
    total: one('SELECT count(*) AS n FROM onboarding').n,
    ready: one("SELECT count(*) AS n FROM onboarding WHERE status = 'ready'").n,
    working: one("SELECT count(*) AS n FROM onboarding WHERE status = 'in_progress'").n,
    avg: one('SELECT round(avg(progress)) AS v FROM onboarding').v,
  };
}

export function activityFeed() {
  const rows = all("SELECT * FROM onboarding WHERE step IN ('تسجيل ودخول','تعدد العملاء','الفاتورة','هوية مخصصة') GROUP BY step LIMIT 4");
  const order = ['تسجيل ودخول', 'تعدد العملاء', 'الفاتورة', 'هوية مخصصة'];
  const photos = { 'تسجيل ودخول': 'cat-signup.jpg', 'تعدد العملاء': 'cat-tenants.jpg', 'الفاتورة': 'cat-invoice.jpg', 'هوية مخصصة': 'cat-brand.jpg' };
  const hrefs = { 'تسجيل ودخول': '/app/tenants', 'تعدد العملاء': '/app/tenants', 'الفاتورة': '/app/billing', 'هوية مخصصة': '/app/branding' };
  return order.map((step) => {
    const r = rows.find((x) => x.step === step) || { status: 'ready', tenant: '' };
    return { title: step, sub: r.tenant, meta: r.status, photo: photos[step], href: hrefs[step] };
  });
}

export function reportData() {
  return {
    kpis: kpis(), plans: planStats(), usage: usage(), invoiceStats: invoiceStats(),
    monthly: all(`SELECT substr(issued_at,1,7) AS m, count(*) AS invoices, sum(amount) AS amount,
        sum(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid
      FROM invoices GROUP BY 1 ORDER BY 1 DESC LIMIT 6`),
  };
}

export function brandSettings() { return all('SELECT * FROM settings ORDER BY key'); }

export function agentPayload() {
  const mine = all("SELECT * FROM onboarding WHERE status <> 'ready' ORDER BY progress LIMIT 8");
  const stats = {
    trial: one("SELECT count(*) AS n FROM tenants WHERE status = 'trial'").n,
    working: one("SELECT count(*) AS n FROM onboarding WHERE status = 'in_progress'").n,
    ready: one("SELECT count(*) AS n FROM onboarding WHERE status = 'ready'").n,
  };
  return { mine, stats, tenants: tenants({ status: 'trial', limit: 4 }) };
}

export function clientPayload(tenantId) {
  const me = one('SELECT * FROM tenants WHERE id = ?', tenantId);
  const bills = all('SELECT * FROM invoices WHERE tenant_id = ? ORDER BY issued_at DESC LIMIT 5', tenantId);
  const use = all('SELECT * FROM usage_metrics WHERE tenant_id = ?', tenantId);
  return { me, bills, use, plans: planStats() };
}
