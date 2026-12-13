'use strict';
// Online fee payment.
//
// The site links to hosted Razorpay pages (razorpay.me handle or Payment Pages), so no API keys,
// card data or third-party scripts touch this server and the strict CSP stays unchanged.
//
// WHERE TO CHANGE THE LINKS: Admin > Settings > "Online fee payment (Razorpay)". They are stored in the
// settings table (defaults live in lib/db.js, DEFAULT_SETTINGS):
//   pay_url_default  used for any programme length that has no link of its own (seeded with the razorpay.me handle)
//   pay_url_3m       optional Razorpay Payment Page for the 3-month fee
//   pay_url_6m       optional Razorpay Payment Page for the 6-month fee
//
// UPGRADE PATH: to move to Razorpay Checkout.js plus the Orders API later, add a server route that creates the order
// and swap the href that views/pay.ejs builds from PAY.urlFor(...). Nothing else on the site needs to change.

const HOSTS = ['razorpay.me', 'pages.razorpay.com', 'rzp.io', 'razorpay.com'];
const MAX_LEN = 300;
const URL_ERROR = 'Paste a full https:// link from Razorpay (razorpay.me, pages.razorpay.com or rzp.io), or leave empty.';

// Returns the normalised link, or '' when the value is empty or not an https Razorpay link.
function cleanUrl(value) {
  const v = String(value == null ? '' : value).trim();
  if (!v || v.length > MAX_LEN) return '';
  let u;
  try { u = new URL(v); } catch (_) { return ''; }
  if (u.protocol !== 'https:' || u.username || u.password) return '';
  const host = u.hostname.toLowerCase();
  if (!HOSTS.some(h => host === h || host.endsWith('.' + h))) return '';
  return u.href;
}

// The razorpay.me handle has no fixed amount, so the student types it. Payment Pages carry the fee themselves.
function isOpenAmount(url) {
  try { return new URL(url).hostname.toLowerCase() === 'razorpay.me'; } catch (_) { return false; }
}

// Template helper: PAY.enabled, PAY.urlFor(months), PAY.openAmount(months). months is 3 or 6.
function view(settings = {}) {
  const fallback = cleanUrl(settings.pay_url_default);
  const urlFor = months => cleanUrl(settings['pay_url_' + months + 'm']) || fallback;
  return {
    enabled: Boolean(fallback || cleanUrl(settings.pay_url_3m) || cleanUrl(settings.pay_url_6m)),
    urlFor,
    openAmount: months => { const u = urlFor(months); return Boolean(u) && isOpenAmount(u); }
  };
}

module.exports = { cleanUrl, isOpenAmount, view, URL_ERROR, HOSTS };
