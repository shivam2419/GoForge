'use strict';
// Helpers for search and AI-answer data: schedule parsing for Course JSON-LD and the /llms.txt text.
// Everything here reads values the site already shows (batch settings, programmes, fees), so it never disagrees with the pages.

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const pad = n => String(n).padStart(2, '0');

// 'Sat 9 Jan 2027' or '9 January 2027' -> '2027-01-09' (null when there is no full date).
function isoDate(label) {
  const m = String(label || '').match(/(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})/);
  if (!m) return null;
  const mon = MONTHS[m[2].slice(0, 3).toLowerCase()];
  return mon ? m[3] + '-' + pad(mon) + '-' + pad(parseInt(m[1], 10)) : null;
}

// '11:00 AM to 2:00 PM IST' or '10 AM–1 PM' -> { start: '11:00', end: '14:00' } (null when it cannot be read).
function timeRange(label) {
  const m = String(label || '').match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*(?:to|-|–|—)\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!m) return null;
  const to24 = (h, min, ap) => { h = parseInt(h, 10) % 12; if (/pm/i.test(ap)) h += 12; return h * 60 + (parseInt(min || '0', 10)); };
  let start = to24(m[1], m[2], m[3] || m[6]);
  const end = to24(m[4], m[5], m[6]);
  if (!m[3] && start > end) start -= 12 * 60; // '7:30 to 9:00 PM' style
  const fmt = t => pad(Math.floor(t / 60)) + ':' + pad(t % 60);
  return start >= 0 && end > start ? { start: fmt(start), end: fmt(end) } : null;
}

// The weekend class pattern for Course data, taken from the course's weekend batch in (lib/batch.js).
function weekendInstance(batches, override) {
  const b = (batches || [])[0];
  if (!b) return null;
  const t = timeRange((override && override.time) || b.time || b.when);
  const days = [];
  if (/sat/i.test(b.days || b.when || '')) days.push('Saturday');
  if (/sun/i.test(b.days || b.when || '')) days.push('Sunday');
  return { startDate: isoDate(b.starts), startTime: t ? t.start : undefined, endTime: t ? t.end : undefined, days: days.length ? days : ['Saturday', 'Sunday'] };
}

// Plain-text summary for AI answer engines, served at /llms.txt.
function buildLlmsTxt(c) {
  const u = p => c.siteUrl + p;
  const L = [];
  L.push('# GoForge Digital', '');
  L.push('> GoForge Digital is an MSME-registered software company in Sector 81, Faridabad, Haryana, India. It builds custom software, websites, CRM and ERP systems for businesses in Faridabad and Delhi NCR, and runs live online training programmes with an internship stage for college students and graduates. Founder: ' + c.brand.founder + ', ' + c.brand.founderRole + '.', '');
  L.push('## Company');
  L.push('- Name: ' + c.brand.name + ' (also written Go Forge Digital or Goforge)');
  L.push('- Address: ' + c.brand.address.line1 + ', ' + c.brand.address.line2 + ', ' + c.brand.address.region + ' ' + c.brand.address.postalCode + ', India');
  L.push('- Area served: Faridabad, Delhi NCR and across India (training is live online)');
  L.push('- Office hours: ' + c.brand.hours.map(h => h[0] + ' ' + h[1]).join('; '));
  L.push('- Email: ' + c.email);
  L.push('- Phone: ' + [c.phone1, c.phone2].filter(Boolean).join(', '));
  L.push('- Registration: MSME (Udyam) registered, verifiable on the official Udyam portal; details on ' + u('/about'), '');
  L.push('## Services for businesses');
  c.services.forEach(s => L.push('- [' + s.name + '](' + u('/services/' + s.slug) + '): ' + s.desc));
  L.push('', '## Training programmes for students');
  L.push('- Format: live online classes, every class recorded. Open to college students and graduates across Delhi NCR and India.');
  if (c.batchSummary) L.push('- Current batch: ' + c.batchSummary);
  c.tracks.forEach(t => L.push('- ' + t.name + ': ' + t.fee));
  L.push('- Certificates and letters carry an ID that anyone can verify at ' + u('/verify'));
  L.push('- Free counselling call: ' + u('/counselling'));
  L.push('- Fee payment page: ' + u('/pay') + '; refund policy: ' + u('/refund'));
  L.push('', '### Programmes');
  c.programs.forEach(p => L.push('- [' + p.name + '](' + u('/internship/programs/' + p.slug) + '): ' + p.summary));
  L.push('', '## Key pages');
  [['Training and internship', '/internship'], ['Programme overview', '/internship/overview'], ['Mentors', '/mentors'], ['FAQ', '/faq'], ['Blog', '/blog'], ['Our work', '/work'], ['About', '/about'], ['Contact', '/contact'], ['College partnerships', '/colleges'], ['Terms', '/terms'], ['Privacy', '/privacy']]
    .forEach(([n, p]) => L.push('- [' + n + '](' + u(p) + ')'));
  if (c.blogPosts && c.blogPosts.length) {
    L.push('', '## Articles');
    c.blogPosts.forEach(b => L.push('- [' + b.title + '](' + u('/blog/' + b.slug) + ') (' + b.published + '): ' + b.summary));
  }
  L.push('', 'Last updated: ' + (c.blogPosts && c.blogPosts.length && c.blogPosts[0].published > c.updated ? c.blogPosts[0].published : c.updated), '');
  return L.join('\n');
}

module.exports = { isoDate, timeRange, weekendInstance, buildLlmsTxt };
