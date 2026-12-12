# Siddhant Writes Notes — starter website

A black-and-gold Next.js starter for a handwritten study-notes service.

## Important status

This is a **starter project**, not a deployed or production-ready payment system. The public landing page and design shell are implemented. Login, order persistence, admin permissions, private file delivery and Razorpay payment routes intentionally return placeholders until configured and security-tested. Do not accept real payments or upload student documents until those steps are complete.

## Run locally

1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Run `npm run dev` and open `http://localhost:3000`.

## Configure backend

1. Create a Supabase project and configure email authentication.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Add the Supabase URL and anon key to `.env.local`.
4. Implement server-side Supabase session handling, profile creation, role checks and the order API.
5. Create a **private** Storage bucket for final PDFs. Use signed URLs and verify order ownership/admin role before every upload or download.
6. Restrict admin role assignment to a trusted server-side process. Never let users choose their own role.

## Configure payments

Razorpay integration requires an eligible account holder and KYC/bank verification. Have a parent/guardian or legally eligible business owner handle account setup if needed. Add credentials only as server environment variables. Implement:
- server-side price calculation (₹5 × approved page count, in paise);
- Razorpay order creation on the server;
- signature verification on the server;
- webhook verification and idempotent payment updates;
- refunds/cancellation handling and clear receipts.

Never commit `.env.local`, API secrets, service-role keys or payment credentials to source control. Never trust a payment success screen in the browser.

## Admin and student access

Recommended roles:
- `student`: create an order, view only their own orders, download only their own completed files.
- `admin`: review all orders, approve/reject, update status, upload completed PDF, confirm refunds.

All role checks must run on the server, not just by hiding buttons in the browser.

## Hosting and domain

Deploy the Next.js project to a supported host such as Vercel, connect the Git repository, add environment variables, and then connect the domain after registering it through a domain registrar. Domain registration, hosting, payment gateway approval and email setup are separate services and are not completed by this starter ZIP.

## Before launch checklist

- [ ] Confirm business/service policies, delivery estimates and refund policy.
- [ ] Add contact email/WhatsApp details and privacy notice.
- [ ] Use guardian/eligible adult support for domain, hosting and payment accounts where required.
- [ ] Complete authentication, admin authorization, database and private file storage.
- [ ] Complete payment signature/webhook verification.
- [ ] Test access isolation between two student accounts.
- [ ] Add backups, rate limits, spam protection and error monitoring.
- [ ] Review student data privacy and applicable Indian laws with a responsible adult/professional.
