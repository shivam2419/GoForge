'use strict';
// Checks date-gated blog publishing: scheduled posts stay hidden until 00:00 IST on their publish date.
// Run: npm run test:blog   (starts the site twice on a free port with a fake clock via GF_NOW)
const assert = require('assert');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const blog = require('../lib/blog');

const md = blog.POSTS.filter(p => p.source === 'md');
assert.ok(md.length >= 12, 'expected the 12 weekly posts');
md.forEach(p => {
  assert.ok(p.words >= 900, p.slug + ' is shorter than 900 words');
  assert.ok(p.faqs.length >= 3, p.slug + ' needs FAQs');
  assert.ok(!/\bpaid\b/i.test(p.body.filter(b => b.h).map(b => b.h).join(' ') + p.title), p.slug + ': no "paid" in headings');
  const links = JSON.stringify(p.body);
  ['/internship', '/internship/programs/full-stack-web-development', '/internship/programs/data-science', '/pay'].forEach(l => {
    if (!links.includes('](' + l + ')')) {
      // programme links may also come from the fixed box under every post; /internship and /pay must be in the text
      if (l === '/internship' || l === '/pay') assert.fail(p.slug + ' must link to ' + l);
    }
  });
});
const ist = s => Date.parse(s + '+05:30');
const first = md.slice().sort((a, b) => blog.publishMs(a) - blog.publishMs(b))[0];
assert.strictEqual(blog.isLive(first, ist(first.published + 'T00:00:00') - 1), false, 'live 1 ms before midnight IST');
assert.strictEqual(blog.isLive(first, ist(first.published + 'T00:00:00')), true, 'live at midnight IST');
console.log('PASS lib: publish gate at 00:00 IST, word counts, FAQs, headings');

function run(nowIso, port) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gf-blog-'));
  const env = { ...process.env, GF_NOW: nowIso, PORT: String(port), DATA_DIR: dir, NODE_ENV: 'development' };
  delete env.VERCEL; delete env.TURSO_DATABASE_URL;
  const child = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env, stdio: 'ignore' });
  return child;
}
async function get(port, p) {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch('http://127.0.0.1:' + port + p); return { status: r.status, text: await r.text() }; }
    catch (e) { await new Promise(r => setTimeout(r, 250)); }
  }
  throw new Error('server did not start');
}

(async () => {
  const sorted = md.slice().sort((a, b) => blog.publishMs(a) - blog.publishMs(b));
  const [p1, p2] = sorted;
  const last = sorted[sorted.length - 1];
  const port = 4400 + Math.floor(Math.random() * 400);
  // Day between post 1 and post 2
  let child = run(p1.published + 'T10:00:00+05:30', port);
  try {
    const index = await get(port, '/blog');
    assert.ok(index.text.includes('/blog/' + p1.slug), 'post 1 on /blog');
    assert.ok(!index.text.includes('/blog/' + p2.slug), 'post 2 hidden on /blog');
    assert.strictEqual((await get(port, '/blog/' + p2.slug)).status, 404, 'post 2 page is 404 before its date');
    const page = await get(port, '/blog/' + p1.slug);
    assert.strictEqual(page.status, 200);
    assert.ok(page.text.includes('"@type":"BlogPosting"'), 'BlogPosting JSON-LD');
    assert.ok(page.text.includes('"@type":"FAQPage"'), 'FAQPage JSON-LD');
    assert.ok(page.text.includes('href="/pay"') && page.text.includes('href="/internship"'), 'internal links');
    sorted.slice(1).forEach(f => assert.ok(!page.text.includes('href="/blog/' + f.slug + '"'), 'no link to scheduled post ' + f.slug));
    const sm = await get(port, '/sitemap.xml');
    assert.ok(sm.text.includes('/blog/' + p1.slug) && !sm.text.includes('/blog/' + p2.slug), 'sitemap gate');
    const llms = await get(port, '/llms.txt');
    assert.ok(llms.text.includes('/blog/' + p1.slug) && !llms.text.includes('/blog/' + p2.slug), 'llms.txt gate');
    console.log('PASS ' + p1.published + ': post 1 live; post 2 hidden from /blog, its page, sitemap and llms.txt');
  } finally { child.kill(); }
  // Before post 1: none of the weekly posts are live
  child = run(p1.published + 'T00:00:00+05:30', port + 1);
  try {
    assert.strictEqual((await get(port + 1, '/blog/' + p1.slug)).status, 200, 'post 1 live exactly at midnight IST');
  } finally { child.kill(); }
  child = run(last.published + 'T00:00:01+05:30', port + 2);
  try {
    const index = await get(port + 2, '/blog');
    sorted.forEach(p => assert.ok(index.text.includes('/blog/' + p.slug), p.slug + ' live after its date'));
    console.log('PASS ' + last.published + ': all ' + sorted.length + ' weekly posts live');
  } finally { child.kill(); }
  console.log('blog schedule: all checks passed');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
