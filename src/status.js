// Status values are codes in the database and labels at the edge.
// The console is bilingual, so a stored value must never be display text: the same row is
// read by an Arabic screen and an English one, and a form in either language writes it back.
import { db, all, run, declaredDDL } from './db.js';

export const KINDS = {
  tenants: {
    table: 'tenants', column: 'status',
    codes: {
      trial: { ar: 'تحت التهيئة', en: 'Onboarding', chip: 'amber' },
      active: { ar: 'نشط', en: 'Active', chip: 'green' },
      suspended: { ar: 'متوقف', en: 'Suspended', chip: 'grey' },
    },
  },
  flags: {
    table: 'flags', column: 'status',
    codes: {
      on: { ar: 'مفعّل', en: 'On', chip: 'green' },
      rolling_out: { ar: 'إطلاق تدريجي', en: 'Rolling out', chip: 'amber' },
      off: { ar: 'متوقف', en: 'Off', chip: 'grey' },
    },
  },
  keys: {
    table: 'api_keys', column: 'status',
    codes: {
      active: { ar: 'متاح', en: 'Active', chip: 'green' },
      revoked: { ar: 'ملغى', en: 'Revoked', chip: 'grey' },
    },
  },
  notifications: {
    table: 'notifications', column: 'status',
    codes: {
      sent: { ar: 'مُرسل', en: 'Sent', chip: 'green' },
      scheduled: { ar: 'مجدول', en: 'Scheduled', chip: 'amber' },
      draft: { ar: 'مسودة', en: 'Draft', chip: 'grey' },
    },
  },
  invoices: {
    table: 'invoices', column: 'status',
    codes: {
      paid: { ar: 'مدفوعة', en: 'Paid', chip: 'green' },
      pending: { ar: 'معلقة', en: 'Pending', chip: 'amber' },
      overdue: { ar: 'متأخرة', en: 'Overdue', chip: 'red' },
    },
  },
  notificationChannel: {
    table: 'notifications', column: 'channel',
    codes: {
      email: { ar: 'بريد', en: 'Email', chip: 'navy' },
      in_app: { ar: 'داخل التطبيق', en: 'In app', chip: 'grey' },
      unknown: { ar: 'غير معروف', en: 'Unknown', chip: 'grey' },
    },
  },
  notificationAudience: {
    table: 'notifications', column: 'audience',
    codes: {
      all: { ar: 'كل المستأجرين', en: 'All tenants', chip: 'navy' },
      active: { ar: 'المشتركون', en: 'Subscribers', chip: 'green' },
      trial: { ar: 'قيد التهيئة', en: 'Onboarding', chip: 'amber' },
      overdue: { ar: 'المتأخرون', en: 'Overdue', chip: 'red' },
      developers: { ar: 'المطورون', en: 'Developers', chip: 'grey' },
      unknown: { ar: 'غير معروف', en: 'Unknown', chip: 'grey' },
    },
  },
  keyScope: {
    table: 'api_keys', column: 'scope',
    codes: {
      read_write: { ar: 'قراءة وكتابة', en: 'Read and write', chip: 'navy' },
      billing: { ar: 'فوترة فقط', en: 'Billing only', chip: 'amber' },
      read: { ar: 'قراءة فقط', en: 'Read only', chip: 'grey' },
      unknown: { ar: 'غير معروف', en: 'Unknown', chip: 'grey' },
    },
  },
  onboarding: {
    table: 'onboarding', column: 'status',
    codes: {
      ready: { ar: 'جاهز', en: 'Ready', chip: 'green' },
      in_progress: { ar: 'قيد التنفيذ', en: 'In progress', chip: 'amber' },
      editable: { ar: 'قابلة للتعديل', en: 'Editable', chip: 'amber' },
      white_label: { ar: 'هوية بيضاء', en: 'White label', chip: 'navy' },
    },
  },
};

export function isCode(kind, value) { return Object.prototype.hasOwnProperty.call(KINDS[kind].codes, value); }

export function label(kind, value, lang) {
  const c = KINDS[kind].codes[value];
  if (!c) return value;
  return lang === 'en' ? c.en : c.ar;
}

export function chipOf(kind, value) {
  const c = KINDS[kind].codes[value];
  return c ? c.chip : 'grey';
}

export function choices(kind, lang) {
  return Object.entries(KINDS[kind].codes).map(([code, c]) => ({ code, label: lang === 'en' ? c.en : c.ar }));
}

// Labels earlier builds wrote into the database. A label that was later reworded still maps
// to its code, so renaming a word never strands the rows that already carry the old one.
//
// This list is manual on purpose, and it is not dead weight - do not delete it as unused.
// When a label is reworded, the rows written by the previous build still hold the old text;
// without an entry here the migration cannot recognise it. There is no history table because
// a schema change to a live product is a bigger risk than this list is a burden.
//
// The safety net is the boot log, not the list: migrateShapes and migrateStatuses print
// "unrecognised value kept as 'unknown' (raw: ...)" with the table, the row and the original
// text. So the first boot after a rename that nobody mapped shows a line naming it, instead
// of old wording quietly surviving in the rows a customer is looking at. If you reword a
// label: add the old one here, then boot once and read the log.
const LEGACY_EXTRA = {
  flags: { 'قيد التجربة': 'rolling_out' },
  tenants: { 'تجريبي': 'trial' },
  notificationAudience: { 'التجريبيون': 'trial' },
};

function legacy(kind) {
  const m = new Map();
  for (const [code, c] of Object.entries(KINDS[kind].codes)) if (c.ar !== code) m.set(c.ar, code);
  for (const [text, code] of Object.entries(LEGACY_EXTRA[kind] || {})) m.set(text, code);
  return m;
}

// Runs on every boot. Idempotent: a second run finds no legacy value and changes nothing.
// A value that is neither a code nor a known legacy label is logged and left exactly as it is,
// because guessing would turn a suspended tenant into an active one.
export function migrateStatuses(log = console.log) {
  const report = [];
  for (const [kind, def] of Object.entries(KINDS)) {
    let moved = 0;
    for (const [text, code] of legacy(kind)) {
      const r = run(`UPDATE ${def.table} SET ${def.column} = ? WHERE ${def.column} = ?`, code, text);
      moved += r.changes || 0;
    }
    const codes = Object.keys(def.codes);
    const unknown = all(
      `SELECT DISTINCT ${def.column} AS v FROM ${def.table} WHERE ${def.column} NOT IN (${codes.map(() => '?').join(',')})`,
      ...codes,
    ).map((r) => r.v);
    if (unknown.length) {
      log(`status migration: ${def.table}.${def.column} keeps ${unknown.length} unrecognised value(s), untouched: ${unknown.map((v) => JSON.stringify(v)).join(', ')}`);
    }
    if (moved) log(`status migration: ${def.table}.${def.column} moved ${moved} row(s) to codes`);
    report.push({ kind, moved, unknown });
  }
  return report;
}


const flat = (sql) => String(sql || '').replace(/IF NOT EXISTS /g, '').replace(/\s+/g, ' ').replace(/;\s*$/, '').trim();

// A table written before these columns held codes is rebuilt from the definition this build
// declares — never from the old database's own text, which carries no constraints. Each
// table is one transaction: a failure rolls that table back whole and leaves the rest alone.
export function migrateShapes(log = console.log) {
  const tables = [...new Set(Object.values(KINDS).map((d) => d.table))];
  for (const table of tables) {
    const stored = all("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?", table)[0];
    if (!stored) continue;
    const declared = declaredDDL(table);
    if (!declared || flat(stored.sql) === flat(declared)) continue;
    const cols = Object.entries(KINDS)
      .filter(([, d]) => d.table === table)
      .map(([kind, d]) => ({ kind, column: d.column }));
    db.exec('BEGIN');
    try {
      db.exec('PRAGMA foreign_keys = OFF');
      db.exec('PRAGMA legacy_alter_table = ON');
      db.exec(`ALTER TABLE "${table}" RENAME TO "${table}__old"`);
      db.exec(declared);
      const names = all(`PRAGMA table_info("${table}__old")`).map((c) => c.name);
      const insert = db.prepare(`INSERT INTO "${table}" (${names.map((n) => `"${n}"`).join(', ')}) VALUES (${names.map(() => '?').join(', ')})`);
      let kept = 0;
      for (const row of all(`SELECT * FROM "${table}__old"`)) {
        const values = names.map((name) => {
          const hit = cols.find((c) => c.column === name);
          if (!hit) return row[name];
          const value = row[name];
          if (isCode(hit.kind, value)) return value;
          const moved = legacy(hit.kind).get(value);
          if (moved) return moved;
          kept += 1;
          run('INSERT INTO legacy_values (table_name, column_name, row_id, raw, found_at) VALUES (?, ?, ?, ?, ?)',
            table, name, Number(row.id || 0), String(value ?? ''), new Date().toISOString());
          log(`[migrate] ${table}.${name} row ${row.id}: unrecognised value kept as 'unknown' (raw: ${String(value ?? '')})`);
          return 'unknown';
        });
        insert.run(...values);
      }
      db.exec(`DROP TABLE "${table}__old"`);
      db.exec('PRAGMA legacy_alter_table = OFF');
      db.exec('PRAGMA foreign_keys = ON');
      db.exec('COMMIT');
      log(`[migrate] ${table}: rebuilt from this build's definition, codes and constraints in place${kept ? `, ${kept} unrecognised value(s) kept and logged` : ''}`);
    } catch (error) {
      db.exec('ROLLBACK');
      log(`[migrate] ${table}: rebuild rolled back, table left as it was — ${error && error.message}`);
      throw error;
    }
  }
}
