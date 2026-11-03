# OMNQOR Architecture

## Current release

Public marketing site + working application/contact flows + protected admin dashboard.

Persistence defaults to a file-backed store (`.data/store.json`) so the product runs without external credentials. The Postgres schema in `supabase/migrations` is the production target for Supabase.

## Future platform (Network)

Designed but not mocked in the UI:

- User registration / login (Supabase Auth)
- Developer profiles & skills
- Project creation, membership, applications
- Collaboration spaces, discussion boards, messaging
- Reputation / contribution tracking
- Notifications & moderation

Tables for these capabilities already exist in the migration SQL.

## Security model

- Admin role enforced server-side via signed HTTP-only JWT cookie (`SESSION_SECRET`)
- Middleware guards `/admin/*` (except login)
- Zod validation on client and server
- IP hashing for audit/spam context
- In-memory rate limiting on public and login endpoints
- Honeypot + lightweight spam heuristics on forms
- Security headers via `next.config.ts`
- Service-role keys never exposed to the client

## Email

Resend is integrated. If `RESEND_API_KEY` / `EMAIL_FROM` are missing, submissions still persist and success is based on storage confirmation only.
