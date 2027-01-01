'use strict';
{
/* ---------- text ---------- */
const TXT = {
  app: ['نظم', 'Nazm'],
  today: ['امروز', 'Today'], month: ['ماه', 'Month'], week: ['هفته', 'Week'], year: ['سال', 'Year'],
  settings: ['تنظیمات', 'Settings'], install: ['نصب', 'Install'],
  tracker: ['پلنر عادت', 'Habit tracker'], calset: ['تقویم', 'Calendar'], yearL: ['سال', 'Year'], monthL: ['ماه', 'Month'],
  daily: ['پیشرفت روزانه', 'Daily progress'], weekly: ['پیشرفت هفتگی', 'Weekly progress'],
  goal: ['هدف', 'Goal'], done: ['انجام‌شده', 'Completed'], left: ['مانده', 'Left'], overall: ['آمار کلی', 'Overall stats'],
  my: ['عادت‌های من', 'My habits'], wk: ['هفته‌ی', 'Week'], well: ['حال و خواب', 'Overall wellness'],
  mood: ['حال', 'Mood'], sleep: ['ساعت خواب', 'Hours of sleep'],
  analysis: ['تحلیل', 'Analysis'], prog: ['پیشرفت', 'Progress'], habit: ['عادت', 'Habit'],
  top: ['۱۰ عادت برتر', 'Top 10 habits'], add: ['افزودن عادت', 'Add habit'],
  wgoal: ['هدف هفته', 'Weekly goal'], reward: ['جایزه', 'Reward'], quote: ['جمله‌ی هفته', 'Weekly quote'],
  wgoalP: ['مهم‌ترین کار این هفته', 'The one thing for this week'], rewardP: ['اگر انجامش دادم…', 'If I get it done…'],
  quoteP: ['امروز سخت بگیر تا فردا آسان بگذرد', 'Hard choices today, easy days tomorrow'],
  score: ['امتیاز هفته', 'Weekly score'], track: ['عادت‌های هفته', 'Track your habits'],
  tasks: ['کارهای روز', 'Daily tasks'], addTask: ['کار جدید…', 'New task…'],
  carry: ['آوردن کارهای مانده‌ی دیروز', "Bring over yesterday's unfinished tasks"],
  habitsDone: ['عادت انجام شد', 'habits done'], of: ['از', 'of'],
  noHab: ['هنوز عادتی نداری. اولین عادتت را اضافه کن.', 'No habits yet. Add your first one.'],
  noTop: ['با تیک زدن عادت‌ها، بهترین‌هایت اینجا می‌آیند.', 'Tick some habits and your best ones show up here.'],
  noTask: ['کاری برای این روز ننوشته‌ای.', 'Nothing planned for this day.'],
  future: ['این روز هنوز نرسیده', "That day hasn't come yet"],
  save: ['ذخیره', 'Save'], cancel: ['انصراف', 'Cancel'], close: ['بستن', 'Close'], undo: ['برگرداندن', 'Undo'], clear: ['پاک کردن', 'Clear'],
  edit: ['ویرایش عادت', 'Edit habit'], name: ['نام عادت', 'Habit name'], nameP: ['مثلاً: ورزش 💪', 'e.g. Gym 💪'],
  perWeek: ['چند روز در هفته؟', 'How many days a week?'], up: ['بالاتر', 'Move up'], down: ['پایین‌تر', 'Move down'],
  stop: ['توقف از امروز (سابقه می‌ماند)', 'Stop from today (keeps history)'], del: ['حذف با کل سابقه', 'Delete with all history'],
  stopped: ['عادت متوقف شد', 'Habit stopped'], deleted: ['حذف شد', 'Deleted'], ideas: ['پیشنهادها', 'Ideas'],
  streakD: ['روز پیاپی', 'day streak'], streakW: ['هفته‌ی پیاپی', 'week streak'],
  lang: ['زبان', 'Language'], cal: ['تقویم', 'Calendar'], fa: ['شمسی', 'Persian'], g: ['میلادی', 'Gregorian'], ws: ['شروع هفته', 'Week starts on'],
  upd: ['آپدیت برنامه', 'Update the app'], ver: ['نسخه‌ی', 'Version'], updT: ['آخرین نسخه را دوباره دانلود می‌کند. اطلاعاتت پاک نمی‌شود.', 'Downloads the latest version again. Your data stays.'], updNo: ['وصل نشد. اینترنت را چک کن و دوباره بزن.', "Couldn't connect. Check your internet and try again."],
  backup: ['پشتیبان', 'Backup'],
  backupT: ['اطلاعاتت فقط روی همین دستگاه ذخیره می‌شود. برای انتقال به گوشی دیگر یا اطمینان بیشتر، فایل پشتیبان بگیر.', 'Your data is stored only on this device. Save a backup file to move it to another phone or keep it safe.'],
  exp: ['گرفتن فایل پشتیبان', 'Save backup file'], imp: ['بازگردانی از فایل', 'Restore from file'],
  impOk: ['اطلاعات برگردانده شد', 'Backup restored'], impBad: ['این فایل، پشتیبان این برنامه نیست', "That file isn't a backup from this app"],
  wipe: ['پاک کردن همه‌چیز', 'Erase everything'], wiped: ['همه‌چیز پاک شد', 'Everything erased'],
  saveBad: ['ذخیره نشد: حافظه‌ی مرورگر پر یا بسته است', "Couldn't save: browser storage is full or blocked"],
  hello: ['عادت‌هایت را انتخاب کن', 'Pick your habits'],
  helloT: ['با چند تا شروع کن؛ هر وقت خواستی کم و زیادشان می‌کنی.', 'Start with a few. You can change them any time.'],
  start: ['شروع', 'Start'],
  instT: ['نصب روی گوشی', 'Install on your phone'],
  instI: ['در آیفون، سایت را با Safari باز کن، دکمه‌ی Share را بزن و Add to Home Screen را انتخاب کن.', 'On iPhone, open this site in Safari, tap Share, then Add to Home Screen.'],
  instA: ['در اندروید، سایت را با Chrome باز کن، منوی سه‌نقطه را بزن و Install app یا Add to Home screen را انتخاب کن.', 'On Android, open this site in Chrome, tap the three-dot menu, then Install app or Add to Home screen.'],
  checks: ['تیک در سال', 'ticks this year'], perfect: ['روز کامل', 'perfect days'], best: ['بهترین رکورد پیاپی', 'best day streak'], avgSleep: ['میانگین خواب', 'average sleep'],
  yearProg: ['پیشرفت ماه‌به‌ماه', 'Month by month'], yearMap: ['تمام روزهای سال', 'Every day of the year'], yearHab: ['عادت‌ها در کل سال', 'Habits across the year'],
  theme: ['تم', 'Theme'], note: ['یادداشت روز', 'Daily note'], noteP: ['امروز چطور گذشت؟', 'How did today go?'],
  share: ['فرستادن برای دوستان', 'Share with friends'], copied: ['لینک کپی شد', 'Link copied'], allDone: ['همه‌ی عادت‌های امروز انجام شد 🎉', 'Every habit done today 🎉'],
  gym: ['تمرین', 'Workout'], gymName: ['نام تمرین', 'Workout name'], gymNameP: ['مثلاً: سینه و پشت بازو', 'e.g. Chest and triceps'], gymDay: ['روز هفته', 'Weekday'],
  gymOpen: ['امروز باز است', 'Unlocked today'], gymWeek: ['تمرین این هفته', 'workouts this week'],
  rest: ['حرکتی ننوشته‌ای. اگر خالی بماند، روز استراحت است.', 'No exercises yet. Leave it empty for a rest day.'], restS: ['استراحت', 'Rest'],
  move: ['حرکت‌ها', 'Exercises'], addMove: ['افزودن حرکت', 'Add exercise'], editMove: ['ویرایش حرکت', 'Edit exercise'], moveN: ['نام حرکت', 'Exercise name'], moveP: ['مثلاً: پرس سینه', 'e.g. Bench press'],
  sets: ['ست', 'sets'], setN: ['تعداد ست', 'Sets'], amount: ['مقدار هر ست', 'Per set'], kg: ['کیلو', 'kg'], weight: ['وزنه (کیلو)', 'Weight (kg)'], opt: ['اختیاری', 'optional'], unit: ['واحد', 'Unit'],
  saveMore: ['ذخیره و حرکت بعدی', 'Save and add another'], delMove: ['حذف حرکت', 'Delete exercise'], gymToday: ['تمرین امروز', "Today's workout"], gymGo: ['رفتن به تمرین', 'Open workout'], gymDone: ['تمرین امروز کامل شد 💪', 'Workout complete 💪'],
  prev: ['قبلی', 'Previous'], next: ['بعدی', 'Next'], notSet: ['ثبت نشده', 'Not set'], hrs: ['ساعت', 'h'], thisP: ['برو به امروز', 'Go to today'],
};
const THEMES = [ // id, name, page colour, main colour
  ['mono', ['سیاه‌وسفید', 'Black & white'], '#f4f4f5', '#0a0a0b'], ['night', ['شب', 'Night'], '#0a0a0b', '#f4f4f5'],
  ['forest', ['سبز', 'Forest'], '#f1f5f3', '#01393b'], ['ocean', ['آبی', 'Ocean'], '#f1f5fc', '#1551c4'], ['rose', ['گلی', 'Rose'], '#fcf2f5', '#b3174f'],
];
const IDEAS = [
  ['بیداری ساعت ۵:۰۰ ⏰', 'Wake up at 05:00 ⏰', 7], ['ورزش 💪', 'Gym 💪', 4], ['مطالعه / یادگیری 📖', 'Reading / learning 📖', 7],
  ['برنامه‌ریزی روز 🗓️', 'Day planning 🗓️', 7], ['کار روی پروژه 🎯', 'Project work 🎯', 5], ['۳ لیتر آب 💧', 'Drink 3L of water 💧', 7],
  ['دوری از شبکه‌های اجتماعی 🌿', 'Social media detox 🌿', 7], ['نوشتن اهداف 📓', 'Goal journaling 📓', 7], ['دوش آب سرد 🚿', 'Cold shower 🚿', 7],
  ['مدیتیشن 🧘', 'Meditation 🧘', 7], ['حرکات کششی 🤸', 'Stretching 🤸', 7], ['بدون سیگار 🚭', 'No smoking 🚭', 7], ['ثبت خرج‌ها 💵', 'Budget tracking 💵', 7],
];
const UNITS = [['rep', ['تکرار', 'reps']], ['sec', ['ثانیه', 'sec']], ['min', ['دقیقه', 'min']], ['km', ['کیلومتر', 'km']], ['m', ['متر', 'm']], ['cal', ['کالری', 'cal']]];
const MOVES = [ // name, sets, amount, unit
  ['پرس سینه', 'Bench press', 4, 10, 'rep'], ['اسکات', 'Squat', 4, 10, 'rep'], ['ددلیفت', 'Deadlift', 3, 8, 'rep'], ['بارفیکس', 'Pull-up', 3, 8, 'rep'],
  ['شنا', 'Push-up', 3, 15, 'rep'], ['سرشانه', 'Shoulder press', 3, 12, 'rep'], ['جلو بازو', 'Biceps curl', 3, 12, 'rep'], ['پلانک', 'Plank', 3, 60, 'sec'], ['دویدن', 'Running', 1, 5, 'km'], ['طناب', 'Jump rope', 3, 2, 'min'],
];

/* ---------- state ---------- */
const KEY = 'nazm.v1';
/* Workout plan: Day 1 to Day 7, each on its own weekday (wd as in Date.getDay). gymlog: date -> exercise id -> finished sets as bits. */
const freshGym = ws => Array.from({ length: 7 }, (_, i) => ({ n: '', wd: (ws + i) % 7, ex: [] }));
/* Day 1 is the first day of the week. Each workout stays on its weekday; only the Day numbers follow the week start. */
const sortGym = s => s.gym.sort((a, b) => (a.wd - s.ws + 7) % 7 - (b.wd - s.ws + 7) % 7);
const fresh = () => ({ v: 1, lang: 'fa', cal: 'fa', ws: 6, habits: [], done: {}, well: {}, tasks: {}, weeks: {}, notes: {}, gym: freshGym(6), gymlog: {}, theme: 'mono', seen: false });
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const ISO = /^\d{4}-\d\d-\d\d$/, ID = /^[a-z0-9]{1,24}$/;
/* Rebuild from known fields only, so a damaged or foreign file can't break the app. */
function clean(o) {
  if (!isObj(o) || o.v !== 1 || !Array.isArray(o.habits)) return null;
  const s = fresh(), str = (x, n) => String(x ?? '').slice(0, n), num = (x, a, b) => typeof x === 'number' && x >= a && x <= b ? x : null;
  s.lang = o.lang === 'en' ? 'en' : 'fa'; s.cal = o.cal === 'g' ? 'g' : 'fa';
  s.theme = THEMES.some(x => x[0] === o.theme) ? o.theme : 'mono';
  s.ws = [0, 1, 6].includes(o.ws) ? o.ws : 6; s.seen = true;
  for (const h of o.habits) if (isObj(h) && ID.test(h.id) && ISO.test(h.s))
    s.habits.push({ id: h.id, n: str(h.n, 60), pw: Math.round(num(h.pw, 1, 7) ?? 7), s: h.s, e: ISO.test(h.e) ? h.e : null });
  for (const h of s.habits) { const d = isObj(o.done) && o.done[h.id]; s.done[h.id] = {}; if (isObj(d)) for (const k in d) if (ISO.test(k) && d[k]) s.done[h.id][k] = 1; }
  if (isObj(o.well)) for (const k in o.well) if (ISO.test(k) && isObj(o.well[k])) s.well[k] = { m: num(o.well[k].m, 1, 10), s: num(o.well[k].s, 0, 14) };
  if (isObj(o.tasks)) for (const k in o.tasks) if (ISO.test(k) && Array.isArray(o.tasks[k]))
    s.tasks[k] = o.tasks[k].filter(t => isObj(t) && ID.test(t.id)).map(t => ({ id: t.id, t: str(t.t, 300), d: t.d ? 1 : 0 }));
  if (isObj(o.notes)) for (const k in o.notes) if (ISO.test(k)) s.notes[k] = str(o.notes[k], 2000);
  if (Array.isArray(o.gym) && o.gym.length === 7 && o.gym.every(isObj) && [0, 1, 2, 3, 4, 5, 6].every(w => o.gym.some(g => g.wd === w)))
    s.gym = o.gym.map(g => ({ n: str(g.n, 60), wd: g.wd, ex: (Array.isArray(g.ex) ? g.ex : []).filter(x => isObj(x) && ID.test(x.id)).map(x => ({
      id: x.id, n: str(x.n, 60), k: Math.round(num(x.k, 1, 12) ?? 1), a: num(x.a, 0, 99999), u: UNITS.some(u => u[0] === x.u) ? x.u : 'rep', w: num(x.w, 0, 9999) })) }));
  sortGym(s); // also repairs plans saved in another order, so nobody has to erase them
  if (isObj(o.gymlog)) for (const k in o.gymlog) if (ISO.test(k) && isObj(o.gymlog[k])) { s.gymlog[k] = {}; for (const i in o.gymlog[k]) if (ID.test(i) && num(o.gymlog[k][i], 1, 4095)) s.gymlog[k][i] = o.gymlog[k][i] | 0; }
  if (isObj(o.weeks)) for (const k in o.weeks) if (ISO.test(k) && isObj(o.weeks[k])) s.weeks[k] = { g: str(o.weeks[k].g, 200), r: str(o.weeks[k].r, 200), q: str(o.weeks[k].q, 200) };
  return s;
}
let S = null;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { /* first visit or blocked storage */ }
S ||= fresh();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast(t('saveBad')); }
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fa = () => S.lang === 'fa';
const t = k => TXT[k][fa() ? 0 : 1];
const n = x => fa() ? String(x).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]).replace('.', '٫') : String(x);
const pct = r => n(Math.round(r * 100)) + (fa() ? '٪' : '%');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const name = s => `<bdi>${esc(s)}</bdi>`; // keeps Persian and English names readable in either layout
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = {
  today: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  gym: svg('<path d="M3.5 10v4M7 6.5v11M17 6.5v11M20.5 10v4M7 12h10"/>'),
  lock: svg('<rect x="5.5" y="11" width="13" height="9" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>'),
  open: svg('<rect x="5.5" y="11" width="13" height="9" rx="2.5"/><path d="M8.5 11V7.5a3.5 3.5 0 0 1 6.7-1.4"/>'),
  month: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9.3 10v10M14.6 10v10M4 15h16M8 3v3M16 3v3"/>'),
  week: svg('<path d="M5 20V11M10 20V5M15 20v-7M20 20V8"/>'),
  year: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'),
  settings: svg('<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>'),
  install: svg('<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>'),
  x: svg('<path d="m7 7 10 10M17 7 7 17"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'),
  fwd: svg('<path d="m10 6 6 6-6 6"/>'), back: svg('<path d="m14 6-6 6 6 6"/>'),
};
const LOGO = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true">' + [0, 1, 2].flatMap(c => [0, 1, 2].map(r =>
  `<rect x="${2 + c * 10}" y="${2 + r * 10}" width="8" height="8" rx="2.6" class="${c === 2 && r === 0 ? 'a' : r >= 2 - c ? '' : 'z'}"/>`)).join('') + '</svg>';

/* ---------- calendar (dates are local noon; keys are Gregorian YYYY-MM-DD) ---------- */
const mk = (y, m, d) => new Date(y, m, d, 12);
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const from = s => { const [y, m, d] = s.split('-').map(Number); return mk(y, m - 1, d); };
const plus = (s, k) => { const d = from(s); d.setDate(d.getDate() + k); return iso(d); };
const now = () => iso(new Date());
const PF = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' });
const memo = new Map();
function parts(s) {
  const k = S.cal + s; let p = memo.get(k);
  if (!p) {
    if (S.cal === 'g') { const [y, m, d] = s.split('-').map(Number); p = { y, m, d }; }
    else { p = {}; for (const x of PF.formatToParts(from(s))) if ('year month day'.includes(x.type)) p[x.type[0]] = parseInt(x.value, 10); }
    memo.set(k, p);
  }
  return p;
}
const mStart = s => plus(s, 1 - parts(s).d);
const mNext = s => mStart(plus(mStart(s), 32));
const mPrev = s => mStart(plus(mStart(s), -1));
const days = (a, len) => Array.from({ length: len }, (_, i) => plus(a, i));
const mDays = s => { const a = mStart(s); return days(a, Math.round((from(mNext(a)) - from(a)) / 864e5)); };
function yMonths(s) { let a = mStart(s); while (parts(a).m > 1) a = mPrev(a); const r = []; for (let i = 0; i < 12; i++) { r.push(a); a = mNext(a); } return r; }
const wStart = s => plus(s, -((from(s).getDay() - S.ws + 7) % 7));
/* Same key for a week whichever weekday it starts on. */
const wKey = s => { const mid = plus(s, 3); return plus(mid, -((from(mid).getDay() + 6) % 7)); };
const loc = () => (fa() ? 'fa-IR' : 'en-US') + '-u-ca-' + (S.cal === 'fa' ? 'persian' : 'gregory');
const fmts = {};
const fmt = (s, o) => { const k = loc() + JSON.stringify(o); return (fmts[k] ||= new Intl.DateTimeFormat(loc(), o)).format(from(s)); };
const mName = s => fmt(s, { month: 'long' });
const wdLong = s => fmt(s, { weekday: 'long' });
const wd = s => fa() ? ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'][from(s).getDay()] : wdLong(s).slice(0, 2);
const dShort = s => { const p = parts(s); return fa() ? n(p.d) + ' ' + mName(s) : p.d + ' ' + mName(s).slice(0, 3); };

/* ---------- numbers ---------- */
const on = (h, d) => h.s <= d && (!h.e || d < h.e);
const isDone = (h, d) => S.done[h.id]?.[d] === 1;
const inRange = ds => S.habits.filter(h => ds.some(d => on(h, d)));
const dayStat = d => { const hs = S.habits.filter(h => on(h, d)); return { g: hs.length, c: hs.filter(h => isDone(h, d)).length }; };
function habStat(h, ds) {
  const act = ds.filter(d => on(h, d)), g = Math.max(act.length && 1, Math.round(act.length * h.pw / 7));
  const c = act.filter(d => isDone(h, d)).length;
  return { g, c, left: Math.max(0, g - c), r: g ? Math.min(1, c / g) : 0 };
}
function total(ds) {
  const o = { g: 0, c: 0, left: 0, k: 0 };
  for (const h of S.habits) { const s = habStat(h, ds); o.g += s.g; o.c += s.c; o.left += s.left; o.k += Math.min(s.c, s.g); }
  o.r = o.g ? o.k / o.g : 0; return o;
}
const taskStat = d => { const a = S.tasks[d] || []; const c = a.filter(x => x.d).length; return { g: a.length, c, left: a.length - c, r: a.length ? c / a.length : 0 }; };
function streak(h) {
  const T = now(); let k = 0;
  if (h.pw === 7) { let d = isDone(h, T) ? T : plus(T, -1); while (isDone(h, d)) { k++; d = plus(d, -1); } return k && n(k) + ' ' + t('streakD'); }
  const cnt = w => days(w, 7).filter(d => isDone(h, d)).length;
  let w = wStart(T); if (cnt(w) < h.pw) w = plus(w, -7);
  while (cnt(w) >= h.pw) { k++; w = plus(w, -7); }
  return k && n(k) + ' ' + t('streakW');
}
function bestRun(ds) {
  let b = 0; for (const h of S.habits) { let k = 0; for (const d of ds) { k = isDone(h, d) ? k + 1 : 0; if (k > b) b = k; } } return b;
}

/* ---------- workout ---------- */
const gymDate = g => days(wStart(now()), 7).find(d => from(d).getDay() === g.wd); // this week's date for that Day
const gymIs = g => gymDate(g) === now();
const gymIdx = () => S.gym.findIndex(gymIs);
const setOn = (x, d, i) => !!((S.gymlog[d]?.[x.id] || 0) >> i & 1);
function gymStat(g) {
  const d = gymDate(g); let a = 0, c = 0;
  for (const x of g.ex) { a += x.k; for (let i = 0; i < x.k; i++) if (setOn(x, d, i)) c++; }
  return { g: a, c, left: a - c, r: a ? c / a : 0 };
}
const gymWd = g => wdLong(gymDate(g));
const gymLock = g => fa() ? `قفل است؛ ${gymWd(g)} باز می‌شود` : `Locked until ${gymWd(g)}`;
const unitOf = u => UNITS.find(x => x[0] === u)[1][fa() ? 0 : 1];
const moveInfo = x => [`${n(x.k)} ${fa() || x.k > 1 ? t('sets') : 'set'}${x.a == null ? '' : ` × ${n(x.a)} ${unitOf(x.u)}`}`, x.w ? `${n(x.w)} ${t('kg')}` : ''].filter(Boolean).join(fa() ? '، ' : ', ');
/* Persian and Arabic keyboards type their own digits. */
const digits = v => { const x = parseFloat(String(v).replace(/[۰-۹٠-٩]/g, c => c.charCodeAt(0) & 15).replace(/[٫,،]/, '.')); return Number.isFinite(x) ? Math.round(x * 100) / 100 : null; };

/* ---------- live values: markup names a key, paint() fills it ---------- */
const V = { view: 'today', gd: gymIdx(), day: now(), month: mStart(now()), week: wStart(now()), year: now() };
let cache = {};
function val(k) {
  if (k in cache) return cache[k];
  const [a, b, c] = k.split(':'); let r;
  if (a === 'day') { const s = dayStat(b); r = { ...s, r: s.g ? s.c / s.g : 0 }; }
  else if (a === 'mon') r = total(mDays(b));
  else if (a === 'wk') r = total(days(b, +c));
  else if (a === 'hm') r = habStat(S.habits.find(h => h.id === b), mDays(c));
  else if (a === 'hw') r = habStat(S.habits.find(h => h.id === b), days(c, 7));
  else if (a === 'task') r = taskStat(b);
  else if (a === 'gym') r = gymStat(S.gym[b]);
  else if (a === 'gymw') { const p = S.gym.filter(g => g.ex.length); r = { g: p.length, c: p.filter(g => gymStat(g).left === 0).length }; }
  else if (a === 'tw') { r = { g: 0, c: 0, left: 0 }; for (const d of days(b, 7)) { const s = taskStat(d); r.g += s.g; r.c += s.c; r.left += s.left; } r.r = r.g ? r.c / r.g : 0; }
  else if (a === 'tb') { const m = Math.max(4, ...days(c, 7).map(d => taskStat(d).c)); r = { c: taskStat(b).c, r: taskStat(b).c / m }; }
  return cache[k] = r;
}
function paint() {
  cache = {};
  for (const e of $$('[data-h]')) e.style.height = val(e.dataset.h).r * 100 + '%';
  for (const e of $$('[data-w]')) e.style.width = val(e.dataset.w).r * 100 + '%';
  for (const e of $$('[data-o]')) e.style.setProperty('--o', val(e.dataset.o).r);
  for (const e of $$('[data-r]')) e.setAttribute('stroke-dasharray', val(e.dataset.r).r * 100 + ' 100');
  for (const e of $$('[data-t]')) { const i = e.dataset.t.indexOf(' '), v = val(e.dataset.t.slice(i + 1)), f = e.dataset.t.slice(0, i); e.textContent = f === 'p' ? pct(v.r) : n(v[f]); }
  const top = $('#top10'); if (top) top.innerHTML = topHtml();
  for (const e of $$('[data-streak]')) e.textContent = streak(S.habits.find(h => h.id === e.dataset.streak)) || '';
}
const donut = k => `<div class="donut"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9155"/><circle class="v" cx="18" cy="18" r="15.9155" pathLength="100" data-r="${k}"/></svg><b data-t="p ${k}"></b></div>`;
const box = (h, d) => {
  if (!on(h, d)) return '<i class="off"></i>';
  const v = isDone(h, d);
  return `<button class="ck" data-a="tick" data-id="${h.id}" data-d="${d}" aria-pressed="${v}" aria-label="${esc(h.n)}، ${esc(dShort(d))}"${d > now() ? ' data-f' : ''}></button>`;
};
const stepper = (label, sub) => `<div class="step"><button class="ib" data-a="prev" aria-label="${t('prev')}">${fa() ? IC.fwd : IC.back}</button><div><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</div><button class="ib" data-a="next" aria-label="${t('next')}">${fa() ? IC.back : IC.fwd}</button></div>`;
const addBtn = () => `<button class="btn" data-a="habit">${IC.plus}${t('add')}</button>`;

/* ---------- views ---------- */
function gymView() {
  const i = V.gd, g = S.gym[i], d = gymDate(g), ok = gymIs(g);
  return `<section class="hero"><div class="wrap">
    <div class="ht"><h1>${t('gym')}</h1><p class="big"><b data-t="c gymw"></b> ${t('of')} <span data-t="g gymw"></span> ${t('gymWeek')}</p></div>${donut('gym:' + i)}
    <div class="strip gs">${S.gym.map((x, k) => `<button data-a="gymday" data-i="${k}" class="${k === i ? 'cur' : ''}${gymIs(x) ? ' now' : ''}"${k === i ? ' aria-current="true"' : ''} aria-label="Day ${k + 1}، ${esc(gymWd(x))}"><small>Day</small><b>${k + 1}</b>${x.ex.length ? (gymIs(x) ? IC.open : IC.lock) : '<s></s>'}<i><u data-w="gym:${k}"></u></i><span>${wd(gymDate(x))}</span></button>`).join('')}</div>
  </div></section>
  <div class="wrap gy"><section class="gh"><div class="dh"><h2 dir="ltr">Day ${i + 1}</h2>${g.ex.length ? `<span class="pill${ok ? ' ok' : ''}">${ok ? IC.open + t('gymOpen') : IC.lock + gymLock(g)}</span>` : `<span class="pill">${t('restS')}</span>`}</div>
    <div class="gf"><div><label for="gn">${t('gymName')}</label><input id="gn" dir="auto" maxlength="60" autocomplete="off" enterkeyhint="done" value="${esc(g.n)}" placeholder="${t('gymNameP')}"></div>
    <div><label for="gw">${t('gymDay')}</label><select id="gw">${days(wStart(now()), 7).map(x => { const w = from(x).getDay(); return `<option value="${w}"${w === g.wd ? ' selected' : ''}>${wdLong(x)}</option>`; }).join('')}</select></div></div></section>
  <section><h2 class="bar">${t('move')}</h2><ul class="ml${ok ? '' : ' lk'}">${g.ex.map(x => `<li><button class="nm" data-a="move" data-id="${x.id}">${name(x.n)}<small>${moveInfo(x)}</small></button><div class="sts">${Array.from({ length: x.k }, (_, k) => `<button class="st" data-a="gymset" data-id="${x.id}" data-k="${k}" aria-pressed="${setOn(x, d, k)}"${ok ? '' : ' aria-disabled="true"'} aria-label="${esc(x.n)}، ${t('sets')} ${n(k + 1)}">${n(k + 1)}</button>`).join('')}</div></li>`).join('') || `<li class="empty">${t('rest')}</li>`}</ul>
    <button class="btn" data-a="move">${IC.plus}${t('addMove')}</button></section></div>`;
}
const gymCard = () => { const i = gymIdx(), g = S.gym[i]; return g.ex.length ? `<section><h2 class="bar">${t('gymToday')}</h2><div class="gc"><b><span dir="ltr">Day ${i + 1}</span>${g.n ? ' · ' + name(g.n) : ''}</b><small><span data-t="c gym:${i}"></span> ${t('of')} <span data-t="g gym:${i}"></span> ${t('sets')}</small><div class="pr"><i><u data-w="gym:${i}"></u></i></div></div><button class="btn" data-a="gymgo">${IC.gym}${t('gymGo')}</button></section>` : ''; };
function todayView() {
  const d = V.day, T = now(), hs = S.habits.filter(h => on(h, d)), w = S.well[d] || {};
  const y = (S.tasks[plus(d, -1)] || []).filter(x => !x.d);
  const slider = (k, lab, a, b, st) => `<div class="sl"><label for="w-${k}">${lab}</label><output id="o-${k}">${w[k] == null ? t('notSet') : n(w[k])}</output><input type="range" id="w-${k}" data-well="${k}" data-d="${d}" min="${a}" max="${b}" step="${st}" value="${w[k] ?? (k === 'm' ? 5 : 7)}"></div>`;
  return `<section class="hero"><div class="wrap">
    <div class="ht"><h1>${d === T ? t('today') : wdLong(d)}</h1><p>${d === T ? wdLong(d) + (fa() ? '، ' : ', ') : ''}${dShort(d)} ${n(parts(d).y)}</p>
    <p class="big"><b data-t="c day:${d}"></b> ${t('of')} <span data-t="g day:${d}"></span> ${t('habitsDone')}</p></div>
    ${donut('day:' + d)}
    <div class="strip">${days(plus(wStart(d), 0), 7).map(x => `<button data-a="day" data-d="${x}" class="${x === d ? 'cur' : ''}${x === T ? ' now' : ''}" aria-label="${esc(wdLong(x) + ' ' + dShort(x))}"><span>${wd(x)}</span><i><u data-h="day:${x}"></u></i><b>${n(parts(x).d)}</b></button>`).join('')}</div>
    <div class="hs"><button class="ib" data-a="prev" aria-label="${t('prev')}">${fa() ? IC.fwd : IC.back}</button>${d === T ? '' : `<button class="lnk" data-a="now">${t('thisP')}</button>`}<button class="ib" data-a="next" aria-label="${t('next')}">${fa() ? IC.back : IC.fwd}</button></div>
  </div></section>
  <div class="wrap two">
    <section><h2 class="bar">${t('my')}</h2>
      <ul class="hl">${hs.map(h => `<li>${box(h, d)}<button class="nm" data-a="tick" data-id="${h.id}" data-d="${d}" tabindex="-1" aria-hidden="true">${name(h.n)}</button><small data-streak="${h.id}"></small></li>`).join('') || `<li class="empty">${t('noHab')}</li>`}</ul>${addBtn()}</section>
    <div class="col">${d === T ? gymCard() : ''}<section><h2 class="bar">${t('tasks')}</h2>${taskList(d)}
      ${y.length ? `<button class="btn" data-a="carry" data-d="${d}">${t('carry')} (${n(y.length)})</button>` : ''}
      </section><section><h2 class="bar">${t('well')}</h2><div class="sls">${slider('m', t('mood'), 1, 10, 1)}${slider('s', t('sleep'), 0, 14, 0.5)}
      <button class="lnk" data-a="wellclear" data-d="${d}"${w.m == null && w.s == null ? ' hidden' : ''}>${t('clear')}</button></div></section>
      <section><label class="bar" for="note">${t('note')}</label><textarea id="note" dir="auto" rows="3" maxlength="2000" data-note="${d}" placeholder="${t('noteP')}">${esc(S.notes[d] || '')}</textarea></section></div>
  </div>`;
}
const taskList = (d, small) => `<ul class="tl">${(S.tasks[d] || []).map(x => `<li class="${x.d ? 'd' : ''}"><button class="ck" data-a="task" data-d="${d}" data-id="${x.id}" aria-pressed="${!!x.d}" aria-label="${esc(x.t)}"></button><textarea rows="1" dir="auto" maxlength="300" data-task="${x.id}" data-d="${d}" aria-label="${t('tasks')}">${esc(x.t)}</textarea><button class="rm" data-a="taskdel" data-d="${d}" data-id="${x.id}" aria-label="${t('deleted')}: ${esc(x.t)}">${IC.x}</button></li>`).join('') || (small ? '' : `<li class="empty">${t('noTask')}</li>`)}</ul>
  <form class="nt" data-d="${d}"><input id="nt-${d}" maxlength="300" placeholder="${t('addTask')}" aria-label="${t('addTask')}" autocomplete="off" enterkeyhint="done"><button aria-label="${t('addTask')}">${IC.plus}</button></form>`;

function wellPath(ds, k) {
  const N = ds.length; let p = '', c = 0;
  ds.forEach((d, i) => {
    const v = S.well[d]?.[k]; if (v == null) return;
    let x = (i + .5) / N * 100; if (fa()) x = 100 - x;
    p += (c++ ? 'L' : 'M') + x.toFixed(2) + ' ' + (96 - Math.min(v, 12) / 12 * 92).toFixed(1);
  });
  return p + (c === 1 ? 'h.01' : '');
}
function topHtml() {
  const ds = mDays(V.month), r = inRange(ds).map(h => ({ h, s: habStat(h, ds) })).filter(x => x.s.c).sort((a, b) => b.s.r - a.s.r || b.s.c - a.s.c).slice(0, 10);
  return r.map(x => `<li><span>${name(x.h.n)}</span><b>${pct(x.s.r)}</b></li>`).join('') || `<li class="empty">${t('noTop')}</li>`;
}
function monthView() {
  const a = V.month, ds = mDays(a), hs = inRange(ds), T = now(), wks = []; for (const d of ds) { if (!wks.length || d === wStart(d)) wks.push([]); wks[wks.length - 1].push(d); }
  const cl = (d, i) => (!i || d === wStart(d) ? 'ws ' : '') + (d === T ? 'now' : '');
  const yrs = Array.from({ length: 9 }, (_, i) => parts(T).y - 4 + i), cy = parts(a).y; if (!yrs.includes(cy)) yrs.push(cy);
  return `<div class="wrap wide">
  <div class="mt">
    <section class="ttl"><h1>${t('tracker')}</h1>${stepper(mName(a), n(cy))}
      <div class="sel"><label for="sy">${t('yearL')}</label><select id="sy">${yrs.map(y => `<option value="${y}"${y === cy ? ' selected' : ''}>${n(y)}</option>`).join('')}</select>
      <label for="sm">${t('monthL')}</label><select id="sm">${yMonths(a).map(m => `<option value="${m}"${m === a ? ' selected' : ''}>${mName(m)}</option>`).join('')}</select></div></section>
    <section><h2 class="bar">${t('weekly')}</h2><div class="bars">${wks.map((w, i) => `<div><em data-t="p wk:${w[0]}:${w.length}"></em><i><u data-h="wk:${w[0]}:${w.length}"></u></i><span>${t('wk')} ${n(i + 1)}</span></div>`).join('')}</div></section>
    <section class="gcl">${[['goal', 'g'], ['done', 'c'], ['left', 'left']].map(([l, f]) => `<div><h2 class="bar">${t(l)}</h2><b data-t="${f} mon:${a}"></b></div>`).join('')}</section>
    <section><h2 class="bar">${t('overall')}</h2>${donut('mon:' + a)}</section>
  </div>
  <div class="scroll" id="sheet"><table class="sheet"><thead>
    <tr class="dp"><th class="name">${t('daily')}</th>${ds.map((d, i) => `<td class="${cl(d, i)}"><i><u data-h="day:${d}"></u></i></td>`).join('')}<td class="an gapc"></td><td class="an" colspan="5"></td></tr>
    <tr class="hd"><th class="name" rowspan="3">${t('my')}</th>${wks.map((w, i) => `<th class="ws" colspan="${w.length}">${w.length > 2 ? t('wk') + ' ' : ''}${n(i + 1)}</th>`).join('')}<td class="an gapc" rowspan="3"></td><th class="an" colspan="5">${t('analysis')}</th></tr>
    <tr class="hd s">${ds.map((d, i) => `<th class="${cl(d, i)}">${wd(d)}</th>`).join('')}${['goal', 'done', 'left', 'prog'].map(k => `<th class="an" rowspan="2">${t(k)}</th>`).join('')}<th class="an" rowspan="2">${fa() ? '٪' : '%'}</th></tr>
    <tr class="hd s">${ds.map((d, i) => `<th class="${cl(d, i)}">${n(parts(d).d)}</th>`).join('')}</tr></thead>
    <tbody>${hs.map(h => { const k = `hm:${h.id}:${a}`; return `<tr><th class="name"><button data-a="habit" data-id="${h.id}">${name(h.n)}</button></th>${ds.map((d, i) => `<td class="${cl(d, i)}">${box(h, d)}</td>`).join('')}<td class="an gapc"></td><td class="an" data-t="g ${k}"></td><td class="an" data-t="c ${k}"></td><td class="an" data-t="left ${k}"></td><td class="an pr"><i><u data-w="${k}"></u></i></td><td class="an" data-t="p ${k}"></td></tr>`; }).join('')}
    <tr class="ad"><th class="name"><button data-a="habit">${IC.plus}${t('add')}</button></th><td colspan="${ds.length}">${hs.length ? '' : t('noHab')}</td></tr>
    <tr class="hd"><th class="name">${t('well')}</th><th colspan="${ds.length}"><span class="kg"><i></i>${t('mood')} <i class="k2"></i>${t('sleep')}</span></th></tr>
    ${[['m', 'mood'], ['s', 'sleep']].map(([k, l]) => `<tr class="wl"><th class="name">${t(l)}</th>${ds.map((d, i) => `<td class="${cl(d, i)}"><button data-a="well" data-d="${d}" aria-label="${t(l)}، ${esc(dShort(d))}">${S.well[d]?.[k] == null ? '·' : n(S.well[d][k])}</button></td>`).join('')}</tr>`).join('')}
    <tr class="ln"><th class="name"></th><td colspan="${ds.length}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="g" d="M0 50H100"/><path class="p2" d="${wellPath(ds, 's')}"/><path class="p1" d="${wellPath(ds, 'm')}"/></svg></td></tr>
    </tbody></table></div>
  <div class="two low">
    <section class="ana"><h2 class="bar">${t('analysis')}</h2>${hs.map(h => { const k = `hm:${h.id}:${a}`; return `<div class="ar"><span>${name(h.n)}</span><small><b data-t="c ${k}"></b> ${t('of')} <span data-t="g ${k}"></span></small><i><u data-w="${k}"></u></i><em data-t="p ${k}"></em></div>`; }).join('') || `<p class="empty">${t('noHab')}</p>`}</section>
    <section><h2 class="bar">${t('top')}</h2><ol id="top10" class="t10"></ol></section>
  </div></div>`;
}
function weekView() {
  const a = V.week, ds = days(a, 7), hs = inRange(ds), T = now(), w = S.weeks[wKey(a)] || {};
  const f = (k, l, p) => `<div class="wf"><label class="bar" for="wf-${k}">${t(l)}</label><textarea rows="1" maxlength="200" id="wf-${k}" data-wf="${k}" placeholder="${t(p)}">${esc(w[k] || '')}</textarea></div>`;
  return `<div class="wrap wide">
  <div class="wt"><section class="ttl"><h1>${t('week')}</h1>${stepper(dShort(ds[0]) + (fa() ? ' تا ' : ' – ') + dShort(ds[6]), n(parts(ds[6]).y))}</section>${f('g', 'wgoal', 'wgoalP')}${f('r', 'reward', 'rewardP')}${f('q', 'quote', 'quoteP')}</div>
  <div class="wm">
    <section><h2 class="bar">${t('weekly')}</h2><div class="bars">${ds.map(d => `<div><em data-t="c tb:${d}:${a}"></em><i><u data-h="tb:${d}:${a}"></u></i><span>${fa() ? wd(d) : wdLong(d).slice(0, 3)}</span></div>`).join('')}</div></section>
    <section><h2 class="bar">${t('score')}</h2>${donut('tw:' + a)}<div class="cl"><span><b data-t="c tw:${a}"></b>${t('done')}</span><span><b data-t="left tw:${a}"></b>${t('left')}</span></div></section>
    <section class="th"><h2 class="bar">${t('track')}</h2><table class="wh"><thead><tr><th></th>${ds.map(d => `<th class="${d === T ? 'now' : ''}">${wd(d)}</th>`).join('')}<th class="pr"></th></tr></thead><tbody>${hs.map(h => `<tr><th><button data-a="habit" data-id="${h.id}">${name(h.n)}</button></th>${ds.map(d => `<td>${box(h, d)}</td>`).join('')}<td class="pr"><i><u data-w="hw:${h.id}:${a}"></u></i></td></tr>`).join('')}</tbody></table>${hs.length ? '' : `<p class="empty">${t('noHab')}</p>`}${addBtn()}</section>
  </div>
  <div class="days" id="days">${ds.map(d => `<section class="${d === T ? 'now' : ''}"><h2 class="bar">${wdLong(d)}</h2><p>${dShort(d)}</p>${donut('task:' + d)}<h3 class="bar">${t('tasks')}</h3>${taskList(d, 1)}<div class="cl"><span><b data-t="c task:${d}"></b>${t('done')}</span><span><b data-t="left task:${d}"></b>${t('left')}</span></div></section>`).join('')}</div></div>`;
}
function yearView() {
  const ms = yMonths(V.year), y = parts(V.year).y, all = ms.flatMap(mDays), T = now(), tot = total(all), hs = inRange(all);
  const sl = all.map(d => S.well[d]?.s).filter(x => x != null), av = sl.length ? Math.round(sl.reduce((p, q) => p + q, 0) / sl.length * 10) / 10 : null;
  const pf = all.filter(d => { const s = dayStat(d); return s.g && s.c === s.g; }).length;
  return `<section class="hero"><div class="wrap yh"><div class="ht"><h1>${n(y)}</h1>${stepper(n(y))}</div>
    <dl>${[[n(tot.c), 'checks'], [n(pf), 'perfect'], [n(bestRun(all)), 'best'], [av == null ? '–' : n(av) + ' ' + t('hrs'), 'avgSleep']].map(([v, l]) => `<div><dd>${v}</dd><dt>${t(l)}</dt></div>`).join('')}</dl></div></section>
  <div class="wrap"><section><h2 class="bar">${t('yearProg')}</h2><div class="bars yb">${ms.map(m => `<button data-a="goto" data-d="${m}"><em data-t="p mon:${m}"></em><i><u data-h="mon:${m}"></u></i><span>${fa() ? mName(m) : mName(m).slice(0, 3)}</span></button>`).join('')}</div></section>
  <section><h2 class="bar">${t('yearMap')}</h2><div class="map">${ms.map(m => `<div><button data-a="goto" data-d="${m}">${mName(m)}</button>${mDays(m).map(d => `<i class="${d === T ? 'now' : d > T ? 'fu' : ''}" data-o="day:${d}" title="${esc(dShort(d))}"></i>`).join('')}</div>`).join('')}</div></section>
  <section class="ana on"><h2 class="bar">${t('yearHab')}</h2>${hs.map(h => { const s = habStat(h, all.filter(d => d <= T)); return `<div class="ar"><span>${name(h.n)}</span><small><b>${n(s.c)}</b> ${t('of')} ${n(s.g)}</small><i><u style="width:${s.r * 100}%"></u></i><em>${pct(s.r)}</em></div>`; }).join('') || `<p class="empty">${t('noHab')}</p>`}</section></div>`;
}

/* ---------- render ---------- */
let shown = '';
function render() {
  document.documentElement.dataset.theme = S.theme; $('meta[name=theme-color]').content = THEMES.find(x => x[0] === S.theme)[2];
  document.documentElement.lang = S.lang; document.documentElement.dir = fa() ? 'rtl' : 'ltr';
  document.title = fa() ? 'نظم، پلنر عادت' : 'Nazm habit planner';
  const tabs = ['today', 'gym', 'month', 'week', 'year'].map(k => `<a href="#${k}"${V.view === k ? ' aria-current="page"' : ''}>${IC[k]}<span>${t(k)}</span></a>`).join('');
  $('#top').innerHTML = `<div class="wrap wide"><a class="br" href="#today">${LOGO}<b>${t('app')}</b></a><nav>${tabs}</nav><span class="sp"></span><button class="ib lg" data-a="lang" lang="${fa() ? 'en' : 'fa'}" aria-label="${fa() ? 'English' : 'فارسی'}">${fa() ? 'EN' : 'فا'}</button>${standalone() ? '' : `<button class="btn inst" data-a="install">${IC.install}${t('install')}</button>`}<button class="ib" data-a="settings" aria-label="${t('settings')}">${IC.settings}</button></div>`;
  $('#tabs').innerHTML = tabs;
  const key = [V.view, V.day, V.month, V.week, S.lang, S.cal, S.ws].join(), keep = key === shown ? $$('#sheet,#days').map(e => e.scrollLeft) : null;
  $('#view').className = 'v-' + V.view;
  $('#view').innerHTML = { today: todayView, gym: gymView, month: monthView, week: weekView, year: yearView }[V.view]();
  paint(); fit();
  $$('#sheet,#days').forEach((e, i) => {
    if (keep) { e.scrollLeft = keep[i]; return; }
    const c = e.id === 'sheet' ? e.querySelector('.hd.s .now') : e.querySelector('.now'); if (!c) return;
    const r = c.getBoundingClientRect(), b = e.getBoundingClientRect(), nm = e.querySelector('.name')?.offsetWidth || 0;
    e.scrollLeft += fa() ? r.right - (b.right - nm) + (nm ? 70 : 0) : r.left - (b.left + nm) - (nm ? 70 : 0);
  });
  shown = key;
}
const fit = () => $$('#view textarea').forEach(e => { e.style.height = 'auto'; e.style.height = e.scrollHeight + 'px'; });
function go() {
  const h = location.hash.slice(1), v = ['today', 'gym', 'month', 'week', 'year'].includes(h) ? h : 'today';
  if (v !== V.view) { scrollTo(0, 0); if (dlg.open && S.seen) dlg.close(); } // the phone's Back button must not change the page behind a dialog
  V.view = v; render();
}

/* ---------- toast + undo ---------- */
let undoS = null, tm;
function toast(msg, undo) {
  undoS = undo || null; const e = $('#toast');
  e.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button data-a="undo">${t('undo')}</button>` : ''}`; e.className = 'on';
  clearTimeout(tm); tm = setTimeout(() => { e.className = ''; undoS = null; }, undo ? 7000 : 2600);
}
function change(fn, msg) { const b = msg && JSON.stringify(S); fn(); save(); render(); if (msg) toast(msg, b); }

/* ---------- dialogs ---------- */
const dlg = $('#dlg');
function open(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); }
const dh = l => `<div class="dh"><h2>${l}</h2><button type="button" class="ib" data-a="close" aria-label="${t('close')}">${IC.x}</button></div>`;
const seg = (name, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}"${v == cur ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
function habitDlg(id) {
  const h = S.habits.find(x => x.id === id), have = S.habits.map(x => x.n);
  const ideas = IDEAS.map((x, i) => [x[fa() ? 0 : 1], i]).filter(x => !have.includes(x[0]));
  open(`<form id="fh" data-id="${h ? h.id : ''}">${dh(t(h ? 'edit' : 'add'))}
    <label for="hn">${t('name')}</label><input id="hn" required maxlength="60" value="${h ? esc(h.n) : ''}" placeholder="${t('nameP')}" autocomplete="off">
    ${h ? '' : `<p class="lb">${t('ideas')}</p><div class="chips">${ideas.map(([l, i]) => `<button type="button" data-a="idea" data-i="${i}">${esc(l)}</button>`).join('')}</div>`}
    <p class="lb">${t('perWeek')}</p>${seg('pw', [1, 2, 3, 4, 5, 6, 7].map(x => [x, n(x)]), h ? h.pw : 7)}
    <button class="btn pri">${t('save')}</button>
    ${h ? `<div class="row"><button type="button" class="btn" data-a="mv" data-k="-1">${t('up')}</button><button type="button" class="btn" data-a="mv" data-k="1">${t('down')}</button></div>
    <button type="button" class="lnk" data-a="stop">${t('stop')}</button><button type="button" class="lnk red" data-a="hdel">${t('del')}</button>` : ''}</form>`);
  if (!h) $('#hn').focus();
}
function moveDlg(id) {
  const g = S.gym[V.gd], x = g.ex.find(x => x.id === id), l = fa() ? 0 : 1, have = g.ex.map(x => x.n);
  open(`<form id="fm" data-id="${x ? x.id : ''}" data-i="${V.gd}">${dh(t(x ? 'editMove' : 'addMove'))}
    <label for="mn">${t('moveN')}</label><input id="mn" dir="auto" required maxlength="60" value="${x ? esc(x.n) : ''}" placeholder="${t('moveP')}" autocomplete="off">
    ${x ? '' : `<div class="chips sm">${MOVES.map((m, i) => have.includes(m[l]) ? '' : `<button type="button" data-a="movei" data-i="${i}">${esc(m[l])}</button>`).join('')}</div>`}
    <div class="r3"><div><label for="mk">${t('setN')}</label><input id="mk" required inputmode="numeric" maxlength="2" autocomplete="off" value="${n(x ? x.k : 3)}"></div>
    <div><label for="ma">${t('amount')}</label><input id="ma" inputmode="decimal" maxlength="7" autocomplete="off" value="${x ? (x.a == null ? '' : n(x.a)) : n(12)}"></div>
    <div><label for="mw">${t('weight')}</label><input id="mw" inputmode="decimal" maxlength="6" autocomplete="off" value="${x && x.w ? n(x.w) : ''}" placeholder="${t('opt')}"></div></div>
    <p class="lb">${t('unit')}</p><div class="chips pick">${UNITS.map(([u, nm]) => `<label><input type="radio" name="u" value="${u}"${u === (x ? x.u : 'rep') ? ' checked' : ''}><span>${nm[l]}</span></label>`).join('')}</div>
    <button class="btn pri">${t('save')}</button>${x ? `<div class="row"><button type="button" class="btn" data-a="movemv" data-k="-1">${t('up')}</button><button type="button" class="btn" data-a="movemv" data-k="1">${t('down')}</button></div><button type="button" class="lnk red" data-a="movedel">${t('delMove')}</button>` : `<button class="btn" value="more">${t('saveMore')}</button>`}</form>`);
  if (!x) $('#mn').focus();
}
function wellDlg(d) {
  const w = S.well[d] || {}, r = (k, l, a, b, s) => `<div class="sl"><label for="x-${k}">${l}</label><output>${w[k] == null ? t('notSet') : n(w[k])}</output><input type="range" id="x-${k}" data-dw="${k}" min="${a}" max="${b}" step="${s}" value="${w[k] ?? (k === 'm' ? 5 : 7)}"${w[k] == null ? '' : ' data-on'}></div>`;
  open(`<form id="fw" data-d="${d}">${dh(wdLong(d) + (fa() ? '، ' : ', ') + dShort(d))}${r('m', t('mood'), 1, 10, 1)}${r('s', t('sleep'), 0, 14, .5)}<button class="btn pri">${t('save')}</button><button type="button" class="lnk" data-a="wellclear" data-d="${d}">${t('clear')}</button></form>`);
}
function settingsDlg() {
  const wn = i => wdLong(plus('2027-01-03', i)); // a Sunday
  open(`<div>${dh(t('settings'))}
    <p class="lb">${t('theme')}</p><div class="themes">${THEMES.map(([k, l, a, b]) => `<label><input type="radio" name="theme" value="${k}"${k === S.theme ? ' checked' : ''}><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i><span>${l[fa() ? 0 : 1]}</span></label>`).join('')}</div>
    <p class="lb">${TXT.lang.join(' / ')}</p>${seg('lang', [['fa', 'فارسی'], ['en', 'English']], S.lang)}
    <p class="lb">${t('cal')}</p>${seg('cal', [['fa', t('fa')], ['g', t('g')]], S.cal)}
    <p class="lb">${t('ws')}</p>${seg('ws', [6, 0, 1].map(i => [i, wn(i)]), S.ws)}
    <button class="btn" data-a="share">${t('share')}</button>
    <h3>${t('backup')}</h3><p>${t('backupT')}</p>
    <div class="row"><button class="btn" data-a="export">${t('exp')}</button><label class="btn" for="imp">${t('imp')}</label><input type="file" id="imp" accept=".json,application/json" class="vh"></div>
    ${standalone() ? '' : `<h3>${t('instT')}</h3><p>${t('instA')}</p><p>${t('instI')}</p>`}
    <h3>${t('upd')} · ${t('ver')} ${n(VER)}</h3><p>${t('updT')}</p><button class="btn" data-a="update">${t('upd')}</button>
    <button class="lnk red" data-a="wipe">${t('wipe')}</button></div>`);
}
function helloDlg() {
  open(`<form id="fs"><div class="dh">${LOGO}${seg('lang', [['fa', 'فارسی'], ['en', 'English']], S.lang)}</div><h2>${t('hello')}</h2><p>${t('helloT')}</p>
    <div class="chips pick">${IDEAS.map((x, i) => `<label><input type="checkbox" name="i" value="${i}"${i < 3 ? ' checked' : ''}><span>${esc(x[fa() ? 0 : 1])}</span></label>`).join('')}</div><button class="btn pri">${t('start')}</button></form>`);
}

/* ---------- install ---------- */
const VER = 9; // the same number as VERSION in sw.js
let ask = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
addEventListener('appinstalled', () => { ask = null; render(); });

/* ---------- language ---------- */
/* Ready-made habits are translated too; names the person typed stay as they are. The calendar follows the language and can be changed back in settings. */
function setLang(l) {
  const a = fa() ? 0 : 1; S.lang = l; const b = fa() ? 0 : 1;
  for (const h of S.habits) { const x = IDEAS.find(x => x[a] === h.n); if (x) h.n = x[b]; }
  for (const g of S.gym) for (const e of g.ex) { const x = MOVES.find(x => x[a] === e.n); if (x) e.n = x[b]; }
  setCal(fa() ? 'fa' : 'g');
}
function setCal(c) { const seen = V.view === 'month' && V.month !== mStart(now()) ? plus(V.month, 14) : now(); S.cal = c; V.month = mStart(seen); }

/* ---------- events ---------- */
const viewed = () => ({ month: V.month, week: V.week, today: V.day })[V.view] || now();
function move(k) {
  if (V.view === 'today') V.day = plus(V.day, k);
  if (V.view === 'month') V.month = k > 0 ? mNext(V.month) : mPrev(V.month);
  if (V.view === 'week') V.week = plus(V.week, 7 * k);
  if (V.view === 'year') { const ms = yMonths(V.year); V.year = k > 0 ? mNext(ms[11]) : mPrev(ms[0]); }
  render();
}
const ACT = {
  prev: () => move(-1), next: () => move(1), now() { V.day = now(); render(); },
  day(e) { V.day = e.dataset.d; render(); },
  goto(e) { V.month = e.dataset.d; location.hash = 'month'; },
  tick(e) {
    const { id, d } = e.dataset; if (d > now()) return toast(t('future'));
    const o = S.done[id] ||= {}; if (o[d]) delete o[d]; else o[d] = 1; save();
    $$(`.ck[data-id="${id}"][data-d="${d}"]`).forEach(b => { b.setAttribute('aria-pressed', !!o[d]); b.classList.add('pop'); });
    if (o[d]) navigator.vibrate?.(12); paint();
    const all = dayStat(d); if (o[d] && d === now() && all.c === all.g) { toast(t('allDone')); navigator.vibrate?.([30, 60, 30]); }
  },
  task(e) {
    const x = (S.tasks[e.dataset.d] || []).find(x => x.id === e.dataset.id); if (!x) return;
    x.d = x.d ? 0 : 1; save(); e.setAttribute('aria-pressed', !!x.d); e.classList.add('pop'); e.parentNode.classList.toggle('d', !!x.d);
    if (x.d) navigator.vibrate?.(12); paint();
  },
  taskdel(e) { const { d, id } = e.dataset; change(() => { S.tasks[d] = S.tasks[d].filter(x => x.id !== id); }, t('deleted')); },
  carry(e) {
    const d = e.dataset.d, y = plus(d, -1);
    change(() => { const a = S.tasks[y].filter(x => !x.d); S.tasks[y] = S.tasks[y].filter(x => x.d); S.tasks[d] = [...(S.tasks[d] || []), ...a]; });
  },
  gymday(e) { V.gd = +e.dataset.i; render(); $(`.gs [data-i="${V.gd}"]`).focus({ preventScroll: true }); },
  gymgo() { V.gd = gymIdx(); location.hash = 'gym'; },
  gymset(e) {
    const g = S.gym[V.gd], { id, k } = e.dataset, d = now();
    if (!gymIs(g)) { render(); return toast(gymLock(g)); }
    const o = S.gymlog[d] ||= {}; o[id] = (o[id] || 0) ^ 1 << k; const v = setOn({ id }, d, k); if (!o[id]) delete o[id]; save();
    e.setAttribute('aria-pressed', v); paint(); if (!v) return;
    navigator.vibrate?.(12); if (!gymStat(g).left) { toast(t('gymDone')); navigator.vibrate?.([30, 60, 30]); }
  },
  move: e => moveDlg(e.dataset.id),
  movei(e) { const m = MOVES[e.dataset.i]; $('#mn').value = m[fa() ? 0 : 1]; $('#mk').value = n(m[2]); $('#ma').value = n(m[3]); $(`[name=u][value="${m[4]}"]`).checked = true; },
  movemv(e) {
    const a = S.gym[$('#fm').dataset.i].ex, i = a.findIndex(x => x.id === $('#fm').dataset.id), j = i + +e.dataset.k; if (j < 0 || j >= a.length) return;
    change(() => { [a[i], a[j]] = [a[j], a[i]]; });
  },
  movedel() { const { id, i } = $('#fm').dataset; dlg.close(); change(() => { S.gym[i].ex = S.gym[i].ex.filter(x => x.id !== id); }, t('deleted')); },
  habit: e => habitDlg(e.dataset.id), well: e => e.dataset.d > now() ? toast(t('future')) : wellDlg(e.dataset.d),
  wellclear(e) { const d = e.dataset.d; dlg.close(); change(() => { delete S.well[d]; }); },
  lang() { setLang(fa() ? 'en' : 'fa'); save(); render(); $('.lg').focus(); },
  close: () => dlg.close(), settings: settingsDlg,
  idea(e) { const x = IDEAS[e.dataset.i]; $('#hn').value = x[fa() ? 0 : 1]; $(`[name=pw][value="${x[2]}"]`).checked = true; },
  mv(e) {
    const i = S.habits.findIndex(h => h.id === $('#fh').dataset.id), j = i + +e.dataset.k; if (j < 0 || j >= S.habits.length) return;
    change(() => { [S.habits[i], S.habits[j]] = [S.habits[j], S.habits[i]]; });
  },
  stop() { const id = $('#fh').dataset.id; dlg.close(); change(() => { S.habits.find(h => h.id === id).e = now(); }, t('stopped')); },
  hdel() { const id = $('#fh').dataset.id; dlg.close(); change(() => { S.habits = S.habits.filter(h => h.id !== id); delete S.done[id]; }, t('deleted')); },
  wipe() { dlg.close(); change(() => { const { lang, cal, ws, theme } = S; S = { ...fresh(), lang, cal, ws, theme, gym: freshGym(ws), seen: true }; V.gd = gymIdx(); }, t('wiped')); },
  undo() { if (undoS) { S = JSON.parse(undoS); undoS = null; $('#toast').className = ''; save(); render(); } },
  export() {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    a.download = 'nazm-' + now() + '.json'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  async share() {
    const url = location.origin + location.pathname;
    try { if (navigator.share) await navigator.share({ title: document.title, url }); else { await navigator.clipboard.writeText(url); dlg.close(); toast(t('copied')); } } catch { /* closed by the person */ }
  },
  async update(b) {
    b.disabled = true;
    try { if (!(await fetch('update.html', { cache: 'no-store' })).ok) throw 0; location.href = 'update.html'; } catch { b.disabled = false; toast(t('updNo')); }
  },
  async install() {
    if (ask) { const p = ask; ask = null; p.prompt(); return; }
    open(`<div>${dh(t('instT'))}<p>${t('instA')}</p><p>${t('instI')}</p></div>`);
  },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) { ACT[b.dataset.a](b); return; }
  if (e.target === dlg && S.seen) dlg.close();
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.closest('dialog') && !dlg.open) return; // a second tap while the dialog is closing must not save twice
  if (f.className === 'nt') {
    const v = f.elements[0].value.trim(), d = f.dataset.d; if (!v) return;
    change(() => { (S.tasks[d] ||= []).push({ id: uid(), t: v, d: 0 }); }); document.getElementById('nt-' + d)?.focus({ preventScroll: true });
  } else if (f.id === 'fh') {
    const nm = $('#hn').value.trim(), pw = +f.elements.pw.value, id = f.dataset.id; if (!nm) return;
    dlg.close(); change(() => {
      const h = S.habits.find(x => x.id === id); if (h) { h.n = nm; h.pw = pw; return; }
      const a = mStart(viewed()), b = mStart(now()); S.habits.push({ id: uid(), n: nm, pw, s: a < b ? a : b, e: null });
    });
  } else if (f.id === 'fm') {
    const nm = $('#mn').value.trim(), { id, i } = f.dataset, lim = (v, a, b) => v == null ? null : Math.min(b, Math.max(a, v)); if (!nm) return;
    const v = { n: nm, k: Math.round(lim(digits($('#mk').value), 1, 12) ?? 1), a: lim(digits($('#ma').value), 0, 99999), u: f.elements.u.value, w: lim(digits($('#mw').value), 0, 9999) || null };
    dlg.close(); change(() => { const x = S.gym[i].ex.find(x => x.id === id); if (x) Object.assign(x, v); else S.gym[i].ex.push({ id: uid(), ...v }); });
    if (e.submitter?.value === 'more') moveDlg();
  } else if (f.id === 'fw') {
    const d = f.dataset.d, w = { ...(S.well[d] || { m: null, s: null }) }; $$('[data-dw][data-on]').forEach(i => { w[i.dataset.dw] = +i.value; });
    dlg.close(); change(() => { S.well[d] = w; });
  } else if (f.id === 'fs') {
    const pick = $$('#fs [name=i]:checked').map(i => IDEAS[i.value]);
    if (!S.gym.some(g => g.ex.length)) { S.gym = freshGym(S.ws); V.gd = gymIdx(); }
    S.seen = true; dlg.close(); change(() => { for (const x of pick) S.habits.push({ id: uid(), n: x[fa() ? 0 : 1], pw: x[2], s: mStart(now()), e: null }); });
    navigator.storage?.persist?.().catch(() => {});
  }
});
document.addEventListener('input', e => {
  const x = e.target, D = x.dataset;
  if (x.tagName === 'TEXTAREA') { x.style.height = 'auto'; x.style.height = x.scrollHeight + 'px'; }
  if (x.id === 'gn') { S.gym[V.gd].n = x.value; save(); }
  if (D.note) { if (x.value) S.notes[D.note] = x.value; else delete S.notes[D.note]; save(); }
  if (D.wf) { const k = wKey(V.week); (S.weeks[k] ||= { g: '', r: '', q: '' })[D.wf] = x.value; save(); }
  if (D.task) { const o = (S.tasks[D.d] || []).find(o => o.id === D.task); if (o) { o.t = x.value; save(); } }
  if (D.well) { (S.well[D.d] ||= { m: null, s: null })[D.well] = +x.value; $('#o-' + D.well).textContent = n(x.value); $('.sls .lnk').hidden = false; save(); }
  if (D.dw) { D.on = ''; x.previousElementSibling.textContent = n(x.value); }
});
document.addEventListener('change', async e => {
  const x = e.target;
  if (x.id === 'gw') { // move this workout to that weekday; the one already there takes its place
    const g = S.gym[V.gd], w = +x.value, j = S.gym.findIndex(o => o.wd === w), o = S.gym[j]; if (o === g) return;
    change(() => { o.wd = g.wd; g.wd = w; sortGym(S); V.gd = S.gym.indexOf(g); }); toast(`Day ${V.gd + 1}: ${gymWd(g)}`);
  }
  if (x.id === 'sm') { V.month = x.value; render(); }
  if (x.id === 'sy') { const m = parts(V.month).m, k = +x.value - parts(V.month).y; let a = plus(V.month, Math.round(k * 365.2425) + 15); a = mStart(a); while (parts(a).y < +x.value || (parts(a).y === +x.value && parts(a).m < m)) a = mNext(a); while (parts(a).y > +x.value || parts(a).m > m) a = mPrev(a); V.month = a; render(); }
  if (x.dataset.task && !x.value.trim()) change(() => { S.tasks[x.dataset.d] = S.tasks[x.dataset.d].filter(o => o.id !== x.dataset.task); });
  if (x.name === 'theme') { S.theme = x.value; save(); render(); }
  if (['lang', 'cal', 'ws'].includes(x.name)) {
    if (x.name === 'lang') { setLang(x.value); if (!S.seen) S.ws = fa() ? 6 : 1; }
    if (x.name === 'cal') setCal(x.value);
    if (x.name === 'ws') { const g = S.gym[V.gd]; S.ws = +x.value; sortGym(S); V.gd = S.gym.indexOf(g); }
    V.week = wStart(days(V.week, 7).includes(now()) ? now() : plus(V.week, 3));
    if (S.seen) save(); render(); S.seen ? settingsDlg() : helloDlg();
  }
  if (x.id === 'imp' && x.files[0]) {
    let s = null; try { s = clean(JSON.parse(await x.files[0].text())); } catch { /* not JSON */ }
    if (!s) return toast(t('impBad'));
    const b = JSON.stringify(S); dlg.close(); S = s; V.month = mStart(now()); V.week = wStart(now()); V.gd = gymIdx(); save(); render(); toast(t('impOk'), b);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'TEXTAREA' && !e.target.dataset.note && !e.isComposing) { e.preventDefault(); e.target.blur(); } });
dlg.addEventListener('cancel', e => { if (!S.seen) e.preventDefault(); });
addEventListener('hashchange', go);
addEventListener('resize', fit);
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { S = clean(JSON.parse(e.newValue)) || S; V.month = mStart(plus(V.month, 14)); V.week = wStart(plus(V.week, 3)); render(); } catch { /* ignore */ } } });
/* An installed app stays open overnight: move to the new day when it comes back. */
let last = now();
function roll() {
  const T = now(); if (document.hidden || T === last) return;
  if (S.gym[V.gd].wd === from(last).getDay()) V.gd = gymIdx();
  if (V.day === last) V.day = T; if (V.month === mStart(last)) V.month = mStart(T); if (V.week === wStart(last)) V.week = wStart(T);
  last = T; render();
}
document.addEventListener('visibilitychange', roll); setInterval(roll, 30000); // workouts lock and unlock at midnight

go();
document.fonts?.ready.then(fit);
if (!S.seen) helloDlg();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  // An installed app is often resumed, not reloaded, and the browser only looks for updates on a reload: so look each time it comes back.
  const look = () => { if (!document.hidden) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {}); };
  look(); document.addEventListener('visibilitychange', look); addEventListener('online', look);
}
}
