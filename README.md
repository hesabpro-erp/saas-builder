# بُنيان — SaaS Builder

منصة عربية (RTL) لبناء وإدارة تطبيقات SaaS: صفحة تعريفية، لوحة تحكم بـ ١٣ شاشة، تطبيق فريق التهيئة، وتطبيق المستأجر. Node.js 22 + SQLite، بدون أي حزم خارجية.

## التشغيل

```bash
node server.js        # http://localhost:3000
```

إعادة الضبط: `rm -rf data && node server.js`.

## الحسابات التجريبية

| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| مالك المنصة (إدارة) | admin@bunyan.app | admin1234 |
| مديرة تهيئة المستأجرين (تطبيق) | agent@bunyan.app | agent1234 |
| مدير حساب مستأجر (تطبيق) | client@bunyan.app | client1234 |

الدخول السريع: `/login/demo/admin`، `/login/demo/agent`، `/login/demo/client`.

## الشاشات

- `/` الصفحة التعريفية: هيرو، ٣٨ عميل تجريبي / ٣ خطط / ٧٢٬٠٠٠ ج إيراد شهري، بطاقات القدرات بصور حقيقية، الخطط، المطورون.
- `/login`
- `/app` لوحة التحكم: المؤشرات، الأداء خلال ١٤ يوم، حالة المنصة، آخر النشاط، أحدث المستأجرين.
- `/app/marketing` العرض التسويقي.
- `/app/tenants` تهيئة المستأجرين وجدول المستأجرين.
- `/app/rbac` الصلاحيات.
- `/app/billing` الخطط والفواتير.
- `/app/usage` قياس الاستخدام.
- `/app/flags` أعلام الميزات.
- `/app/branding` الهوية والتخصيص (White Label).
- `/app/apikeys` مفاتيح API.
- `/app/notifications` التنبيهات.
- `/app/logs` السجلات.
- `/app/docs` وثائق المطورين.
- `/app/admin` الإعدادات والمستخدمون.
- `/m/agent` تطبيق فريق التهيئة (جوال).
- `/m/client` تطبيق المستأجر (جوال).

## البنية

```
server.js              التوجيه والجلسات وحُرّاس الأدوار
src/db.js              المخطط واتصال SQLite (auto-seed)
src/seed.js            بيانات: 96 مستأجرًا، 3 خطط، 210 فواتير، 8 أعلام، 6 مفاتيح، 30 سجلًا
src/queries.js         كل الأرقام استعلامات حيّة
src/views/             layout, landing, login, admin (13 صفحة), mobile (تطبيقان)
public/styles.css      بنفسجي #7c3aed على كحلي داكن #0b1220
scripts/screenshot.sh  21 لقطة (سطح مكتب + جوال + 768/1024/1920/390)
scripts/audit.sh       تدقيق المسارات والأدوار (33 فحصًا)
docs/screenshots/      اللقطات
```
