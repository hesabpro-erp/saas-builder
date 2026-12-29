import { createSchema, db, run, one } from './db.js';
import { hashPassword } from './auth.js';

let s = 20260218;
const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const dayAgo = (n, h = 11) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, ri(0, 59), 0, 0); return d.toISOString().slice(0, 19).replace('T', ' '); };

const NAMES = ['شركة رِواق', 'أكاديمية سطر', 'متجر لمسة', 'مطاعم البركة', 'مؤسسة أفق', 'معامل الضوء', 'شركة النيل', 'بيت الحلول',
  'فريق نبض', 'استوديو مدار', 'شركة تكامل', 'منصة جسر', 'مكتب البيان', 'شركة إتقان', 'متجر زاد', 'أكاديمية مدى',
  'شركة صفوة', 'مؤسسة ركن', 'فريق وثاق', 'شركة مسار', 'متجر عبق', 'مكتب النخبة', 'شركة رصد', 'منصة وشاح',
  'شركة بيادر', 'أكاديمية قلم', 'فريق سند', 'شركة معالم', 'متجر ريف', 'مؤسسة جوهر', 'شركة تكوين', 'فريق أثر',
  'شركة مناهل', 'مكتب الأمانة', 'متجر كرم', 'شركة رواسي', 'فريق بوصلة', 'منصة سلاسل'];
const PLANS = [['أساسي', 490], ['نمو', 1490], ['مؤسسي', 3900]];
const COLORS = ['#7c3aed', '#4f46e5', '#0ea5e9', '#059669', '#d97706', '#db2777', '#0891b2', '#7c2d12'];
const REGIONS = ['الرياض', 'القاهرة', 'دبي', 'عمان', 'الكويت'];

function seedDatabase() {
  createSchema();
  db.exec(`DELETE FROM users; DELETE FROM settings; DELETE FROM tenants; DELETE FROM plans; DELETE FROM invoices;
    DELETE FROM usage_metrics; DELETE FROM flags; DELETE FROM api_keys; DELETE FROM notifications; DELETE FROM logs;
    DELETE FROM rbac; DELETE FROM onboarding;`);

  [['أساسي', 490, 'شهري', '٣ مستخدمين|١٠ آلاف طلب|دعم بريدي|لوحة أساسية'],
    ['نمو', 1490, 'شهري', '١٠ مستخدمين|١٠٠ ألف طلب|تكاملات وAPI|تقارير متقدمة'],
    ['مؤسسي', 3900, 'شهري', 'مستخدمون غير محدود|طلبات غير محدودة|SSO وRBAC|مدير حساب مخصص']]
    .forEach(([n, p, i, f], idx) => run('INSERT INTO plans (id,name,price,interval,features) VALUES (?,?,?,?,?)', idx + 1, n, p, i, f));

  const statuses = [];
  for (let i = 0; i < 38; i++) statuses.push('trial');
  for (let i = 0; i < 52; i++) statuses.push('active');
  for (let i = 0; i < 6; i++) statuses.push('suspended');

  const active = [];
  statuses.forEach((st, i) => {
    const name = NAMES[i % NAMES.length] + (i >= NAMES.length ? ` ${Math.floor(i / NAMES.length) + 1}` : '');
    const plan = pick(PLANS)[0];
    const created = st === 'trial' ? dayAgo(ri(0, 13), ri(8, 20)) : dayAgo(ri(20, 420), ri(8, 20));
    const mrr = st === 'active' ? pick([490, 1490, 3900, 2490, 890, 1490]) : 0;
    if (st === 'active') active.push({ i, mrr });
    run('INSERT INTO tenants (name,domain,plan,status,mrr,users,created_at,owner,initials,color,region) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
      name, `app.${['rawaq', 'satr', 'lamsa', 'baraka', 'ufuq', 'daw', 'nil', 'hulul'][i % 8]}.sa`, plan, st, mrr,
      ri(2, 240), created, pick(['أحمد فتحي', 'سلمى درويش', 'كريم عادل', 'منة حسن', 'طارق سامي']),
      name.split(' ')[1] ? name.split(' ')[1].slice(0, 2) : name.slice(0, 2), pick(COLORS), pick(REGIONS));
  });

  const live = db.prepare("SELECT id FROM tenants WHERE status = 'active' ORDER BY id").all();
  const mix = [].concat(Array(12).fill('مؤسسي'), Array(6).fill('نمو'), Array(34).fill('أساسي'));
  const priceOf = { 'أساسي': 490, 'نمو': 1490, 'مؤسسي': 3900 };
  live.forEach((t, i) => {
    const plan = mix[i] || 'أساسي';
    const mrr = plan === 'مؤسسي' && i < 4 ? 3800 : priceOf[plan];
    run('UPDATE tenants SET plan = ?, mrr = ? WHERE id = ?', plan, mrr, t.id);
  });

  const tenants = db.prepare('SELECT id, plan, mrr FROM tenants').all();
  const priceByPlan = { 'أساسي': 490, 'نمو': 1490, 'مؤسسي': 3900 };
  for (let i = 0; i < 210; i++) {
    const t = pick(tenants);
    // an invoice bills what that tenant actually pays, so its history matches its own revenue
    const amount = t.mrr > 0 ? t.mrr : priceByPlan[t.plan];
    const st = rnd() < 0.72 ? 'paid' : rnd() < 0.7 ? 'pending' : 'overdue';
    run('INSERT INTO invoices (ref,tenant_id,amount,status,issued_at,due_at) VALUES (?,?,?,?,?,?)',
      `INV-${4500 + i}`, t.id, amount, st, dayAgo(ri(0, 150), 10), dayAgo(-ri(-3, 20), 10));
  }

  const metrics = ['طلبات API', 'مستخدمون نشطون', 'تخزين (جيجا)', 'رسائل بريد'];
  tenants.slice(0, 60).forEach((t) => {
    metrics.forEach((m) => run('INSERT INTO usage_metrics (tenant_id,metric,qty,period) VALUES (?,?,?,?)',
      t.id, m, m === 'طلبات API' ? ri(4000, 240000) : m === 'مستخدمون نشطون' ? ri(3, 220) : m === 'تخزين (جيجا)' ? ri(2, 480) : ri(200, 24000), 'ديسمبر ٢٠٢٦'));
  });

  [['وضع ليلي للوحة', 'dark_dashboard', 100, 'on', 96], ['تصدير التقارير PDF', 'pdf_export', 100, 'on', 74],
    ['تعدد العملاء', 'multi_tenant', 100, 'on', 90], ['الفوترة بالاستخدام', 'usage_billing', 40, 'rolling_out', 22],
    ['هوية مخصصة كاملة', 'white_label', 25, 'rolling_out', 14], ['دخول موحد SSO', 'sso', 60, 'on', 41],
    ['مساعد ذكي للتذاكر', 'ai_assist', 10, 'off', 6], ['تصدير الفواتير للـERP', 'erp_sync', 0, 'off', 0]]
    .forEach(([n, k, r, st, t], i) => run('INSERT INTO flags (id,name,key,rollout,status,tenants,updated_at) VALUES (?,?,?,?,?,?,?)', i + 1, n, k, r, st, t, dayAgo(ri(0, 20), 12)));

  [['مفتاح الإنتاج', 'sk_live_7f2a', 'read_write', 'active'], ['مفتاح الاختبار', 'sk_test_9c1b', 'read_write', 'active'],
    ['تكامل الفوترة', 'sk_live_3d8e', 'billing', 'active'], ['مفتاح التحليلات', 'sk_live_5b4c', 'read', 'active'],
    ['مفتاح قديم', 'sk_live_1a0f', 'read_write', 'revoked'], ['مفتاح الشريك', 'sk_live_8e6d', 'read', 'active']]
    .forEach(([n, p, sc, st], i) => run('INSERT INTO api_keys (id,name,prefix,scope,created_at,last_used,status) VALUES (?,?,?,?,?,?,?)',
      i + 1, n, p, sc, dayAgo(ri(30, 300), 10), dayAgo(ri(0, 5), 14), st));

  [['إطلاق فئة نمو', 'email', 'all', 'sent'], ['صيانة مجدولة الأحد', 'in_app', 'active', 'sent'],
    ['مراجعة الحساب تنتهي قريبًا', 'email', 'trial', 'sent'], ['تفعيل ميزات جديدة', 'in_app', 'all', 'sent'],
    ['فاتورة متأخرة', 'email', 'overdue', 'scheduled'], ['تقرير الاستخدام الشهري', 'email', 'active', 'scheduled'],
    ['تحديث وثائق API', 'email', 'developers', 'draft'], ['إشعار تحديث النظام', 'in_app', 'active', 'sent']]
    .forEach(([t, ch, au, st], i) => run('INSERT INTO notifications (id,title,channel,audience,sent_at,status) VALUES (?,?,?,?,?,?)', i + 1, t, ch, au, dayAgo(ri(0, 25), 13), st));

  const LOGS = [['info', 'billing', 'تم إصدار فاتورة جديدة'], ['warn', 'usage', 'تجاوز حد الطلبات لمستأجر'],
    ['error', 'auth', 'محاولة دخول فاشلة متكررة'], ['info', 'tenant', 'تم تفعيل مستأجر جديد'],
    ['info', 'flags', 'تم تفعيل علم ميزة لمستأجرين'], ['error', 'api', 'مفتاح غير صالح استُخدم'],
    ['warn', 'billing', 'فشل تحصيل متكرر'], ['info', 'onboarding', 'اكتملت تهيئة مستأجر']];
  for (let i = 0; i < 30; i++) {
    const l = LOGS[i % LOGS.length];
    run('INSERT INTO logs (level,source,message,created_at) VALUES (?,?,?,?)', l[0], l[1], l[2], dayAgo(ri(0, 10), ri(0, 23)));
  }

  [['مالك المنصة', 'كل المستأجرين', 3, 'صلاحية كاملة'], ['مدير فوترة', 'الفوترة والفواتير', 4, 'بدون إدارة مستخدمين'],
    ['مهندس منصة', 'النشر والأعلام', 6, 'بدون بيانات دفع'], ['دعم عملاء', 'التذاكر والمستأجرين', 9, 'قراءة فقط للفوترة'],
    ['مطور تكاملات', 'مفاتيح API', 5, 'وصول محدود']]
    .forEach(([r, sc, m, n], i) => run('INSERT INTO rbac (id,role,scope,members,note) VALUES (?,?,?,?,?)', i + 1, r, sc, m, n));

  [['شركة رِواق', 'تسجيل ودخول', 100, 'أحمد فتحي', 'ready'], ['أكاديمية سطر', 'تعدد العملاء', 100, 'سلمى درويش', 'ready'],
    ['متجر لمسة', 'الفاتورة', 80, 'كريم عادل', 'editable'], ['مطاعم البركة', 'هوية مخصصة', 55, 'منة حسن', 'white_label'],
    ['مؤسسة أفق', 'ربط النطاق', 40, 'طارق سامي', 'in_progress'], ['معامل الضوء', 'ترحيل البيانات', 25, 'أحمد فتحي', 'in_progress'],
    ['فريق نبض', 'تدريب الفريق', 70, 'سلمى درويش', 'in_progress'], ['شركة تكامل', 'تسجيل ودخول', 100, 'كريم عادل', 'ready'],
    ['منصة جسر', 'الفاتورة', 90, 'منة حسن', 'ready'], ['شركة إتقان', 'هوية مخصصة', 30, 'طارق سامي', 'in_progress']]
    .forEach(([t, st, p, o, s], i) => run('INSERT INTO onboarding (id,tenant,step,progress,owner,status,due_day) VALUES (?,?,?,?,?,?,?)',
      i + 1, t, st, p, o, s, dayAgo(-ri(1, 20), 12)));

  [['brand_name', 'بُنيان'], ['support_phone', '0100 774 2211'], ['support_email', 'support@bunyan.app'],
    ['billing_day', '١ من كل شهر'], ['trial_days', '14'], ['footer_note', 'لوحة تشغيل فريق بُنيان.']]
    .forEach(([k, v]) => run('INSERT INTO settings (key,value) VALUES (?,?)', k, v));

  run('INSERT INTO users (id,name,email,password_hash,role,job_title,phone,photo,tenant_id) VALUES (?,?,?,?,?,?,?,?,?)',
    1, 'أحمد فتحي', 'admin@bunyan.app', hashPassword('admin1234'), 'admin', 'مالك المنصة', '0100 331 4455', '', null);
  run('INSERT INTO users (id,name,email,password_hash,role,job_title,phone,photo,tenant_id) VALUES (?,?,?,?,?,?,?,?,?)',
    2, 'سلمى درويش', 'agent@bunyan.app', hashPassword('agent1234'), 'agent', 'مديرة تهيئة المستأجرين', '0100 442 5566', '', null);
  const paidTenant = one("SELECT id FROM tenants WHERE status = 'active' ORDER BY id LIMIT 1").id;
  run('INSERT INTO users (id,name,email,password_hash,role,job_title,phone,photo,tenant_id) VALUES (?,?,?,?,?,?,?,?,?)',
    3, 'كريم عادل', 'client@bunyan.app', hashPassword('client1234'), 'client', 'مدير حساب مستأجر', '0100 553 6677', '', paidTenant);

  console.log('seeded', one('SELECT count(*) AS n FROM tenants').n, 'tenants');
}

export { seedDatabase };

if (process.argv[1] && process.argv[1].endsWith('seed.js')) seedDatabase();
