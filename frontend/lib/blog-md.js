'use strict';
// Weekly SEO articles live as Markdown files in content/blog/*.md (front matter + a small Markdown subset).
// Each file has a 'published' date (YYYY-MM-DD). A post goes live at 00:00 IST on that date; lib/blog.js hides it until then.
// Supported: '## Heading', paragraphs, '- ' bullet lists, '1. ' numbered lists, '> Quick answer' box, [link text](/path).
// Everything after '## Frequently asked questions' becomes the FAQ: '### Question' followed by the answer paragraph(s).
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'content', 'blog');

function parseFile(raw, file) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('Missing front matter in ' + file);
  const meta = {};
  m[1].split('\n').forEach(line => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  const body = [], faqs = [];
  let inFaq = false, q = null, words = 0;
  m[2].split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).forEach(block => {
    words += block.split(/\s+/).length;
    if (/^## /.test(block)) {
      const h = block.slice(3).trim();
      if (/^frequently asked questions$/i.test(h)) { inFaq = true; return; }
      inFaq = false; body.push({ h }); return;
    }
    if (inFaq) {
      if (/^### /.test(block)) {
        const lines = block.split('\n');
        q = { q: lines[0].slice(4).trim(), a: lines.slice(1).join(' ').trim() };
        faqs.push(q);
      } else if (q) q.a = (q.a ? q.a + ' ' : '') + block.replace(/\n/g, ' ');
      return;
    }
    const lines = block.split('\n');
    if (lines.every(l => /^- /.test(l))) body.push({ ul: lines.map(l => l.slice(2).trim()) });
    else if (lines.every(l => /^\d+\. /.test(l))) body.push({ ol: lines.map(l => l.replace(/^\d+\. /, '').trim()) });
    else if (lines.every(l => /^> ?/.test(l))) body.push({ quick: lines.map(l => l.replace(/^> ?/, '')).join(' ').trim() });
    else body.push({ p: lines.join(' ') });
  });
  const need = ['slug', 'published', 'title', 'metaDesc', 'summary', 'keyword', 'topic'];
  need.forEach(k => { if (!meta[k]) throw new Error(file + ': missing ' + k); });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.published)) throw new Error(file + ': published must be YYYY-MM-DD');
  return {
    slug: meta.slug, published: meta.published, updated: meta.updated || undefined,
    title: meta.title, seoTitle: meta.seoTitle || undefined, metaDesc: meta.metaDesc, summary: meta.summary,
    keyword: meta.keyword, topic: meta.topic, read: Math.max(3, Math.round(words / 220)), words, body, faqs, source: 'md'
  };
}

function loadMarkdownPosts(dir = DIR) {
  // Fail loudly if the folder is missing from a deploy (vercel.json includeFiles must list content/blog/**).
  if (!fs.existsSync(dir)) throw new Error('Blog content folder missing: ' + dir);
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort()
    .map(f => parseFile(fs.readFileSync(path.join(dir, f), 'utf8'), f));
}

// Escape text, then turn [label](/path) into links. Only site-relative links are allowed.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// keepLink(href) can return false to show a link as plain text (used for scheduled posts that are not live yet).
function inline(text, keepLink = () => true) {
  return esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((\/[a-z0-9\-\/#?=&;.]*)\)/gi, (all, label, href) => keepLink(href) ? '<a href="' + href + '">' + label + '</a>' : label);
}
const plain = text => String(text).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '$1');

module.exports = { loadMarkdownPosts, parseFile, inline, plain, DIR };
