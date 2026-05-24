AI Assistance Transparency

Overview
- I used AI (ChatGPT) to help refactor PDF generation (migrate from `pdfkit` to `pdf-lib`) and to draft code snippets for robust error handling and request authentication helpers.

What AI helped with
- Converting stream-based `pdfkit` usage (which attempted to load local AFM font files) to `pdf-lib` embedded-standard-fonts to avoid runtime font file resolution problems in Next.js server bundles.
- Writing a helper `getAuthFromRequest(request)` to consistently extract JWT tokens from cookies or an `Authorization: Bearer` header across API routes.
- Improving client-side error parsing and showing server `detail` for easier debugging during development.

Key prompts used (examples)
- "Generate a Next.js server-side function that creates a simple invoice PDF using pdf-lib's StandardFonts. Return a Buffer." 
- "Write a helper that extracts a JWT either from cookie header or Authorization Bearer header and verifies it with existing `verifyAuthToken`." 
- "Add defensive error handling to the invoice PDF route so PDF generation errors return JSON with a stack trace during development." 

How I validated AI output
- Ran the dev server locally and executed an automated test script (`tools/download-test.js`) that logs in and requests the invoice PDF. Confirmed `inv.pdf` was created and server returned HTTP 200.
- Checked server logs for previous font file ENOENT errors and ensured they are resolved.

Notes & safeguards
- All generated code was reviewed and adjusted to follow project conventions and to avoid leaking secrets into logs (only development stack traces are returned in responses; remove or sanitize before production).
- If you accept these changes for production, remove verbose stack traces returned by the API and rely on structured server logging.

Files touched by AI-assisted edits
- `lib/pdf.ts` (migrated to `pdf-lib`)
- `lib/email.ts` (receipt PDF generator migrated to `pdf-lib`)
- `app/api/invoices/[id]/pdf/route.ts` (error handling)
- `app/client/invoices/[id]/page.tsx` (client error display)
- `lib/auth.ts` (added `getAuthFromRequest` helper)

If you'd like, I can add a `PROMPTS_USED.md` with exact prompt texts and timestamps for completeness.
