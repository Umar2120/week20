Required environment variables

- STRIPE_SECRET_KEY: Your Stripe secret key (starts with sk_test_... for test mode).
- STRIPE_WEBHOOK_SECRET: Stripe webhook signing secret (configure when creating webhook endpoint).
- NEXT_PUBLIC_APP_URL: Public URL of the app (e.g., https://your-app.example.com or http://localhost:3000 for local testing).
- SMTP_HOST: SMTP server host for nodemailer (or leave unset to use Ethereal by default in dev).
- SMTP_PORT: SMTP server port (587 for TLS, 465 for SSL).
- SMTP_USER: SMTP username (app password or user).
- SMTP_PASSWORD: SMTP password (app password).
- AUTH_SECRET: Optional JWT secret to sign auth tokens (defaults to a dev value in code if not provided; change for production).

Deployment instructions
- Vercel: Go to Project Settings → Environment Variables, add the keys above for the appropriate environment (Preview/Production).
- Render: In your service dashboard, add Environment → Secret for each key.

Security notes
- Never commit secrets into the repository. Use the platform's secure environment variable storage.
- For webhooks, set `STRIPE_WEBHOOK_SECRET` on the deployment and verify signatures server-side before trusting payloads.
- Rotate keys if they are ever exposed.
