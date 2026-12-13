# Fee payment: research and decision (internal)

Internal note for Rohit. It names other training brands, so it must never be copied onto a public page of goforgedigital.com.
Research date: 13 Dec 2026. Sources are public marketing, policy and docs pages only; no logged-in checkout was opened, so details inside paid checkouts are not known.

## 1. What comparable brands do

| Brand | How a student gets from interest to payment | What was observed |
| --- | --- | --- |
| Internshala Trainings | Course page, then its own checkout | Rating and enrolled count on the course page, NSDC/Skill India certificate shown as a trust signal, payment FAQ (failed payment, double debit, "paid but not unlocked", offline NEFT option), help centre. Refund policy page says certification purchases are final. |
| Unstop | Course page, then its own checkout | Certificate details, FAQs on payment modes and "paid but cannot access". |
| Unified Mentor | Programme page, then a hosted Razorpay Payment Page (`pages.razorpay.com/...`) | Short form: full name, email, phone, occupation, preferred internship, preferred batch, then the fee. Separate Terms and Internship Terms pages. |
| InLighnX | Site, then a hosted Razorpay Payment Page | Same pattern: name, email, phone, preferred internship, registration fee. |
| Apna College | Course page, then a hosted payment form (Cashfree) | Fee shown on the form with a "GST included" note, email and phone fields, a support email, and a refund page (strict no-refund). |
| Coding Ninjas | Course page, enquiry or counsellor, then checkout | Published refund PDF (7-day window from batch start), EMI shown. |
| Scaler | Apply, screening and counselling first, then payment | High-ticket, selection based; "no-cost EMI" messaging. |
| Unsaid Talks | Call-led: form, call, then confirm seat | Heavy social proof; "book your seat" language rather than "buy". |
| NextLeap | Counselling-led application | Page content was thin when fetched; not verified in detail. |

Patterns that matter for GoForge:

1. Short, low-ticket programmes (Unified Mentor, InLighnX, Apna) all use a **hosted payment page with 4 to 7 fields**. High-ticket programmes use counselling first. GoForge's fee (about 3 to 5 thousand rupees) sits in the first group.
2. Trust signals that repeat: fee shown as the full amount with a tax note, a refund policy linked next to the button, a receipt, a support phone/email, certificate verification, and a payment-problem FAQ.
3. Many brands publish a strict no-refund policy. GoForge already has a fair written refund policy (/refund), so it is a real differentiator and is shown right beside the Pay buttons.
4. CTA wording: "Enroll now", "Apply now", "Book your seat". The new page uses "Pay your fee, reserve your seat" and keeps Apply and Free demo as the softer paths for students who are not ready.

## 2. Razorpay options compared

| Option | Needs keys or code? | Fixed fee per course | Collects name, phone, course | Works today | Notes |
| --- | --- | --- | --- | --- | --- |
| razorpay.me handle | No | No, the student types the amount | Limited | Yes (live now) | Good interim link; amount typing is the only risk. |
| Payment Links | No | Yes, per link | Per link | Yes | One link per student (made from the dashboard or API). Good for follow-ups, not for a public button. |
| **Payment Pages** | No | **Yes** | **Yes: custom fields, dropdowns, branding, own URL suffix, receipts** | **Yes (needs a few minutes in the dashboard)** | Pre-fill by URL (amount, email, phone, field names) is supported later. |
| Payment Button | No keys, but the embed is a script plus a form | Yes | Yes | Yes, but the site's strict CSP (script-src, form-action) would have to be loosened | The hyperlink style simply opens a hosted page, which is the same as a Payment Page. |
| Checkout.js + Orders API | Yes: Key ID, Key Secret, webhooks | Yes (set server side) | Whatever we build | Not until keys exist | Best long-term (order tracking, auto-confirm), needs server code, a payments table, signature checks and CSP changes. |

## 3. Decision

1. Use **hosted Razorpay Payment Pages**, one per programme length (3-month and 6-month, because the site prices by length, not by course). The student picks the programme on the page through a dropdown.
2. Build a first-party **/pay** page with fee cards, steps, refund and contact links and the trust points. Programme pages, the header menu, the footer, /internship and the application thank-you page all lead to it.
3. Ship **today** with the **razorpay.me handle** as the default target (the page tells the student which amount to type). Swap in Payment Page links from **Admin > Settings > Online fee payment** with no deploy.
4. Links are plain `https://` navigation to an allow-listed Razorpay host, so there are no keys in the repo, no new scripts and no CSP change.
5. Upgrade later without redesign: the single seam is `lib/payments.js` plus the href in `views/pay.ejs`. Checkout.js + Orders API replaces that href with a server route when keys exist (see docs/payments-setup.md).

## 4. Notes for review

- The live code prices programmes at the fee settings (defaults 2,999 for 3 months and 4,999 for 6 months, batch starting 8 Jan 2027, registration closing 5 Jan 2027). If the new weekend course plan (Cohort 1, 9 Jan 2027) is meant to replace this, update Admin > Settings and the programme pages first; /pay follows those settings automatically.
- The trust points were written to match what already exists on the site (Udyam badge, certificate verification, refund policy, office address). No ratings, counts or testimonials were added.
