import { langState } from './i18n.js';

const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS_EN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

// The database stores moments as UTC written without a zone ("2026-12-29 09:00:00").
// Reading one with new Date(s) would treat it as host-local, which is a different instant
// on every host, so every read goes through parseInstant and every print through Intl with
// an explicit zone. Calendar dates (a due day, a deadline) are not moments and never shift.
export const SITE_TZ = 'Africa/Cairo';

export function parseInstant(value) {
  if (value instanceof Date) return value;
  const s = String(value ?? '').trim();
  if (!s) return new Date(NaN);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T00:00:00Z`);
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(s)) {
    return new Date(`${s.replace(' ', 'T')}Z`);
  }
  return new Date(s);
}

const partsIn = (value, opts) => new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: SITE_TZ }).formatToParts(parseInstant(value));

export function cairoDay(value) {
  const p = partsIn(value, { year: 'numeric', month: '2-digit', day: '2-digit' });
  const get = (t) => p.find((x) => x.type === t).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function money(value, currency) {
  currency = currency || (langState() === 'en' ? 'EGP' : 'ج');
  const n = Number(value || 0);
  return `${nf.format(n)} ${currency}`;
}

export function money2(value, currency) {
  currency = currency || (langState() === 'en' ? 'EGP' : 'ج');
  const n = Number(value || 0);
  return `${nf2.format(n)} ${currency}`;
}

export function num(value) {
  return nf.format(Number(value || 0));
}

export function pct(value) {
  return `${nf.format(Number(value || 0))}%`;
}

export function isoDate(date) {
  return cairoDay(date);
}

export function arDate(input) {
  const p = partsIn(input, { day: 'numeric', month: 'numeric', year: 'numeric' });
  const get = (t) => Number(p.find((x) => x.type === t).value);
  return `${get('day')} ${langState() === 'en' ? MONTHS_EN[get('month') - 1] : MONTHS[get('month') - 1]} ${get('year')}`;
}

export function arShortDate(input) {
  const p = partsIn(input, { day: 'numeric', month: 'numeric' });
  const get = (t) => Number(p.find((x) => x.type === t).value);
  return `${get('day')} ${langState() === 'en' ? MONTHS_EN[get('month') - 1] : MONTHS[get('month') - 1]}`;
}

export function arDay(input) {
  const name = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: SITE_TZ }).format(parseInstant(input));
  const i = DAYS_EN.findIndex((d) => d.startsWith(name));
  return i >= 0 ? DAYS[i] : '';
}

export function arDateTime(input) {
  const p = partsIn(input, { hour: '2-digit', minute: '2-digit', hour12: false });
  const get = (t) => p.find((x) => x.type === t).value;
  return `${arShortDate(input)} · ${get('hour')}:${get('minute')}`;
}

export function daysAgo(n) {
  return new Date(Date.now() - n * 86400000);
}

export { MONTHS, DAYS };

export function todayIso(offset = 0) {
  return cairoDay(new Date(Date.now() + offset * 86400000));
}

export function arDayMonth(iso) {
  // a value with a time is a moment: take the day it falls on in Cairo, not the UTC date
  const raw = String(iso).includes(':') ? cairoDay(iso) : String(iso);
  const [y, m, d] = raw.split('-').map(Number);
  return `${d} ${langState() === 'en' ? MONTHS_EN[m - 1] : MONTHS[m - 1]}`;
}

export function arWeekday(iso) {
  const raw = String(iso).includes(':') ? cairoDay(iso) : String(iso);
  const [y, m, d] = raw.split('-').map(Number);
  const i = new Date(y, m - 1, d).getDay();
  return langState() === 'en' ? DAYS_EN[i] : DAYS[i];
}

// 18:00 -> "6 م" in Arabic, "6 PM" in English
export function arClock(time) {
  const [h, mm] = String(time).split(':').map(Number);
  const en = langState() === 'en';
  const suffix = en ? (h < 12 ? 'AM' : 'PM') : (h < 12 ? 'ص' : 'م');
  const hour = h % 12 === 0 ? 12 : h % 12;
  return mm === 0 ? `${hour} ${suffix}` : `${hour}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function ageFromYear(year) {
  return new Date().getFullYear() - Number(year);
}

// Arabic agrees with the number in four ways, not two: one, the dual, the 3-to-10
// plural and the 11-and-up singular. The dual already means two, so it stands on
// its own without a number in front of it.
export function arCount(n, one, two, few, many) {
  const v = Math.abs(Number(n) || 0);
  if (v === 2) return two;
  return `${v} ${v >= 3 && v <= 10 ? few : v === 1 ? one : many}`;
}
