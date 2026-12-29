import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { one, all, run, isSeeded, setSetting } from './src/db.js';
import { seedDatabase } from './src/seed.js';
import { verifyPassword, signSession, readSession } from './src/auth.js';
import * as q from './src/queries.js';
import { langFromReq, translateText } from './src/i18n.js';
import { setLang, T, getLang, errorPage } from './src/views/layout.js';
import { choices, migrateStatuses, migrateShapes, isCode } from './src/status.js';
import { createSchema } from './src/db.js';
import { landingPage } from './src/views/landing.js';
import { loginPage } from './src/views/login.js';
import * as admin from './src/views/admin.js';
import { agentApp, clientApp } from './src/views/mobile.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);

if (!isSeeded()) { seedDatabase(); console.log('seeded demo database'); }
// every boot: move any legacy Arabic status text to codes, leave unknown values alone
createSchema();
migrateShapes((line) => console.log(line));
migrateStatuses((line) => console.log(line));

const MIME = { '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };

function parseCookies(header = '') {
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > -1) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function currentUser(req) {
  const session = readSession(parseCookies(req.headers.cookie || '').sb_session);
  if (!session) return null;
  return one('SELECT * FROM users WHERE id = ?', session.uid) || null;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 1e6) req.destroy(); });
    req.on('end', () => resolve(new URLSearchParams(raw)));
    req.on('error', reject);
  });
}

const redirect = (res, location, headers = {}) => { res.writeHead(302, { Location: location, ...headers }); res.end(); };
// every page we serve remembers the language it was served in, so a form posted from that
// page answers in the same language instead of falling back to the default
const sendHtml = (res, html, status = 200) => {
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Set-Cookie': `lang=${getLang()}; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}`,
  });
  res.end(html);
};

function serveStatic(req, res, pathname) {
  const file = path.join(PUBLIC_DIR, pathname.replace(/^\/+/, ''));
  if (!file.startsWith(PUBLIC_DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return false;
  const body = fs.readFileSync(file);
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
    'Cache-Control': path.extname(file) === '.woff2' ? 'public, max-age=31536000, immutable' : 'public, max-age=60',
    'Content-Length': body.length,
  });
  res.end(body);
  return true;
}

function homeFor(user) {
  if (!user) return '/login';
  if (user.role === 'agent') return '/m/agent';
  if (user.role === 'client') return '/m/client';
  return '/app';
}

function setSession(user) {
  const token = signSession({ uid: user.id, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 });
  return `sb_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`;
}

const CAPS = [
  { title: 'واجهة API', sub: 'مفاتيح ونطاقات لكل بيئة', photo: 'cap-api.jpg' },
  { title: 'الفوترة', sub: 'فواتير وتحصيل ومتابعة المتأخر', photo: 'cap-billing.jpg' },
  { title: 'إطلاق تدريجي', sub: 'تفعيل الميزات بنسب', photo: 'cap-flags.jpg' },
  { title: 'قياس الاستخدام', sub: 'طلبات ومستخدمون وتخزين', photo: 'cap-usage.jpg' },
  { title: 'السجلات', sub: 'تتبع كل حدث', photo: 'cap-logs.jpg' },
  { title: 'وثائق المطورين', sub: 'أمثلة لكل نقطة نهاية', photo: 'cap-docs.jpg' },
];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);
  const msg = url.searchParams.get('msg') || '';
  const err = url.searchParams.get('err') || '';

  if (pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, ...q.kpis() }));
    return;
  }

  if (serveStatic(req, res, pathname)) return;

  // language: ?lang=ar|en wins, then the cookie; every HTML response re-sets it
  const lang = langFromReq(req, url);
  setLang(lang);
  setLang.last = lang;
  if (pathname === '/lang/en' || pathname === '/lang/ar') {
    const want = url.searchParams.get('next') || req.headers.referer || '/';
    // only ever bounce back to a path on this site, never to an absolute URL
    let next = '/';
    try { const u = new URL(want, `http://${req.headers.host || 'localhost'}`); next = u.pathname + u.search; } catch { next = '/'; }
    redirect(res, next, { 'Set-Cookie': `lang=${pathname.split('/').pop()}; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}` });
    return;
  }

  const user = currentUser(req);

  try {
    if (pathname === '/' && req.method === 'GET') {
      sendHtml(res, landingPage({ kpis: q.kpis(), series: q.dailySeries(14), plans: q.planStats(), onboarding: q.onboarding(), caps: CAPS }));
      return;
    }

    if (pathname === '/login' && req.method === 'GET') {
      if (user) return redirect(res, homeFor(user));
      sendHtml(res, loginPage({ kpis: q.kpis(), next: url.searchParams.get('next') || '' }));
      return;
    }
    if (pathname === '/login' && req.method === 'POST') {
      const b = await readBody(req);
      const email = String(b.get('email') || '').trim().toLowerCase();
      const found = one('SELECT * FROM users WHERE lower(email) = ?', email);
      if (!found || !verifyPassword(String(b.get('password') || ''), found.password_hash)) {
        sendHtml(res, loginPage({ error: T('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'Wrong email or password'), kpis: q.kpis() }), 401);
        return;
      }
      redirect(res, b.get('next') || homeFor(found), { 'Set-Cookie': setSession(found) });
      return;
    }
    if (pathname.startsWith('/login/demo/') && req.method === 'GET') {
      const target = one('SELECT * FROM users WHERE role = ?', pathname.split('/').pop());
      if (!target) return redirect(res, '/login');
      redirect(res, homeFor(target), { 'Set-Cookie': setSession(target) });
      return;
    }
    if (pathname === '/logout') {
      redirect(res, '/', { 'Set-Cookie': 'sb_session=; Path=/; HttpOnly; Max-Age=0' });
      return;
    }

    if (pathname.startsWith('/app')) {
      if (!user) return redirect(res, `/login?next=${encodeURIComponent(pathname)}`);
      if (user.role !== 'admin') return redirect(res, homeFor(user));

      if (pathname === '/app') {
        sendHtml(res, admin.dashboardPage({ flash: msg, error: err,
          user, kpis: q.kpis(), series: q.dailySeries(14), tstats: q.tenantStats(), istats: q.invoiceStats(),
          activity: q.activityFeed(), recent: q.tenants({ limit: 6 }), flash: msg,
        }));
        return;
      }
      if (pathname === '/app/marketing') {
        sendHtml(res, admin.marketingPage({ flash: msg, error: err, user, kpis: q.kpis(), plans: q.planStats(), caps: CAPS, settings: q.brandSettings() }));
        return;
      }
      if (pathname === '/app/tenants' && req.method === 'GET') {
        const filters = { q: url.searchParams.get('q') || '', status: url.searchParams.get('status') || '', plan: url.searchParams.get('plan') || '' };
        // a filter value this build does not know is said out loud instead of being dropped
        let filterNote = err;
        const statusByLabel = (value) => {
          if (!value) return '';
          if (isCode('tenants', value)) return value;
          const hit = Object.entries({ trial: 'تجريبي', active: 'نشط', suspended: 'متوقف' }).find(([code, label]) =>
            label === value || translateText(label, 'en').toLowerCase() === String(value).toLowerCase());
          return hit ? hit[0] : '';
        };
        const rawStatus = filters.status;
        filters.status = statusByLabel(rawStatus);
        if (rawStatus && !filters.status) {
          filterNote = getLang() === 'en' ? 'That status is not one this app has, so the list is unfiltered.' : 'هذه الحالة غير موجودة في التطبيق، لذلك القائمة غير مصفّاة.';
        }
        const knownPlans = q.planStats().map((p) => p.name);
        if (filters.plan && !knownPlans.includes(filters.plan) && !knownPlans.some((n) => translateText(n, 'en') === filters.plan)) {
          filterNote = getLang() === 'en' ? 'That category is not one this app has, so the list is unfiltered.' : 'هذه الفئة غير موجودة في التطبيق، لذلك القائمة غير مصفّاة.';
          filters.plan = '';
        }
        const tTotal = q.tenantsTotal(filters);
        const tPages = Math.max(1, Math.ceil(tTotal / 40));
        const tPage = Math.min(tPages, Math.max(1, Number(url.searchParams.get('page') || 1) || 1));
        sendHtml(res, admin.tenantsPage({ flash: msg, error: filterNote,
          user, rows: q.tenants({ ...filters, limit: 40, offset: (tPage - 1) * 40 }), total: tTotal, page: tPage, pages: tPages, stats: q.tenantStats(), onb: q.onboarding(), onbStats: q.onboardingStats(),
          opts: { statuses: choices('tenants', getLang()), plans: q.planStats().map((p) => p.name) }, filters,
        }));
        return;
      }

      if (pathname === '/app/tenants' && req.method === 'POST') {
        const body = await readBody(req);
        const name = String(body.get('name') || '').trim();
        const domain = String(body.get('domain') || '').trim().toLowerCase();
        const owner = String(body.get('owner') || '').trim();
        const plan = String(body.get('plan') || 'أساسي');
        if (!name || !domain || !owner) return redirect(res, '/app/tenants?err=' + encodeURIComponent(T('الاسم والنطاق والمالك مطلوبين', 'Name, domain and owner are required')));
        if (one('SELECT id FROM tenants WHERE domain = ?', domain)) return redirect(res, '/app/tenants?err=' + encodeURIComponent(T('النطاق مستخدم بالفعل', 'That domain is already in use')));
        const nextId = one('SELECT coalesce(max(id), 0) + 1 AS n FROM tenants').n;
        run(`INSERT INTO tenants (id, name, domain, plan, status, mrr, users, created_at, owner, initials, color, region) VALUES (?, ?, ?, ?, 'trial', 0, 0, datetime('now'), ?, '', '#d97706', 'القاهرة')`,
          nextId, name, domain, plan, owner);
        return redirect(res, '/app/tenants?msg=' + encodeURIComponent(T('تمت إضافة المستأجر', 'Tenant added')));
      }

      const tenantDel = pathname.match(/^\/app\/tenants\/(\d+)\/delete$/);
      if (tenantDel && req.method === 'POST') {
        const id = Number(tenantDel[1]);
        const tenant = one('SELECT * FROM tenants WHERE id = ?', id);
        if (!tenant) return redirect(res, '/app/tenants?err=' + encodeURIComponent(T('المستأجر غير موجود', 'That tenant no longer exists')));
        // a tenant that other records point at is refused, not cascaded: deleting it would
        // destroy invoices and usage the person deleting never saw
        const invoices = one('SELECT count(*) AS n FROM invoices WHERE tenant_id = ?', id).n;
        const usage = one('SELECT count(*) AS n FROM usage_metrics WHERE tenant_id = ?', id).n;
        const onboarding = one('SELECT count(*) AS n FROM onboarding WHERE tenant = ?', tenant.name).n;
        if (invoices || usage || onboarding) {
          const nameEn = translateText(tenant.name, 'en');
          // name what is actually there, in the right number: no "0 records", no "5 فاتورة"
          const ar = (n, one, two, few, many) => {
            if (n === 1) return one;
            if (n === 2) return two;
            if (n >= 3 && n <= 10) return `${n} ${few}`;
            return `${n} ${many}`;
          };
          const en = (n, one, many) => `${n} ${n === 1 ? one : many}`;
          const partsAr = [
            invoices ? ar(invoices, 'فاتورة واحدة', 'فاتورتان', 'فواتير', 'فاتورة') : '',
            usage ? ar(usage, 'سجل استخدام واحد', 'سجلّا استخدام', 'سجلات استخدام', 'سجل استخدام') : '',
            onboarding ? ar(onboarding, 'خطوة تهيئة واحدة', 'خطوتا تهيئة', 'خطوات تهيئة', 'خطوة تهيئة') : '',
          ].filter(Boolean);
          const partsEn = [
            invoices ? en(invoices, 'invoice', 'invoices') : '',
            usage ? en(usage, 'usage record', 'usage records') : '',
            onboarding ? en(onboarding, 'onboarding step', 'onboarding steps') : '',
          ].filter(Boolean);
          const listAr = partsAr.length > 1 ? `${partsAr.slice(0, -1).join('، ')} و${partsAr[partsAr.length - 1]}` : partsAr[0];
          const listEn = partsEn.length > 1 ? `${partsEn.slice(0, -1).join(', ')} and ${partsEn[partsEn.length - 1]}` : partsEn[0];
          return redirect(res, '/app/tenants?err=' + encodeURIComponent(T(
            `لا يمكن حذف ${tenant.name}: عليه ${listAr}. أوقفه بدلًا من حذفه.`,
            `Cannot delete ${nameEn}: it has ${listEn}. Suspend it instead.`)));
        }
        run('DELETE FROM tenants WHERE id = ?', id);
        return redirect(res, '/app/tenants?msg=' + encodeURIComponent(T('تم حذف المستأجر', 'Tenant deleted')));
      }

      const tenantSuspend = pathname.match(/^\/app\/tenants\/(\d+)\/suspend$/);
      if (tenantSuspend && req.method === 'POST') {
        const id = Number(tenantSuspend[1]);
        const tenant = one('SELECT * FROM tenants WHERE id = ?', id);
        if (!tenant) return redirect(res, '/app/tenants?err=' + encodeURIComponent(T('المستأجر غير موجود', 'That tenant no longer exists')));
        run("UPDATE tenants SET status = 'suspended' WHERE id = ?", id);
        return redirect(res, '/app/tenants?msg=' + encodeURIComponent(T(`تم إيقاف ${tenant.name}`, `${translateText(tenant.name, 'en')} suspended`)));
      }

      // the way back out of suspended: without it an admin can stop a tenant and never
      // start it again, which is a one-way door in a surface people buy
      const tenantActivate = pathname.match(/^\/app\/tenants\/(\d+)\/activate$/);
      if (tenantActivate && req.method === 'POST') {
        const id = Number(tenantActivate[1]);
        const tenant = one('SELECT * FROM tenants WHERE id = ?', id);
        if (!tenant) return redirect(res, '/app/tenants?err=' + encodeURIComponent(T('المستأجر غير موجود', 'That tenant no longer exists')));
        run("UPDATE tenants SET status = 'active' WHERE id = ?", id);
        return redirect(res, '/app/tenants?msg=' + encodeURIComponent(T(`تم تفعيل ${tenant.name}`, `${translateText(tenant.name, 'en')} reactivated`)));
      }

      if (pathname === '/app/rbac') { sendHtml(res, admin.rbacPage({ flash: msg, error: err, user, rows: q.rbac() })); return; }
      if (pathname === '/app/billing') {
        const filters = { status: url.searchParams.get('status') || '', q: url.searchParams.get('q') || '' };
        const iTotal = q.invoicesTotal(filters);
        const iPages = Math.max(1, Math.ceil(iTotal / 30));
        const iPage = Math.min(iPages, Math.max(1, Number(url.searchParams.get('page') || 1) || 1));
        sendHtml(res, admin.billingPage({ flash: msg, error: err, user, plans: q.planStats(), inv: q.invoices({ ...filters, offset: (iPage - 1) * 30 }), total: iTotal, page: iPage, pages: iPages, istats: q.invoiceStats(), opts: { statuses: choices('invoices', getLang()) }, filters }));
        return;
      }
      if (pathname === '/app/usage') { sendHtml(res, admin.usagePage({ flash: msg, error: err, user, rows: q.usage(), top: q.usageTop(8), kpis: q.kpis(), metered: q.usageMetered(), total: q.kpis().total })); return; }
      if (pathname === '/app/flags') { sendHtml(res, admin.flagsPage({ flash: msg, error: err, user, rows: q.flags() })); return; }
      if (pathname === '/app/branding' && req.method === 'GET') {
        sendHtml(res, admin.brandingPage({ flash: msg, error: err, user, settings: q.brandSettings(), kpis: q.kpis() }));
        return;
      }
      if (pathname === '/app/branding' && req.method === 'POST') {
        const b = await readBody(req);
        for (const key of ['brand_name', 'support_email', 'support_phone', 'billing_day']) if (b.has(key)) setSetting(key, String(b.get(key) || ''));
        redirect(res, '/app/branding?msg=' + encodeURIComponent(T('تم حفظ الهوية', 'Branding saved')));
        return;
      }
      if (pathname === '/app/apikeys') { sendHtml(res, admin.apiKeysPage({ flash: msg, error: err, user, rows: q.apiKeys() })); return; }
      if (pathname === '/app/notifications') { sendHtml(res, admin.notificationsPage({ flash: msg, error: err, user, rows: q.notifications() })); return; }
      if (pathname === '/app/logs') { sendHtml(res, admin.logsPage({ flash: msg, error: err, user, rows: q.logs(24) })); return; }
      if (pathname === '/app/docs') { sendHtml(res, admin.docsPage({ flash: msg, error: err, user, kpis: q.kpis() })); return; }
      if (pathname === '/app/admin' && req.method === 'GET') {
        sendHtml(res, admin.adminPage({ flash: msg, error: err, user, settings: q.brandSettings(), accounts: all('SELECT * FROM users ORDER BY id'), flash: msg, error: err }));
        return;
      }
      if (pathname === '/app/admin' && req.method === 'POST') {
        const b = await readBody(req);
        for (const key of ['brand_name', 'support_phone', 'support_email', 'billing_day']) if (b.has(key)) setSetting(key, String(b.get(key) || ''));
        redirect(res, '/app/admin?msg=' + encodeURIComponent(T('تم حفظ الإعدادات', 'Settings saved')));
        return;
      }
      sendHtml(res, errorPage({ code: 404, title: T('الصفحة غير موجودة', 'Page not found'), body: T('العنوان الذي فتحته غير موجود في هذا التطبيق.', 'The address you opened does not exist in this app.') }), 404);
      return;
    }

    if (pathname.startsWith('/m/agent')) {
      if (!user) return redirect(res, '/login?next=/m/agent');
      if (user.role !== 'agent') return redirect(res, homeFor(user));
      if (pathname === '/m/agent/step' && req.method === 'POST') {
        const b = await readBody(req);
        // a named step can move both ways; without a name it is the next unfinished one
        const named = Number(b.get('id') || 0);
        const first = named
          ? q.onboarding().find((o) => Number(o.id) === named)
          : q.onboarding().find((o) => o.status !== 'جاهز');
        const next = String(b.get('status') || 'in_progress');
        const safe = ['ready', 'in_progress', 'editable', 'white_label'].includes(next) ? next : 'in_progress';
        // reopening a finished step must not leave it reading 100%
        if (first) run('UPDATE onboarding SET status = ?, progress = CASE WHEN ? = \'ready\' THEN 100 WHEN progress >= 100 THEN 60 ELSE progress END WHERE id = ?',
          safe, safe, first.id);
        redirect(res, '/m/agent?msg=' + encodeURIComponent(T('تم تحديث خطوة التهيئة', 'Onboarding step updated')));
        return;
      }
      sendHtml(res, agentApp({ user, ...q.agentPayload(), flash: msg }));
      return;
    }

    if (pathname.startsWith('/m/client')) {
      if (!user) return redirect(res, '/login?next=/m/client');
      if (user.role !== 'client') return redirect(res, homeFor(user));
      if (pathname === '/m/client/upgrade' && req.method === 'POST') {
        redirect(res, '/m/client?msg=' + encodeURIComponent(T('تم إرسال طلب الترقية لفريق المنصة', 'Upgrade request sent to the platform team')));
        return;
      }
      sendHtml(res, clientApp({ user, ...q.clientPayload(user.tenant_id || 1), flash: msg }));
      return;
    }

    sendHtml(res, errorPage({ code: 404, title: T('الصفحة غير موجودة', 'Page not found'), body: T('العنوان الذي فتحته غير موجود في هذا التطبيق.', 'The address you opened does not exist in this app.') }), 404);
  } catch (e) {
    // the exception stays in the log: an operator gets a sentence, never a database string
    console.error(e);
    const linked = /FOREIGN KEY constraint|constraint failed/i.test(String(e && e.message));
    const status = linked ? 409 : 500;
    sendHtml(res, errorPage({
      code: status,
      title: linked ? T('لا يمكن إتمام العملية', 'That action is blocked') : T('حصل خطأ غير متوقع', 'Something went wrong'),
      body: linked
        ? T('السجل مرتبط بسجلات أخرى، لذلك لم تُنفَّذ العملية. أزل الارتباط ثم أعد المحاولة.', 'This record is still linked to other records, so nothing changed. Remove the link and try again.')
        : T('لم تكتمل العملية. جرّب مرة أخرى، وإن تكرر الأمر فأبلغ فريق المنصة.', 'The action did not finish. Try again, and tell the platform team if it keeps happening.'),
    }), status);
  }
});

server.listen(PORT, () => console.log(`SaaS Builder on http://localhost:${PORT}`));
