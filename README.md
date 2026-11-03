# OMNQOR Technologies

Corporate website and digital ecosystem foundation for **OMNQOR Technologies**.

**THE CORE OF WHAT'S NEXT.**

## Stack

- Next.js (App Router) + TypeScript + React
- Tailwind CSS
- Zod + React Hook Form
- File-backed local store for zero-config development
- PostgreSQL schema + RLS migrations for Supabase
- Jose signed admin sessions
- Resend (optional transactional email)
- Vitest

## Quick start

```bash
npm install
cp .env.example .env.local
# Generate a session secret
openssl rand -base64 48
# Generate an admin password hash
node scripts/hash-password.mjs "your-strong-password"
# Put both values into .env.local along with ADMIN_EMAIL
npm run dev
```

Dev server defaults:

```bash
npm run dev -- --port 3456
```

Open [http://localhost:3456](http://localhost:3456).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Vitest suite |

## Pages

- `/` Home
- `/about` Company philosophy
- `/ecosystem` Network · Labs · Ventures · Systems
- `/projects` Public project showcase (honest empty/concept states)
- `/build` Developer / collaborator application form
- `/contact` Business inquiry form
- `/careers` Culture + open roles (empty state when none)
- `/admin` Protected administrative dashboard

## Environment variables

See `.env.example`. Required for admin login:

- `SESSION_SECRET` (≥ 32 characters)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH` (bcrypt)

Optional:

- Supabase URL / anon key / service role / `DATABASE_URL`
- `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_TO_EMAIL`

Forms work without Resend or Supabase. Success is returned only after the backend confirms storage.

## Database

SQL migrations live in `supabase/migrations/`.

1. Create a Supabase project
2. Run `001_initial_schema.sql` then `002_rls_hardening.sql` in the SQL editor (or via Supabase CLI)
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and keep `SUPABASE_SERVICE_ROLE_KEY` server-only

Until Supabase is connected, the app uses `.data/store.json`.

## Deployment

1. Set all production environment variables in your host (Vercel, Fly, etc.)
2. Apply Supabase migrations
3. Build with `npm run build`
4. Start with `npm run start` (or platform defaults)
5. Confirm `NEXT_PUBLIC_SITE_URL` matches the deployed origin

## Brand

Official logo artwork: `public/brand/omnqor-logo.jpg`  
App-icon mark: `public/brand/omnqor-mark.svg`

## Security notes

- Never commit `.env.local` or service-role keys
- Admin authorization is server-side only
- Public `/admin` routes are middleware-protected
- Rate limiting and honeypot fields protect forms

## Documentation

- `docs/ARCHITECTURE.md` — system design and future Network platform surface
