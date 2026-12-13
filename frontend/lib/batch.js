'use strict';
// Cohort 1 (January 2027): weekend-only plan, the seat cap and the historical webinar record.
// Every date here is real and fixed. Deadline-based items hide themselves after their date
// (checked on the server in Asia/Kolkata); there are no countdown timers anywhere.
// To run a later batch, edit this file (or add batch rows per programme in Admin > Programmes).

const IST = '+05:30';
const at = local => Date.parse(local + IST); // 'YYYY-MM-DDTHH:MM:SS' in India time

const KEY_DATES = {
  webinarEnds: at('2026-10-24T12:00:00'),
  registrationCloses: at('2027-01-05T23:59:59'),
  earlyBirdEnds: at('2026-12-31T23:59:59')
};

// A real cap: each course batch takes at most this many students. No 'seats left' counter is shown anywhere,
// because enrolments are not tracked on the site; only the fixed cap is.
const SEAT_CAP = 25;
const REGISTRATION = { closes: 'Tue 5 Jan 2027', closesFull: '5 January 2027', closesShort: 'Tue 5 Jan' };
// The ended 24 Oct 2026 webinar. Kept untouched for /webinar and historical counselling validation.
const WEBINAR = {
  title: 'Free Webinar: College-Accepted Internship + AI Tools for Your Career',
  short: 'Free live webinar',
  date: 'Sat 24 Oct 2026', dateShort: 'Sat 24 Oct', time: '11:00 AM–12:00 PM IST', timeShort: '11 AM',
  mode: 'Live on Google Meet',
  startIso: '2026-10-24T11:00:00+05:30', endIso: '2026-10-24T12:00:00+05:30',
  startUtc: '20261024T053000Z', endUtc: '20261024T063000Z', // for Google Calendar and .ics
  host: 'Rohit Sharma', hostRole: 'Founder, GoForge Digital',
  interest: 'Free webinar (Sat 24 Oct, 11 AM)',
  points: ['The internship problem students face', 'How to pick a track your college accepts', 'Live mini-project demo', 'Q&A + batch details'],
  poster: { base: '/img/webinar/webinar-poster', w: 1080, h: 1350 },
  meetUrl: process.env.WEBINAR_MEET_URL || 'https://meet.google.com/dhk-pchn-zqx'
};
// Everything templates may print. No meeting link.
const WEBINAR_PUBLIC = Object.freeze(Object.fromEntries(Object.entries(WEBINAR).filter(([k]) => k !== 'meetUrl')));


// Cohort 1 plan: weekend classes only. 12 weekends from Sat 9 Jan 2027 to Sun 28 Mar 2027, and Demo Day on 28 Mar.
const COHORT = { weekends: 12, endFull: '28 March 2027', endWithDay: 'Sun 28 Mar 2027', demoFull: '28 March 2027', demoWithDay: 'Sun 28 Mar 2027' };
const EARLY_BIRD = { full: '31 December 2026', withDay: 'Thu 31 Dec 2026' };
// Class timings per course (all IST, Saturday and Sunday). Other programmes are confirmed on the counselling call.
const TIMINGS = {
  'full-stack-web-development': 'Sat and Sun, 10:00 AM to 1:00 PM IST',
  'data-science': 'Sat and Sun, 3:00 PM to 6:00 PM IST',
  other: 'Sat and Sun, timing confirmed on your counselling call'
};
// One consistent line for the internship, used wherever the site describes it.
const INTERNSHIP_NOTE = 'The internship is for selected students, with limited seats, and is included in the Cohort 1 fee. It is a learning internship with no stipend.';

const BATCH_LABEL = 'Cohort 1';
const BATCH_STARTS = 'Sat 9 Jan 2027';
const BATCH_STARTS_FULL = '9 January 2027';
const BATCH_STARTS_SHORT = 'Sat 9 Jan';
const BATCH_SUMMARY = 'Cohort 1 — starts 9 January 2027 · 12 weekends, Demo Day 28 March 2027 · early-bird until 31 December 2026';
const NEXT_AFTER = 'next';
function makeBatch(key, name, programSlug, timing, wknd) {
  const [days, ...rest] = timing.split(',');
  const time = rest.join(',').trim();
  return {
    key, name, programSlug, days: days.trim(), time: time || timing, timing,
    when: timing.replace(/^Sat and Sun, /, 'Sat–Sun · '),
    note: 'First class ' + wknd.withDay + '. ' + timing + '.',
    starts: wknd.withDay, startsShort: wknd.short, startsLabel: 'First class ' + wknd.withDay,
    notes: ['First class on ' + wknd.withDay, 'Live online with recordings shared'],
    pref: name + ' (' + timing + ' — first class ' + wknd.withDay + ')'
  };
}
const WKND_DEFAULT = { withDay: BATCH_STARTS, short: BATCH_STARTS_SHORT };
const BATCHES = [
  makeBatch('weekend-full-stack', 'Full Stack Web Development', 'full-stack-web-development', TIMINGS['full-stack-web-development'], WKND_DEFAULT),
  makeBatch('weekend-data-science', 'Data Science', 'data-science', TIMINGS['data-science'], WKND_DEFAULT)
];
const OTHER_BATCH = makeBatch('weekend-other', 'Weekend classes', null, TIMINGS.other, WKND_DEFAULT);
const SCHEDULE_NOTE = 'Classes run on weekends only and follow the same syllabus and fee for every student. Recordings are shared for missed classes.';
const BATCH_PROMISES = [
  'Live online, and every class is recorded',
  'Exam-friendly: pause during your college exams, or move once to the ' + NEXT_AFTER + ' cohort at no cost'
];
const BATCH_PREFS = [...BATCHES.map(b => b.pref), OTHER_BATCH.pref, 'Not sure yet'];

// Local testing only: GF_NOW=2026-12-10T10:00:00+05:30 previews the site on another date. Ignored on Vercel and in production.
function nowMs() {
  const fake = process.env.GF_NOW;
  if (fake && !process.env.VERCEL && process.env.NODE_ENV !== 'production') {
    const t = Date.parse(fake);
    if (!Number.isNaN(t)) return t;
  }
  return Date.now();
}

// Seats filled against the fixed cap. The 'seats left' line is hidden on the site (show is always false); only the cap is shown.
function seatInfo(value, cap = SEAT_CAP) {
  const maxCap = Math.max(1, parseInt(cap, 10) || SEAT_CAP);
  const n = Math.max(0, Math.min(maxCap, parseInt(value, 10) || 0));
  const pct = Math.round(100 * n / maxCap);
  return { filled: n, cap: maxCap, left: maxCap - n, show: false, full: false, pct, hot: false };
}

const inr = n => '₹' + Number(n).toLocaleString('en-IN');

function offerState(now = nowMs()) {
  const registrationOpen = now <= KEY_DATES.registrationCloses;
  const webinar = now < KEY_DATES.webinarEnds;
  return { registrationOpen, webinar, priceOf: t => t.price, fromPrice: tracks => Math.min(...tracks.map(t => t.price)) };
}

// Admin batch rows ("8 Jan 2027 | Mon–Fri, 7:30–9 PM | ...") hide once their start date has passed.
function upcomingRows(rows, now = nowMs()) {
  return rows.filter(r => {
    const m = String(r.start || '').match(/(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})/);
    if (!m) return true;
    const t = Date.parse(`${m[1]} ${m[2]} ${m[3]} 23:59:59 GMT${IST.replace(':', '')}`);
    return Number.isNaN(t) || t >= now;
  });
}

// Cohort 1 at a glance, oldest first (static copy; the live one is built in batchView from the admin dates).
const TIMELINE = [
  { date: EARLY_BIRD.withDay, title: 'Early-bird ends', text: 'Last day of the early-bird offer for Cohort 1.', ends: at('2026-12-31T23:59:59') },
  { date: 'Tue 5 Jan 2027', title: 'Registration closes', text: 'Last day to register for Cohort 1 and choose your course.', ends: at('2027-01-05T23:59:59') },
  { date: 'Sat 9 Jan 2027', title: 'Cohort 1 starts', text: 'Weekend classes begin: Full Stack Sat and Sun 10 AM to 1 PM, Data Science Sat and Sun 3 to 6 PM IST.', ends: at('2027-01-09T23:59:59') },
  { date: COHORT.demoWithDay, title: 'Demo Day', text: 'The final weekend (weekend 12) closes with Demo Day: present your project.', ends: at('2027-03-28T23:59:59') },
  { date: 'After the live classes', title: 'Internship', text: 'Selected students (limited seats) move into a supervised internship, included in the Cohort 1 fee.', ends: null },
  { date: 'At the end', title: 'Certificate + letter', text: 'Training certificate, and an internship letter with an ID anyone can verify for selected students who complete the internship.', ends: null }
];
function timeline(now = nowMs()) {
  let nextMarked = false;
  return TIMELINE.map(t => {
    const done = t.ends !== null && now > t.ends;
    const next = !done && !nextMarked; if (next) nextMarked = true;
    return { ...t, done, next };
  });
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function parseIstDate(str, fallbackFull, fallbackIso) {
  const s = String(str || '').trim() || fallbackFull;
  const m = s.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/) || s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  let ms = NaN;
  if (m) {
    const dStr = m[0].includes('-') ? `${m[1]}-${m[2]}-${m[3]}T00:00:00+05:30` : `${m[1]} ${m[2]} ${m[3]} 00:00:00 GMT+0530`;
    ms = Date.parse(dStr);
  }
  if (Number.isNaN(ms)) {
    const fb = Date.parse(fallbackIso);
    return { full: s, withDay: s, short: s, endMs: Number.isNaN(fb) ? null : fb };
  }
  const dt = new Date(ms + 19800000); // shift to UTC components matching IST
  const wd = DAYS[dt.getUTCDay()];
  const day = dt.getUTCDate();
  const mon = MONTHS[dt.getUTCMonth()];
  const yr = dt.getUTCFullYear();
  return {
    full: s,
    withDay: `${wd} ${day} ${mon} ${yr}`,
    short: `${wd} ${day} ${mon}`,
    endMs: ms + 86399000 // 23:59:59 IST
  };
}

function batchView(settings = {}, now = nowMs()) {
  const label = String(settings.batch_label || '').trim() || BATCH_LABEL;
  // Weekend-only plan: the first class date is the batch start. (batch_starts, the old weekday start, is no longer read.)
  const wknd = parseIstDate(settings.batch_first_weekend, '9 January 2027', '2027-01-09T00:00:00+05:30');
  const deadline = parseIstDate(settings.batch_deadline, REGISTRATION.closesFull, '2027-01-05T23:59:59+05:30');
  const endD = parseIstDate(settings.batch_end_date, COHORT.endFull, '2027-03-28T00:00:00+05:30');
  const eb = String(settings.batch_earlybird === undefined ? EARLY_BIRD.full : settings.batch_earlybird).trim();
  const early = eb ? parseIstDate(eb, EARLY_BIRD.full, '2026-12-31T23:59:59+05:30') : null;
  const earlyOpen = !!early && early.endMs !== null && now <= early.endMs;
  const timing = {
    'full-stack-web-development': String(settings.timing_full_stack || '').trim() || TIMINGS['full-stack-web-development'],
    'data-science': String(settings.timing_data_science || '').trim() || TIMINGS['data-science'],
    other: String(settings.timing_other || '').trim() || TIMINGS.other
  };
  const seatCap = Math.max(1, parseInt(settings.seat_cap, 10) || SEAT_CAP);
  const regClosesMs = deadline.endMs || KEY_DATES.registrationCloses;
  const offer = {
    registrationOpen: now <= regClosesMs,
    webinar: now < KEY_DATES.webinarEnds,
    priceOf: t => t.price,
    fromPrice: tracks => Math.min(...tracks.map(t => t.price))
  };
  const fsB = makeBatch('weekend-full-stack', 'Full Stack Web Development', 'full-stack-web-development', timing['full-stack-web-development'], wknd);
  const dsB = makeBatch('weekend-data-science', 'Data Science', 'data-science', timing['data-science'], wknd);
  const other = makeBatch('weekend-other', 'Weekend classes', null, timing.other, wknd);
  const batches = [fsB, dsB];
  const batchPrefs = [fsB.pref, dsB.pref, other.pref, 'Not sure yet'];
  const programBatches = slug => slug === fsB.programSlug ? [fsB] : slug === dsB.programSlug ? [dsB] : [other];
  const summary = `${label} — starts ${wknd.full} · ${COHORT.weekends} weekends, Demo Day ${endD.full}${earlyOpen ? ' · early-bird until ' + early.full : ''}`;
  const reg = { closes: deadline.withDay, closesFull: deadline.full, closesShort: deadline.short };
  const clock = t => t.replace(/^Sat and Sun, /, 'Sat and Sun ');
  const tlItems = [
    ...(early ? [{ date: early.withDay, title: 'Early-bird ends', text: `Last day of the early-bird offer for ${label}.`, ends: early.endMs }] : []),
    { date: deadline.withDay, title: 'Registration closes', text: `Last day to register for ${label} and choose your course.`, ends: regClosesMs },
    { date: wknd.withDay, title: `${label} starts`, text: `Weekend classes begin: Full Stack ${clock(timing['full-stack-web-development'])}; Data Science ${clock(timing['data-science'])}.`, ends: wknd.endMs },
    { date: endD.withDay, title: 'Demo Day', text: 'The final weekend (weekend ' + COHORT.weekends + ') closes with Demo Day: present your project.', ends: endD.endMs },
    { date: 'After the live classes', title: 'Internship', text: 'Selected students (limited seats) move into a supervised internship, included in the ' + label + ' fee.', ends: null },
    { date: 'At the end', title: 'Certificate + letter', text: 'Training certificate, and an internship letter with an ID anyone can verify for selected students who complete the internship.', ends: null }
  ];
  let nextMarked = false;
  const tl = tlItems.map(t => {
    const done = t.ends !== null && now > t.ends;
    const next = !done && !nextMarked; if (next) nextMarked = true;
    return { ...t, done, next };
  });
  const noSeats = { filled: 0, cap: seatCap, left: seatCap, show: false, full: false, pct: 0, hot: false };
  return {
    offer,
    SEAT_CAP: seatCap,
    SEATS: Object.fromEntries([...batches, other].map(b => [b.key, noSeats])),
    REGISTRATION: reg,
    BATCH_LABEL: label,
    BATCH_STARTS: wknd.withDay,
    BATCH_STARTS_FULL: wknd.full,
    BATCH_STARTS_SHORT: wknd.short,
    BATCH_SUMMARY: summary,
    BATCH_END_FULL: endD.full,
    EARLY_BIRD_OPEN: earlyOpen,
    EARLY_BIRD_FULL: early ? early.full : '',
    SCHEDULE_NOTE: SCHEDULE_NOTE,
    BATCHES: batches,
    PROGRAM_BATCHES: programBatches,
    BATCH_PREFS: batchPrefs,
    TIMELINE: tl
  };
}

module.exports = {
  timeline, seatInfo, KEY_DATES, SEAT_CAP, REGISTRATION, COHORT, EARLY_BIRD, TIMINGS, INTERNSHIP_NOTE, WEBINAR, WEBINAR_PUBLIC,
  BATCH_LABEL, BATCH_STARTS, BATCH_STARTS_FULL, BATCH_STARTS_SHORT, BATCH_SUMMARY,
  NEXT_AFTER, BATCHES, OTHER_BATCH, BATCH_PROMISES, BATCH_PREFS, SCHEDULE_NOTE, offerState, batchView, upcomingRows, nowMs, inr
};
