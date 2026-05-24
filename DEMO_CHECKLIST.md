Demo recording checklist

1) Preparation
- Ensure environment variables are set locally or in deployment (see `ENV_VARS.md` for required keys).
- Start the dev server: `npm run dev`.
- Open two browser windows: Admin and Client.
- Open terminal showing server logs.

2) Admin actions
- Login as Admin: `admin@example.com / admin123` on /login.
- Navigate to Admin dashboard (`/admin/dashboard`).
- Create a new invoice for `client1@example.com` with a distinguishable description (e.g., "DEMO Invoice X").
- Show the API request in DevTools (Network) or a terminal `curl` hitting `/api/invoices/create` with cookie header.

3) Client actions
- Logout (click logout) and login as `client1@example.com / client123`.
- Show that only the invoice created for `client1@example.com` is visible in `/client/dashboard`.
- Open the invoice detail and click "Download PDF". Show the browser starts a download.

4) Payment flow
- From the invoice detail, click "Pay" / simulate payment using Stripe test card `4242 4242 4242 4242` (expiry 12/34, CVC 123).
- After successful payment, open the backend terminal and show:
  - Webhook event received (if you configured a webhook endpoint) or the server logs handling payment success.
  - PDF generation log for the invoice (server prints a log when generating PDF).
  - Email send log (nodemailer send success) or view the sent message in your SMTP provider (Ethereal or logs).

5) Verify security
- From Postman or curl, attempt to call admin endpoint `/api/invoices` using only client credentials (cookie or Authorization header). The response must be 403 or 401.
- Attempt to call `/api/invoices/create` as a client; should be 403.

6) Wrap-up
- Stop the dev server and tidy logs.
- If video editing, retain a short clip showing the server logs and the successful `inv.pdf` being saved.

Notes
- For reproducible logs, use the `tools/download-test.js` script to automate login + PDF retrieval.
- If you use deployed environment variables (Render/Vercel), ensure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SMTP_USER`, `SMTP_PASSWORD`, and `NEXT_PUBLIC_APP_URL` are set securely.
