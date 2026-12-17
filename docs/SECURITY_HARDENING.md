# Security hardening (December 2026)

This repository is public. Do not add keys, webhook URLs or details of open security issues to this file, to pull requests or to issues.

## What changed

| Area | Change | Where |
|---|---|---|
| Public forms | Origin check, hidden bot-trap field, validation before anything is saved or emailed, limit per IP | `lib/formGuard.mjs`, `api/webhooks/*`, `api/send-email.ts` |
| Uploads | File type checked from content, safe file names, at most 5 photos per section | `lib/uploads.mjs` |
| Emails | Consultant value escaped, subject lines cleaned | `lib/processLead.mjs`, `lib/processCreditApplication.mjs` |
| Staff API | Key accepted only in the `x-cmc-api-key` header; refused if no key is configured | `lib/apiAuth.mjs` |
| Google Sheet and CSV | URL read from the environment, optional shared secret, formulas neutralised | `lib/sheetSync.mjs` |
| Browser headers | Security headers and Content-Security-Policy applied to every route | `vercel.json` |
| Privacy | Names and emails removed from sheet-sync logs, credit forms masked in Clarity, Clarity not loaded when a visit starts on the credit page | `lib/sheetSync.mjs`, `index.html` |
| Errors | Generic messages returned to callers | `api/*` |
| Build | Build fails if a `VITE_*` variable holds a server-only Supabase key | `vite.config.ts` |
| Packages | Non-breaking `npm audit fix` | `package-lock.json` |
| Database | Migration limiting content and image writes to staff | `database-migration-staff-only-writes.sql` |

### Limits per IP

| Form | Limit |
|---|---|
| Contact | 20 per 10 minutes |
| Credit application | 10 per hour |
| Trade-in | 10 per hour |
| `api/send-email` | 5 per 10 minutes |

Credit application records now include the sender's IP address, which the limit relies on. If the database lookup fails, the shared limit is skipped so that customers are not blocked.

## Required before deploying

Set these in Vercel:

| Variable | Value |
|---|---|
| `VITE_SUPABASE_ANON_KEY` | Supabase **public** (anon or publishable) key. The build fails with a server-only key. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase **secret** key. Server only, never with a `VITE_` prefix. |
| `CMC_API_KEY` | Long random value, for example from `openssl rand -hex 32` |
| `GOOGLE_SHEET_WEBHOOK_URL` | Apps Script URL. Without it, sheet sync is off; leads are still saved and emailed. |
| `GOOGLE_SHEET_WEBHOOK_SECRET` | Same value as `WEBHOOK_SECRET` in the Apps Script |

The sheet setup is described in [GOOGLE_SHEET_SETUP.md](GOOGLE_SHEET_SETUP.md).

Run `database-migration-staff-only-writes.sql` in the Supabase SQL Editor. It has not been run against any database yet. First check that every staff login email is listed in `admin_users`, with the same capitalisation, or that person will lose edit access.

## Behaviour changes

- `?key=` in API URLs no longer works. Send the `x-cmc-api-key` header.
- Sheet sync needs `GOOGLE_SHEET_WEBHOOK_URL`; there is no built-in default.
- The local dev server listens on localhost only.

## Check after deploying

- [ ] Submit every form: contact, trade-in with photos, personal credit, business credit, event popup
- [ ] Confirm the email, the database record and the sheet row for each
- [ ] Sign in to the admin, edit a vehicle and upload an image
- [ ] Confirm the security headers appear on `/` and `/credit-application`
- [ ] Confirm analytics still records visits

## Remaining work

- `react-router` and `zod` need major version upgrades; `xlsx` has no fixed release on npm.
- The Content-Security-Policy still allows inline scripts.
- The `redirects` block in `vercel.json` does not take effect alongside `routes`.
