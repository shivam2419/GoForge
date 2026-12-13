'use strict';
// Run with: npm run test:payments (no browser or database needed)
const assert = require('assert');
const { cleanUrl, isOpenAmount, view } = require('../lib/payments');

assert.strictEqual(cleanUrl('https://razorpay.me/@goforgedigital'), 'https://razorpay.me/@goforgedigital');
assert.strictEqual(cleanUrl('  https://pages.razorpay.com/goforge-6-month  '), 'https://pages.razorpay.com/goforge-6-month');
assert.strictEqual(cleanUrl('https://rzp.io/l/abc123'), 'https://rzp.io/l/abc123');
assert.strictEqual(cleanUrl(''), '');
assert.strictEqual(cleanUrl(undefined), '');
assert.strictEqual(cleanUrl('http://razorpay.me/@goforgedigital'), '', 'http is rejected');
assert.strictEqual(cleanUrl('https://evil.example/razorpay.me'), '', 'other hosts are rejected');
assert.strictEqual(cleanUrl('https://razorpay.me.evil.example/@x'), '', 'look-alike hosts are rejected');
assert.strictEqual(cleanUrl('https://user:pw@razorpay.me/@x'), '', 'credentials are rejected');
assert.strictEqual(cleanUrl('javascript:alert(1)'), '');
assert.strictEqual(cleanUrl('https://razorpay.me/' + 'a'.repeat(400)), '', 'very long values are rejected');

assert.strictEqual(isOpenAmount('https://razorpay.me/@goforgedigital'), true);
assert.strictEqual(isOpenAmount('https://pages.razorpay.com/x'), false);

const handle = 'https://razorpay.me/@goforgedigital';
let v = view({ pay_url_default: handle, pay_url_3m: '', pay_url_6m: '' });
assert.strictEqual(v.enabled, true);
assert.strictEqual(v.urlFor(3), handle);
assert.strictEqual(v.urlFor(6), handle);
assert.strictEqual(v.openAmount(6), true);

v = view({ pay_url_default: handle, pay_url_6m: 'https://pages.razorpay.com/goforge-6-month' });
assert.strictEqual(v.urlFor(3), handle);
assert.strictEqual(v.urlFor(6), 'https://pages.razorpay.com/goforge-6-month');
assert.strictEqual(v.openAmount(6), false);

v = view({ pay_url_default: '', pay_url_3m: '', pay_url_6m: '' });
assert.strictEqual(v.enabled, false);
assert.strictEqual(v.urlFor(3), '');
assert.strictEqual(v.openAmount(3), false);
assert.strictEqual(view().enabled, false);

console.log('payments: all checks passed');
