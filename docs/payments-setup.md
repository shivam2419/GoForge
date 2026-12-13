# Fee payment: setup guide

## What was built

- **/pay**: fee cards (one per programme length, fees read from Admin > Settings), how it works, trust points, refund and terms links.
- Entry points: programme pages (hero link plus a "Pay fee securely" button on each fee card), header menu (Careers & Training > Pay fees), footer, /internship apply section, application thank-you page, sitemap.
- Policy pages already on the site: /privacy, /terms, /refund, /contact. Terms and Privacy got short additions about online fee payment and delivery of training (for Rohit's review).

## The one place the links live

**Admin > Settings > Online fee payment (Razorpay)** (database settings, so no deploy and no environment variable is needed):

| Setting | What to paste |
| --- | --- |
| Default payment link | Used when a length has no link of its own. Currently `https://razorpay.me/@goforgedigital`. |
| 3-month Payment Page link | The Payment Page for the 3-month fee. |
| 6-month Payment Page link | The Payment Page for the 6-month fee. |

Only `https://` links on razorpay.me, pages.razorpay.com, rzp.io or razorpay.com are accepted. Leaving a length empty falls back to the default link.

## What to create in the Razorpay dashboard

Dashboard > **Payment Pages** > **Create Payment Page** (use Live Mode). Make two pages. Use the fees currently shown on the site (Admin > Settings > Programme fees & labels; defaults are 2,999 and 4,999).

**Page 1: 3-month**
- Title: `GoForge Digital: 3-Month Programme Fee`
- Description: one or two lines about the programme, plus links to https://goforgedigital.com/refund and https://goforgedigital.com/terms, support phone and email.
- Price field: type **Fixed amount**, label `Programme fee`, amount = the 3-month fee on the site (default ₹2,999).
- Customer fields: Name, Email, Phone (required), plus custom fields: `College` (single line), `Programme` (dropdown with the exact programme names from Admin > Programmes), `Preferred schedule` (dropdown: Weekday, Weekend).
- Page Settings: custom URL suffix `goforge-3-month`, logo, brand colour, success message "Thank you. Your receipt is on its way. Our team will confirm your seat by phone or WhatsApp."
- Publish, copy the link and paste it into **3-month Payment Page link**.

**Page 2: 6-month**
- Same as above with title `GoForge Digital: 6-Month Programme Fee`, amount = the 6-month fee (default ₹4,999), suffix `goforge-6-month`.
- Paste the link into **6-month Payment Page link**.

Before sharing widely, make a ₹1 test through the live link (or a test page) and check that the payee shows as **GoForge Digital**.

## Interim behaviour (razorpay.me handle)

The handle has no fixed amount, so /pay shows the fee to type on the Razorpay page. Once the two Payment Pages are pasted in, the hint changes automatically to "fee already filled in".

## Upgrade path

1. **Now**: hosted Payment Pages (above).
2. **Optional**: per-programme pages. Add a setting per programme and extend `PAY.urlFor` in `lib/payments.js`.
3. **Checkout.js + Orders API** (needs Razorpay API keys, which are not in the repo):
   - Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Vercel environment variables (never commit them).
   - Add a server route that creates an order for the chosen programme length (amount from the site fee settings) and a webhook route that verifies `X-Razorpay-Signature`, then stores the payment in a Turso table.
   - Allow Razorpay's checkout script and frame hosts in the CSP in `server.js` (script-src and frame-src); check Razorpay's current CSP guidance for the exact host list.
   - Replace the href in `views/pay.ejs` with a button that opens Checkout.
