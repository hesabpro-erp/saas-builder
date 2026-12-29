import { esc, doc, brand, getLang } from './layout.js';
import { num, pct, money } from '../format.js';

const COPY = {
  ar: {
    title: 'تسجيل الدخول · بُنيان', desc: 'تسجيل الدخول',
    h2: 'منصتك جاهزة من أول يوم',
    lead: 'عملاء ومساحاتهم، فواتير وصلاحيات وسجلات، على الكمبيوتر والموبايل.',
    stats: ['عميل على النظام', 'فاتورة صادرة', 'إيراد مُحصّل'],
    h1: 'تسجيل الدخول', sub: 'ادخل بحساب الفريق أو حساب العميل.',
    email: 'البريد الإلكتروني', password: 'كلمة المرور', submit: 'دخول',
    demoHead: 'حسابات جاهزة للدخول',
    demos: [
      ['مدير النظام', 'أحمد فتحي', 'admin@bunyan.app', 'admin1234', 'كل العملاء والفواتير والإعدادات'],
      ['مديرة تهيئة المستأجرين', 'سلمى درويش', 'agent@bunyan.app', 'agent1234', 'خطوات التهيئة ومتابعة العملاء الجدد من الموبايل'],
      ['مدير حساب عميل', 'كريم عادل', 'client@bunyan.app', 'client1234', 'فواتيره واستخدامه من الموبايل'],
    ],
    note: 'اختر حسابًا لتدخل به مباشرة، وكل حساب يفتح على شاشته.',
  },
  en: {
    title: 'Sign in · Bunyan', desc: 'Sign in',
    h2: 'Your platform is ready from day one',
    lead: 'Customers and their workspaces, invoices, permissions and logs, on desktop and mobile.',
    stats: ['Customers on the system', 'Invoices issued', 'Revenue collected'],
    h1: 'Sign in', sub: 'Sign in with a team account or a customer account.',
    email: 'Email', password: 'Password', submit: 'Sign in',
    demoHead: 'Accounts ready to use',
    demos: [
      ['System administrator', 'Ahmed Fathy', 'admin@bunyan.app', 'admin1234', 'Every customer, invoice and setting'],
      ['Tenant onboarding manager', 'Salma Darwish', 'agent@bunyan.app', 'agent1234', 'Onboarding steps and new customers, from the phone'],
      ['Customer account manager', 'Karim Adel', 'client@bunyan.app', 'client1234', 'Their own invoices and usage, from the phone'],
    ],
    note: 'Pick an account to go straight in. Each one opens on its own screen.',
  },
};

export function loginPage({ kpis, error = '', next = '' }) {
  const lang = getLang() === 'en' ? 'en' : 'ar';
  const t = COPY[lang];
  const body = `<div class="auth-wrap">
  <aside class="auth-side">
    <div class="brand brand-light" style="font-size:22px">${brand()}</div>
    <h2>${t.h2}</h2>
    <p>${t.lead}</p>
    <div class="stats">
      <div><b>${num(kpis.total)}</b><span>${t.stats[0]}</span></div>
      <div><b>${num(kpis.invoices)}</b><span>${t.stats[1]}</span></div>
      <div><b>${money(kpis.mrr)}</b><span>${t.stats[2]}</span></div>
    </div>
  </aside>
  <main class="auth-main">
    <div class="auth-card">
      <h1>${t.h1}</h1>
      <div class="sub">${t.sub}</div>
      ${error ? `<div class="alert alert-error">${esc(error)}</div>` : ''}
      <form method="post" action="/login">
        <input type="hidden" name="next" value="${esc(next)}" />
        <div class="field"><label for="email">${t.email}</label><input id="email" name="email" type="email" autocomplete="username" required /></div>
        <div class="field"><label for="password">${t.password}</label><input id="password" name="password" type="password" autocomplete="current-password" required /></div>
        <button class="btn btn-cta btn-block" type="submit">${t.submit}</button>
      </form>
      <div class="demo-accounts">
        <h4>${t.demoHead}</h4>
        ${t.demos.map(([role, who, mail, pass, gets]) => `<form method="post" action="/login">
          <input type="hidden" name="email" value="${mail}" /><input type="hidden" name="password" value="${pass}" />
          <button class="demo-btn" type="submit">
            <b>${esc(role)}</b>
            <small>${esc(who)}</small>
            <small dir="ltr">${esc(mail)} · ${esc(pass)}</small>
            <small class="gets">${esc(gets)}</small>
          </button>
        </form>`).join('\n        ')}
      </div>
      <p class="auth-note">${t.note}</p>
    </div>
  </main>
</div>`;
  return doc({ title: t.title, description: t.desc, body });
}
