# OMNQOR Technologies

Corporate website and digital ecosystem foundation for **OMNQOR Technologies**.

**THE CORE OF WHAT'S NEXT.**

## Stack

- Next.js (App Router) + TypeScript + React
- Tailwind CSS
- Three.js + React Three Fiber + Drei (immersive WebGL hero)
- GSAP ScrollTrigger (cinematic section reveals)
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

- `/` Home — full-bleed interactive 3D HexCore hero
- `/about` Company philosophy
- `/ecosystem` Network · Labs · Ventures · Systems
- `/build` Developer / collaborator application form
- `/contact` Business inquiry form
- `/careers` Culture + open roles (empty state when none)
- `/admin` Protected administrative dashboard

The homepage WebGL scene lazy-loads on capable devices, respects `prefers-reduced-motion`, and falls back to a CSS/SVG Core Aperture when WebGL is unavailable.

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

## Deployment (Vercel)

This project includes `vercel.json` and is ready for Vercel.

### Claim / connect

1. Import the Git repository in [Vercel](https://vercel.com/new), **or** claim a temporary preview deployment URL if one was shared with you.
2. Framework preset: **Next.js** (auto-detected).

### Environment variables

Set these in the Vercel project → Settings → Environment Variables:

| Variable | Required | Notes |
| --- | --- | --- |
| `SESSION_SECRET` | Yes (for admin) | `openssl rand -base64 48` |
| `ADMIN_EMAIL` | Yes (for admin) | Your admin login email |
| `ADMIN_PASSWORD_HASH` | Yes (for admin) | `node scripts/hash-password.mjs "your-password"` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Full site origin, e.g. `https://your-app.vercel.app` |
| `DATA_DIR` | Optional | Defaults to `/tmp/omnqor-data` on Vercel |
| Supabase / Resend vars | Optional | See `.env.example` |

Without Supabase, form/admin data uses an ephemeral `/tmp` store on serverless (fine for demos; connect Supabase for persistence).

### Deploy CLI

```bash
npx vercel
# production:
npx vercel --prod
```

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
