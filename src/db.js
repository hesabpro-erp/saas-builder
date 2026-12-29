import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');
const DB_DIR = path.join(ROOT, 'data');
export const DB_PATH = process.env.SB_DB || path.join(DB_DIR, 'saasbuilder.db');

fs.mkdirSync(DB_DIR, { recursive: true });
export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('admin','agent','client')),
  job_title TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', photo TEXT NOT NULL DEFAULT '',
  tenant_id INTEGER
);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);

CREATE TABLE IF NOT EXISTS tenants (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, domain TEXT NOT NULL, plan TEXT NOT NULL,
  status TEXT NOT NULL, mrr INTEGER NOT NULL, users INTEGER NOT NULL, created_at TEXT NOT NULL,
  owner TEXT NOT NULL, initials TEXT NOT NULL, color TEXT NOT NULL, region TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS plans (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL, interval TEXT NOT NULL,
  features TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY, ref TEXT NOT NULL UNIQUE, tenant_id INTEGER NOT NULL REFERENCES tenants(id),
  amount INTEGER NOT NULL, status TEXT NOT NULL, issued_at TEXT NOT NULL, due_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS usage_metrics (
  id INTEGER PRIMARY KEY, tenant_id INTEGER NOT NULL REFERENCES tenants(id), metric TEXT NOT NULL,
  qty INTEGER NOT NULL, period TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS flags (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, key TEXT NOT NULL, rollout INTEGER NOT NULL,
  status TEXT NOT NULL, tenants INTEGER NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS api_keys (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, prefix TEXT NOT NULL, scope TEXT NOT NULL CHECK (scope IN ('read_write','billing','read','unknown')),
  created_at TEXT NOT NULL, last_used TEXT NOT NULL, status TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY, title TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('email','in_app','unknown')),
  audience TEXT NOT NULL CHECK (audience IN ('all','active','trial','overdue','developers','unknown')),
  sent_at TEXT NOT NULL, status TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS legacy_values (
  id INTEGER PRIMARY KEY, table_name TEXT NOT NULL, column_name TEXT NOT NULL,
  row_id INTEGER NOT NULL, raw TEXT NOT NULL, found_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS logs (
  id INTEGER PRIMARY KEY, level TEXT NOT NULL, source TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS rbac (
  id INTEGER PRIMARY KEY, role TEXT NOT NULL, scope TEXT NOT NULL, members INTEGER NOT NULL, note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS onboarding (
  id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, step TEXT NOT NULL, progress INTEGER NOT NULL,
  owner TEXT NOT NULL, status TEXT NOT NULL, due_day TEXT NOT NULL
);
`;

export function one(sql, ...params) { return db.prepare(sql).get(...params); }
export function all(sql, ...params) { return db.prepare(sql).all(...params); }
export function run(sql, ...params) { return db.prepare(sql).run(...params); }

export function isSeeded() {
  try {
    const row = one("SELECT name FROM sqlite_master WHERE type='table' AND name='tenants'");
    if (!row) return false;
    return one('SELECT count(*) AS n FROM tenants').n > 0;
  } catch { return false; }
}
export function createSchema() { db.exec(SCHEMA); }

// The table definition this build declares, taken from the schema text above. A rebuild
// must never copy the old database's stored definition: that one has no constraints.
export function declaredDDL(table) {
  const re = new RegExp(`CREATE TABLE IF NOT EXISTS ${table} \\([\\s\\S]*?\\n\\);`);
  const hit = SCHEMA.match(re);
  return hit ? hit[0] : '';
}
export function getSetting(key, fallback = '') {
  const row = one('SELECT value FROM settings WHERE key = ?', key);
  return row ? row.value : fallback;
}
export function setSetting(key, value) {
  run('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', key, String(value));
}
