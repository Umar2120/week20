# Fortress Billing Portal

A secure Next.js billing portal with strict role-based access control for Admin and Client users.

## Features

- Admin dashboard with all invoices, revenue totals, and invoice creation.
- Client dashboard with only the client's own invoices.
- Route guards that redirect unauthorized access to `/forbidden`.
- Stripe Checkout integration for instant invoice payment.
- Automated PDF receipt email sent after successful payment.

## Demo accounts

- Admin: `admin@example.com` / `admin123`
- Client: `client1@example.com` / `client123`

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add environment variables in `.env.local`:

   ```env
   AUTH_SECRET=your-secret-key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   STRIPE_SECRET_KEY=sk_test_...
   SMTP_HOST=smtp.example.com
   SMTP_PORT=587
   SMTP_USER=you@example.com
   SMTP_PASSWORD=your-password
   ```

3. Run the app:

   ```bash
   npm run dev
   ```

## Notes

- The application is intentionally built as a demo with in-memory invoice storage.
- For production, replace the in-memory store with a database and use a secure email service.
