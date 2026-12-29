// Single dictionary module: Arabic source strings -> English, plus seeded data names.
// A key that starts or ends with an Arabic letter only matches a whole word, and numbers,
// times, money, phone numbers and emails never pass through the dictionary at all.
export const DICT = {
  // shell
  'الرئيسية': 'Home', 'المستأجرون': 'Tenants', 'الخطط': 'Plans', 'الفواتير': 'Billing',
  'الاستخدام': 'Usage', 'الصلاحيات': 'RBAC', 'الميزات': 'Feature flags', 'الهوية': 'Branding',
  'المفاتيح': 'API keys', 'الإشعارات': 'Notifications', 'السجلات': 'Logs', 'التوثيق': 'Docs',
  'الإدارة': 'Admin', 'الموظفون': 'Staff', 'لوحة التحكم': 'Dashboard', 'التسويق': 'Marketing',
  'تسجيل الدخول': 'Sign in', 'تسجيل الخروج': 'Sign out', 'دخول': 'Sign in',
  'الاسم': 'Name', 'البريد': 'Email', 'البريد الإلكتروني': 'Email', 'كلمة المرور': 'Password',
  'الصلاحية': 'Role', 'الحالة': 'Status', 'النوع': 'Type', 'الخطة': 'Plan', 'المستخدمون': 'Users',
  'المستخدم': 'User', 'النشاط': 'Activity', 'التاريخ': 'Date', 'المبلغ': 'Amount',
  'الإجمالي': 'Total', 'الحد': 'Limit', 'المتبقي': 'Remaining', 'النسبة': 'Rate',
  'إضافة': 'Add', 'أضف': 'Add', 'حذف': 'Delete', 'حفظ': 'Save', 'إلغاء': 'Cancel',
  'بحث': 'Search', 'الكل': 'All', 'عرض': 'View', 'تفاصيل': 'Details', 'تعديل': 'Edit',
  'نشط': 'Active', 'موقوف': 'Suspended', 'تجريبي': 'Trial', 'مدفوع': 'Paid', 'ملغي': 'Cancelled',
  'منتهي': 'Expired', 'معلق': 'Pending', 'مفتوح': 'Open', 'مغلق': 'Closed', 'مكتمل': 'Completed',
  'مفعّل': 'On', 'معطّل': 'Off', 'نعم': 'Yes', 'لا': 'No', 'جديد': 'New',
  'مستأجر': 'Tenant', 'مستأجرون': 'Tenants', 'مستخدمين': 'users', 'مستخدمًا': 'users',
  'خطة': 'Plan', 'خطط': 'Plans', 'فاتورة': 'Invoice', 'فواتير': 'Invoices',
  'اشتراك': 'Subscription', 'اشتراكات': 'Subscriptions', 'تجربة': 'Trial', 'تجريبيون': 'Trials',
  'الإيراد': 'Revenue', 'الإيرادات': 'Revenue', 'الاستخدام ': 'Usage ', 'حد الاستخدام': 'Usage limit',
  'الاستدعاءات': 'API calls', 'التخزين': 'Storage', 'الفريق': 'Team', 'الدور': 'Role',
  'صلاحية': 'Permission', 'صلاحيات': 'Permissions', 'مفتاح': 'Key', 'مفاتيح': 'Keys',
  'سجل': 'Log', 'سجلات': 'Logs', 'حدث': 'Event', 'الأحداث': 'Events', 'الوقت': 'Time',
  'منذ': 'ago', 'اليوم': 'Today', 'أمس': 'Yesterday', 'هذا الشهر': 'This month',
  'الشهر': 'Month', 'الأسبوع': 'Week', 'السنة': 'Year', 'ساعة': 'hour', 'دقيقة': 'minute',
  'ج.م': 'EGP', '٪': '%', 'ميزة': 'Feature', 'ميزات': 'Features', 'الرمز': 'Code',
  'الرابط': 'URL', 'النسخة': 'Version', 'اللغة': 'Language', 'المنطقة': 'Region',
  'الدولة': 'Country', 'المدينة': 'City', 'الهاتف': 'Phone', 'الموقع': 'Website',
  'الشعار': 'Logo', 'اللون': 'Colour', 'الألوان': 'Colours', 'الاسم التجاري': 'Brand name',
  'إعدادات': 'Settings', 'الإعدادات': 'Settings', 'عام': 'General', 'خاص': 'Private',
  'التقارير': 'Reports', 'تقرير': 'Report', 'ملخص': 'Summary', 'نظرة عامة': 'Overview',
  'الأداء': 'Performance', 'النمو': 'Growth', 'العملاء': 'Customers', 'العميل': 'Customer',
  'الأسعار': 'Rates', 'السعر': 'Price', 'الرصيد': 'Balance', 'الدفع': 'Payment',
  'طريقة الدفع': 'Payment method', 'كاش': 'Cash', 'فيزا': 'Card', 'محفظة': 'Wallet',
  'تحويل': 'Transfer', 'تحويل بنكي': 'Bank transfer', 'شهري': 'Monthly', 'سنوي': 'Yearly',
  'شهريًا': 'per month', 'سنويًا': 'per year', 'مجاني': 'Free', 'مدى الحياة': 'Lifetime',
  'حتى': 'up to', 'غير محدود': 'Unlimited', 'محدود': 'Limited', 'إضافة مستأجر': 'Add tenant',
  'اسم المستأجر': 'Tenant name', 'اسم الشركة': 'Company name', 'اسم الموظف': 'Staff name',
  'إنشاء': 'Create', 'تم': 'Done', 'تمت الإضافة': 'Added', 'تم الحذف': 'Deleted',
  'تم الحفظ': 'Saved', 'تم التحديث': 'Updated', 'غير موجود': 'not found',
  'لا يمكنك حذف حسابك': 'You cannot delete your own account',
  'لا يمكن حذف آخر مدير': 'The last admin cannot be deleted',
  'البريد مستخدم بالفعل': 'That email is already in use',
  'الاسم والبريد وكلمة المرور مطلوبين': 'Name, email and password are required',
  'أعلام': 'Feature flags', 'أمثلة': 'examples', 'إطلاق': 'rollout', 'الفوترة': 'Billing',
  'المطورين': 'Developers', 'بالاستخدام': 'by usage', 'بنسب': 'by percentage', 'بيئة': 'environment',
  'تتبع': 'tracing', 'تدريجي': 'gradual', 'شهرية': 'monthly', 'طلبات': 'requests',
  'أو': 'or', 'أول': 'first', 'إيراد': 'revenue', 'ادخل': 'sign in', 'استخدام': 'usage',
  'السريع': 'quick', 'الكمبيوتر': 'desktop', 'المستأجرين': 'tenant onboarding',
  'المنصة': 'platform', 'بحساب': 'with an account', 'تهيئة': 'onboarding',
  'مستأجرًا': 'tenants', 'مشتركًا': 'subscribers', 'نشطًا': 'active', 'لوحة': 'dashboard',
  'قدرة': 'capability', 'قدرات': 'capabilities', 'صورة': 'photo', 'صور': 'photos',
  'واجهة برمجية': 'API', 'سجلات': 'Logs', 'وثائق': 'Docs', 'نطاق': 'domain', 'نطاقات': 'scopes',
  'شعارك': 'your logo', 'ألوانك': 'your colours', 'نطاقك': 'your domain', 'فورية': 'instant',
  'ترقية': 'upgrade', 'تذكير': 'reminder', 'تلقائي': 'automatic', 'تلقائيًا': 'automatically',
  'تدريجيا': 'gradually', 'مئوية': 'percentage', 'نسبة مئوية': 'percentage',
  'قياس': 'metering', 'كل': 'every', 'لكل': 'per', 'نقطة': 'endpoint', 'نهاية': 'end',
  'واجهة': 'interface', 'وتخزين': 'and storage', 'وفوترة': 'and billing',
  'ومستخدمون': 'and users', 'ونطاقات': 'and scopes', 'جاهزة': 'ready', 'جاهز': 'Ready',
  'آخر': 'Latest', 'أحدث': 'Newest', 'الآن': 'now', 'التسويقي': 'Marketing', 'العرض': 'Demo',
  'الفاتورة': 'Invoice', 'تسجيل': 'Sign-up', 'تعدد': 'Multiple', 'حالة': 'Status', 'خلال': 'over',
  'أدوار': 'roles', 'أعضاء': 'members', 'إدارة': 'management', 'التذاكر': 'tickets',
  'النشر': 'publishing', 'النطاق': 'scope', 'بأدوار': 'with roles', 'بدون': 'without',
  'بقيود': 'with limits', 'بيانات': 'data', 'تكاملات': 'integrations', 'دعم': 'support',
  'دفع': 'payment', 'عضو': 'member', 'أعلى': 'Top', 'الزائدة': 'excess', 'القياس': 'Metering',
  'بريد': 'email', 'تخزين': 'storage', 'الإطلاق': 'Rollout', 'التجربة': 'Trial', 'المفتاح': 'Key',
  'الميزة': 'Feature', 'تحديث': 'update', 'تصدير': 'export', 'جزئية': 'partial', 'ذكي': 'smart',
  'عن': 'for', 'قيد': 'in progress', 'كاملة': 'full', 'أحداث': 'events', 'أخطاء': 'errors',
  'أيام': 'days', 'إصدار': 'release', 'اكتملت': 'completed', 'الأحدث': 'Newest', 'الحدث': 'Event',
  'اسم': 'name', 'التهيئة': 'Onboarding', 'الدعم': 'Support', 'الصفحة': 'Page', 'العامة': 'general',
  'النظام': 'System', 'تظهر': 'appear', 'حساب': 'account', 'الإنتاج': 'Production',
  'الإنشاء': 'Creation', 'الاختبار': 'Testing', 'التحليلات': 'Analytics', 'الشريك': 'Partner',
  'القيمة': 'Value', 'الكاملة': 'full', 'بعد': 'after', 'على': 'on', 'استحقاق': 'due',
  'إعادة': 'retry', 'العام': 'general', 'المرجع': 'Reference', 'المميزات': 'Features',
  'الأحد': 'Sunday', 'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday',
  'الخميس': 'Thursday', 'الجمعة': 'Friday', 'السبت': 'Saturday',
  'الفواتير': 'Invoices', 'الاستخدام': 'Usage', 'الخطط': 'Plans', 'الصلاحيات': 'RBAC',
  'مدفوعة': 'Paid', 'والتخصيص': 'and customisation', 'معلومة': 'info', 'معلقة': 'pending',
  'متأخرة': 'Late', 'خطأ': 'Error', 'رسل': 'sent', 'متوقف': 'Suspended', 'يوم': 'day',
  'قراءة': 'read', 'متاح': 'available', 'معاينة': 'Preview', 'ملاحظة': 'note',
  'تفعيل': 'activation', 'تحذير': 'warning', 'قابلة': 'configurable', 'هوية': 'identity',
  'مخصصة': 'custom', 'التنفيذ': 'implementation', 'فقط': 'only', 'غير': 'not',
  'محاولة': 'attempt', 'فاشلة': 'failed', 'متكررة': 'recurring', 'جديدة': 'new',
  'التطبيق': 'app', 'للتعديل': 'editable', 'نشطون': 'active', 'ودخول': 'and sign-in',
  'المستأجر': 'Tenant', 'تحتاج': 'needs', 'مستخدمون': 'users', 'صالح': 'valid', 'علم': 'flag',
  'لمستأجرين': 'for tenants', 'لمستأجر': 'for a tenant', 'فشل': 'failure', 'تحصيل': 'collection',
  'متكرر': 'recurring', 'وكتابة': 'and write', 'المشتركون': 'Subscribers', 'داخل': 'inside',
  'طلب': 'order', 'عميل': 'customer', 'محص': 'collected', 'متوسط': 'Average', 'تصفية': 'Filter',
  'ضبط': 'Settings', 'صف': 'row', 'مع': 'with', 'البيانات': 'Data', 'وصول': 'access',
  'فوترة': 'billing', 'حدود': 'limits', 'مراجعة': 'review', 'تجاوز': 'overage', 'حد': 'limit',
  'الطلبات': 'Requests', 'في': 'in', 'هاتف': 'phone', 'مدة': 'period', 'مجدولة': 'scheduled',
  'مجدول': 'scheduled', 'مخصص': 'custom', 'المعروضة': 'shown', 'مشترك': 'subscriber',
  'فوتر': 'billing', 'يومي': 'daily', 'متوقفون': 'Suspended', 'مستحق': 'due', 'إجمالي': 'Total',
  'التقدم': 'Progress', 'وقف': 'stop', 'انتهى': 'ended', 'الحالات': 'Statuses', 'هذا': 'this',
  'متأخر': 'Late', 'متابعة': 'Follow-up', 'حالات': 'statuses', 'الإصدار': 'Release',
  'الاستحقاق': 'Due date', 'للتخصيص': 'for customisation', 'كامل': 'full', 'عملاء': 'customers',
  'والمستأجرين': 'and tenants', 'للفوترة': 'for billing', 'مهندس': 'engineer',
  'والأعلام': 'and flags', 'مطور': 'developer', 'مدير': 'manager', 'والفواتير': 'and invoices',
  'مقاييس': 'Metrics', 'رسائل': 'messages', 'جيجا': 'GB', 'يحد': 'limits', 'نسب': 'percentages',
  'مخفي': 'hidden', 'نسبة': 'percentage', 'وضع': 'mode', 'ليلي': 'night', 'للوحة': 'for the dashboard',
  'موحد': 'unified', 'مساعد': 'assistant', 'للتذاكر': 'for tickets', 'تحذيرات': 'warnings',
  'مراقبة': 'monitoring', 'المستوى': 'Level', 'المصدر': 'Source', 'مستخدمو': 'users',
  'ملغاة': 'revoked', 'للاستخدام': 'for use', 'نشئ': 'created', 'قديم': 'old', 'ملغى': 'revoked',
  'تنبيهات': 'notifications', 'مسودات': 'drafts', 'وداخل': 'and inside', 'العنوان': 'Title',
  'القناة': 'Channel', 'الجمهور': 'Audience', 'المطورون': 'Developers', 'مسودة': 'draft',
  'المتأخرون': 'Late', 'الشهري': 'Monthly', 'مجانية': 'free', 'تنتهي': 'expires', 'قريب': 'soon',
  'التجريبيون': 'Trials', 'صيانة': 'maintenance', 'بنفسجي': 'purple', 'كحلي': 'navy', 'داكن': 'dark',
  'شعار': 'logo', 'ولوحة': 'and dashboard', 'الصفحات': 'Pages', 'بهوية': 'with identity',
  'واحدة': 'one', 'نقاط النهاية': 'Endpoints', 'الطريقة': 'Method', 'المسار': 'Path',
  'الوصف': 'Description', 'قائمة': 'list', 'والحالة': 'and status', 'وربطه': 'and link it',
  'بخطة': 'to a plan', 'للشهر': 'for the month', 'الحالي': 'current', 'ونسب': 'and percentages',
  'بنطاق': 'with a domain', 'محدد': 'specific', 'بداية': 'Start', 'سريعة': 'quick',
  'المصادقة': 'Authentication', 'الصيغة': 'Format', 'صفحات': 'pages', 'بصور': 'with photos',
  'وقدرات': 'and capabilities', 'حقيقية': 'real', 'بطاقات': 'cards', 'ما': 'what', 'يراه': 'sees',
  'الزائر': 'visitor', 'شهر': 'month', 'بنى': 'built', 'نفس': 'same', 'الأرقام': 'numbers',
  'هي': 'are', 'أرقام': 'numbers', 'اللوحة': 'dashboard', 'آلاف': 'thousands', 'ألف': 'thousand',
  'تقارير': 'reports', 'متقدمة': 'advanced', 'تدريب': 'training', 'ربط': 'linking',
  'ترحيل': 'migration', 'مالك': 'owner', 'مالك المنصة': 'Platform owner', 'التنبيهات': 'Notifications',
  'أوقف': 'suspended', 'محصل': 'collected', 'من': 'from', 'لل': 'for', 'ترسل': 'sends',
  'قريبا': 'soon', 'مرسل': 'sent', 'مستأجرا': 'tenants', 'مطبق': 'applied', 'مطبقة': 'applied',
  'يطبق': 'applies', 'طلبا': 'requests', 'بنيان': 'Bunyan', 'يبنى': 'built', 'يوما': 'days',
  'و': 'and',
};

// Seeded record values: tenant and company names, plan names, people, regions.
export const DATA_EN = {

  // seeded tenants, people, plans and regions
  'شركة رِواق': 'Riwaq Company', 'أكاديمية سطر': 'Satr Academy', 'متجر لمسة': 'Lamsa Store',
  'مطاعم البركة': 'El Baraka Restaurants', 'مؤسسة أفق': 'Ofoq Foundation', 'معامل الضوء': 'Daw Labs',
  'شركة النيل': 'Nile Company', 'بيت الحلول': 'Solutions House', 'فريق نبض': 'Nabd Team',
  'استوديو مدار': 'Madar Studio', 'شركة تكامل': 'Takamol Company', 'منصة جسر': 'Gisr Platform',
  'مكتب البيان': 'El Bayan Office', 'شركة إتقان': 'Itqan Company', 'متجر زاد': 'Zad Store',
  'أكاديمية مدى': 'Mada Academy', 'شركة صفوة': 'Safwa Company', 'مؤسسة ركن': 'Rukn Foundation',
  'فريق وثاق': 'Wathaq Team', 'شركة مسار': 'Masar Company', 'متجر عبق': 'Abaq Store',
  'مكتب النخبة': 'El Nokhba Office', 'شركة رصد': 'Rasad Company', 'منصة وشاح': 'Wishah Platform',
  'شركة بيادر': 'Bayadir Company', 'أكاديمية قلم': 'Qalam Academy', 'فريق سند': 'Sanad Team',
  'شركة معالم': 'Maalem Company', 'متجر ريف': 'Reef Store', 'مؤسسة جوهر': 'Jawhar Foundation',
  'شركة تكوين': 'Takween Company', 'فريق أثر': 'Athar Team', 'شركة مناهل': 'Manahil Company',
  'مكتب الأمانة': 'El Amana Office', 'متجر كرم': 'Karam Store', 'شركة رواسي': 'Rawasi Company',
  'فريق بوصلة': 'Bawsala Team', 'منصة سلاسل': 'Salasel Platform',
  'أحمد فتحي': 'Ahmed Fathy', 'سلمى درويش': 'Salma Darwish', 'كريم عادل': 'Karim Adel',
  'منة حسن': 'Menna Hassan', 'طارق سامي': 'Tarek Samy',
  'الرياض': 'Riyadh', 'القاهرة': 'Cairo', 'دبي': 'Dubai', 'عمان': 'Amman', 'الكويت': 'Kuwait City',
  'أساسي': 'Basic', 'نمو': 'Growth', 'مؤسسي': 'Enterprise',
  '٣ مستخدمين': '3 users', '١٠ آلاف طلب': '10k requests', 'دعم بريدي': 'Email support',
  'لوحة أساسية': 'Core dashboard', '١٠ مستخدمين': '10 users', '١٠٠ ألف طلب': '100k requests',
  'تكاملات وAPI': 'Integrations and API', 'تقارير متقدمة': 'Advanced reports',
  'مستخدمون غير محدود': 'Unlimited users', 'طلبات غير محدودة': 'Unlimited requests',
  'SSO وRBAC': 'SSO and RBAC', 'مدير حساب مخصص': 'Dedicated account manager',
  // usage metrics and period
  'طلبات API': 'API requests', 'مستخدمون نشطون': 'Active users', 'تخزين (جيجا)': 'Storage (GB)',
  'رسائل بريد': 'Emails sent', 'ديسمبر ٢٠٢٦': 'December 2026',
  // feature flags
  'وضع ليلي للوحة': 'Dark dashboard mode', 'تصدير التقارير PDF': 'PDF report export',
  'تعدد العملاء': 'Multi-tenant', 'الفوترة بالاستخدام': 'Usage billing',
  'هوية مخصصة كاملة': 'Full white label', 'دخول موحد SSO': 'Single sign-on',
  'مساعد ذكي للتذاكر': 'Ticket assistant', 'تصدير الفواتير للـERP': 'Invoice export to ERP',
  // api keys
  'مفتاح الإنتاج': 'Production key', 'مفتاح الاختبار': 'Test key', 'تكامل الفوترة': 'Billing integration',
  'مفتاح التحليلات': 'Analytics key', 'مفتاح قديم': 'Retired key', 'مفتاح الشريك': 'Partner key',
  'قراءة وكتابة': 'Read and write', 'فوترة فقط': 'Billing only', 'قراءة فقط': 'Read only',
  // notifications
  'إطلاق خطة نمو': 'Growth plan launch', 'صيانة مجدولة الأحد': 'Scheduled maintenance on Sunday',
  'تجربة مجانية تنتهي قريبًا': 'Free trial ending soon', 'ميزة أعلام الميزات': 'Feature flags release',
  'فاتورة متأخرة': 'Overdue invoice', 'تقرير الاستخدام الشهري': 'Monthly usage report',
  'تحديث وثائق API': 'API docs update', 'عرض ترقية سنوي': 'Annual upgrade offer',
  'بريد': 'Email', 'داخل التطبيق': 'In-app', 'كل المستأجرين': 'All tenants',
  'المشتركون': 'Subscribers', 'التجريبيون': 'Trial users', 'المتأخرون': 'Overdue accounts',
  'المطورون': 'Developers',
  // logs
  'تم إصدار فاتورة جديدة': 'New invoice issued', 'تجاوز حد الطلبات لمستأجر': 'A tenant passed its request limit',
  'محاولة دخول فاشلة متكررة': 'Repeated failed sign-in attempts', 'تم تفعيل مستأجر جديد': 'New tenant activated',
  'تم تفعيل علم ميزة لمستأجرين': 'A feature flag was turned on for tenants',
  'مفتاح غير صالح استُخدم': 'An invalid API key was used', 'فشل تحصيل متكرر': 'Repeated collection failures',
  'اكتملت تهيئة مستأجر': 'Tenant onboarding completed',
  // rbac
  'مالك المنصة': 'Platform owner', 'مدير فوترة': 'Billing manager', 'مهندس منصة': 'Platform engineer',
  'دعم عملاء': 'Customer support', 'مطور تكاملات': 'Integrations developer',
  'الفوترة والفواتير': 'Billing and invoices', 'النشر والأعلام': 'Deployment and flags',
  'التذاكر والمستأجرين': 'Tickets and tenants', 'مفاتيح API': 'API keys',
  'صلاحية كاملة': 'Full permissions', 'بدون إدارة مستخدمين': 'No user management',
  'بدون بيانات دفع': 'No payment data', 'قراءة فقط للفوترة': 'Read-only billing',
  'وصول محدود': 'Limited access',
  // onboarding
  'تسجيل ودخول': 'Sign-up and sign-in', 'الفاتورة': 'Invoicing', 'هوية مخصصة': 'Custom branding',
  'ربط النطاق': 'Domain setup', 'ترحيل البيانات': 'Data migration', 'تدريب الفريق': 'Team training',
  'جاهز': 'Ready', 'قابلة للتعديل': 'Editable', 'قيد التنفيذ': 'In progress',
  'متاح': 'Active', 'ملغى': 'Revoked', 'مُرسل': 'Sent', 'مجدول': 'Scheduled', 'مسودة': 'Draft',
  // settings and console people
  '١ من كل شهر': '1st of each month', 'مديرة تهيئة المستأجرين': 'Onboarding manager',
  'مدير حساب مستأجر': 'Tenant account manager', '٩ ص — ٦ م': '9 AM to 6 PM',
  'بيانات تجريبية للعرض.': 'Operations console for the Bunyan team.',
  // landing capability cards (seeded in server.js CAPS)
  'واجهة API': 'API console', 'أعلام الميزات': 'Feature flags',
  'قياس الاستخدام': 'Usage metering', 'وثائق المطورين': 'Developer docs',
  'مفاتيح ونطاقات لكل بيئة': 'Keys and scopes for every environment',
  'إطلاق تدريجي بنسب': 'Gradual rollout by percentage',
  'طلبات ومستخدمون وتخزين': 'Requests, users and storage',
  'تتبع كل حدث': 'Every event traced end to end',
  'أمثلة لكل نقطة نهاية': 'Examples for every endpoint',
  'الشرق': 'El Shark', 'النيل': 'Nile', 'الصفا': 'El Safa', 'الأمانة': 'El Amana',
  'المعادي': 'Maadi', 'الدقي': 'Dokki', 'مدينة نصر': 'Nasr City', 'مصر الجديدة': 'Heliopolis',
  'التجمع الخامس': 'Fifth Settlement', 'الزمالك': 'Zamalek', 'حلوان': 'Helwan',
  'المهندسين': 'Mohandessin', 'شبرا': 'Shubra', 'وسط البلد': 'Downtown',
  'أحمد': 'Ahmed', 'محمد': 'Mohamed', 'مصطفى': 'Mostafa', 'كريم': 'Karim', 'سيف': 'Seif',
  'شريف': 'Sherif', 'طارق': 'Tarek', 'عمرو': 'Amr', 'محمود': 'Mahmoud', 'مروة': 'Marwa',
  'منى': 'Mona', 'نورهان': 'Nourhan', 'هبة': 'Heba', 'هشام': 'Hesham', 'وليد': 'Walid',
  'ياسمين': 'Yasmin', 'سارة': 'Sara', 'دعاء': 'Doaa', 'إسلام': 'Islam', 'هند': 'Hend',
  'الجندي': 'El Gendy', 'الطحاوي': 'El Tahawy', 'بدوي': 'Badawy', 'سليم': 'Selim',
  'عطية': 'Attia', 'فؤاد': 'Fouad', 'قنديل': 'Kandil', 'النجار': 'El Naggar', 'منصور': 'Mansour',
  'الزيات': 'El Zayat', 'الشريف': 'El Sherif', 'السدوسي': 'El Sadousy', 'حمودة': 'Hamouda',
  'شعبان': 'Shaaban', 'الشرقاوي': 'El Sharkawy', 'رمضان': 'Ramadan',
  // tenant, company and plan names (seeded)
  'أثر': 'Athar', 'أفق': 'Ofoq', 'أكاديمية': 'Academy', 'إتقان': 'Itqan', 'استوديو': 'Studio',
  'الأمانة': 'El Amana', 'البركة': 'El Baraka', 'البيان': 'El Bayan', 'الحلول': 'Solutions',
  'الضوء': 'El Daw', 'النخبة': 'El Nokhba', 'النيل': 'Nile', 'بوصلة': 'Bossola', 'بيادر': 'Bayader',
  'بيت': 'House', 'تكامل': 'Takamol', 'تكوين': 'Takwin', 'جسر': 'Gisr', 'جوهر': 'Gawhar',
  'حسن': 'Hassan', 'درويش': 'Darwish', 'رصد': 'Rasad', 'ركن': 'Rokn', 'رواسي': 'Rawasy',
  'ريف': 'Reef', 'زاد': 'Zad', 'سامي': 'Sami', 'سطر': 'Satr', 'سلاسل': 'Salasel', 'سلمى': 'Salma',
  'سند': 'Sanad', 'شركة': 'Company', 'صفوة': 'Safwa', 'طارق': 'Tarek', 'عادل': 'Adel', 'عبق': 'Abeq',
  'فتحي': 'Fathy', 'فريق': 'Team', 'قلم': 'Qalam', 'كرم': 'Karam', 'كريم': 'Karim', 'لمسة': 'Lamsa',
  'مؤسسة': 'Foundation', 'متجر': 'Store', 'مدار': 'Madar', 'مدى': 'Mada', 'مسار': 'Masar',
  'مطاعم': 'Restaurants', 'معالم': 'Maalem', 'معامل': 'Labs', 'مكتب': 'Office', 'مناهل': 'Manahil',
  'منة': 'Menna', 'منصة': 'Platform', 'نبض': 'Nabd', 'وثاق': 'Wethaq', 'وشاح': 'Weshah',
  'أساسي': 'Basic', 'نمو': 'Growth', 'مؤسسي': 'Enterprise',
  '٣ مستخدمين': '3 users', '١٠ آلاف طلب': '10,000 tickets', 'دعم بريدي': 'Email support',
  'لوحة أساسية': 'Basic dashboard', 'مستخدمون غير محدودين': 'Unlimited users',
  'طلبات غير محدودة': 'Unlimited tickets', 'دعم أولوية': 'Priority support',
  'تكاملات كاملة': 'Full integrations', 'مدير حساب': 'Account manager',
  'رواق': 'Riwaq', 'الرياض': 'Riyadh', 'دبي': 'Dubai', 'الكويت': 'Kuwait', 'عمان': 'Amman',
  'القاهرة': 'Cairo', 'محصلة': 'collected', 'مفوتر': 'billed', 'يحصل': 'collects',
  'يوميا': 'daily', 'أولا': 'first', 'استخدم': 'use', 'استخداما': 'usage', 'تلقائيا': 'automatically',
  'يحدد': 'sets', 'مفعل': 'On', 'أنشئ': 'created', 'تعرض': 'shown', 'لم': 'not',
};

// plan feature lines are seeded as separate segments, so each one gets its own English
export const FEAT_EN = {
  '٣ مستخدمين': '3 users', '١٠ آلاف طلب': '10k requests', 'دعم بريدي': 'Email support',
  'لوحة أساسية': 'Core dashboard', '١٠ مستخدمين': '10 users', '١٠٠ ألف طلب': '100k requests',
  'تكاملات وAPI': 'Integrations and API', 'تقارير متقدمة': 'Advanced reports',
  'مستخدمون غير محدود': 'Unlimited users', 'طلبات غير محدودة': 'Unlimited requests',
  'SSO وRBAC': 'SSO and RBAC', 'مدير حساب مخصص': 'Dedicated account manager',
};

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const KEYS = Object.keys(DICT)
  .filter((k) => k && k.trim() && !/^[\d\s.,%٪]+$/.test(k))
  .sort((a, b) => b.length - a.length);

export function langFromReq(req, url) {
  const q = url && url.searchParams.get('lang');
  if (q === 'en' || q === 'ar') return q;
  const cookie = String(req.headers.cookie || '');
  const m = cookie.match(/(?:^|;\s*)lang=(en|ar)/);
  return m ? m[1] : 'ar';
}

export function dirFor(lang) { return lang === 'en' ? 'ltr' : 'rtl'; }

const SEP = '\u241F';

// A seeded value may hold both languages as "Arabic␟English". Print the side the
// current view speaks, at render time, so two values never share one text run.
export function pick(value) {
  const text = String(value ?? '');
  if (!text.includes(SEP)) return text;
  const parts = text.split(SEP);
  return LANG === 'en' ? parts[1] ?? parts[0] : parts[0];
}

let LANG = 'ar';
export function setLangState(lang) { LANG = lang === 'en' ? 'en' : 'ar'; }
export function langState() { return LANG; }

// Numbers, times, dates, money, phone numbers, emails and URLs never pass through the
// dictionary: they are data, and a key like "م" must never touch a 2:00 PM time.
const PROTECT = /(\+?\d[\d\s\-()]{5,}\d|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|https?:\/\/[^\s<"]+|[\d\u0660-\u0669]+(?:[:.\/][\d\u0660-\u0669]+)*)/g;

export function translateText(text, lang) {
  let out = String(text);
  if (lang === 'en') out = out.replace(/[^\u241F<>]*\u241F/g, '');
  else out = out.replace(/\u241F[^\u241F<>]*/g, '');
  if (lang !== 'en') return out;
  const { map, re } = combined();
  return out.replace(re, (m) => map.get(m) ?? m);
}

let COMBINED = null;
function combined() {
  if (COMBINED) return COMBINED;
  const map = new Map();
  for (const k of Object.keys(DICT)) map.set(stripTashkeel(k), DICT[k]);
  for (const k of Object.keys(DATA_EN)) map.set(stripTashkeel(k), DATA_EN[k]);
  for (let i = 0; i < MONTHS_AR.length; i++) map.set(MONTHS_AR[i], MONTHS_EN[i]);
  const AR = '[\\u0621-\\u064A]';
  const keys = [...map.keys()]
    .filter((k) => k && k.trim() && !/^[\d\s.,%٪]+$/.test(k))
    .sort((a, b) => b.length - a.length);
  const esc = (k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // a key that starts or ends with an Arabic letter only matches a whole word, so "من"
  // can never chew "مناديب" and leave a stub behind
  const wrap = (k) =>
    (/^[\u0621-\u064A]/.test(k) ? `(?<!${AR})` : '') +
    esc(k) +
    (/[\u0621-\u064A]$/.test(k) ? `(?!${AR})` : '');
  COMBINED = { map, re: new RegExp(keys.map(wrap).join('|'), 'g') };
  return COMBINED;
}

// translate one text run, keeping numbers and contact details out of the dictionary
function stripTashkeel(text) {
  return text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
}

function translateRun(text) {
  const { map, re } = combined();
  text = stripTashkeel(text);
  return text
    .split(PROTECT)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(re, (m) => map.get(m) ?? m)))
    .join('');
}

const stripSep = (out, lang) => out.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => {
  if (tag) {
    return tag.replace(/alt="([^"]*)"/g, (mm, a) => `alt="${lang === 'en' ? a.replace(/[^\u241F]*\u241F/g, '') : a.replace(/\u241F[^\u241F]*/g, '')}"`);
  }
  return lang === 'en' ? text.replace(/[^\u241F<>]*\u241F/g, '') : text.replace(/\u241F[^\u241F<>]*/g, '');
});

export function translateHtml(html, lang) {
  const kept = [];
  let out = String(html).replace(/value="([^"]*)"/g, (m, v) => {
    kept.push(v);
    return `value="\u0000${kept.length - 1}\u0000"`;
  });
  out = stripSep(out, lang);
  if (lang === 'en') {
    out = out.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => (tag ? tag : translateRun(text)));
    // attributes people can read are text too: titles, placeholders and aria labels
    out = out.replace(/(title|placeholder|aria-label)="([^"]*)"/g, (m, name, val) => `${name}="${translateRun(val)}"`);
    // numbers are data: print them in Latin digits with Latin punctuation in English
    out = out.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
    out = out.replace(/،/g, ',');
  }
  out = out.replace(/value="\u0000(\d+)\u0000"/g, (m, i) => `value="${kept[Number(i)]}"`);
  return out;
}

export function t(lang, key) {
  return lang === 'en' ? DICT[key] || key : key;
}
