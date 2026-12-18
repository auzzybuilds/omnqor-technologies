# OMNQOR Technologies

[![CI](https://github.com/auzzybuilds/omnqor-technologies/actions/workflows/ci.yml/badge.svg)](https://github.com/auzzybuilds/omnqor-technologies/actions/workflows/ci.yml)

Corporate website for **OMNQOR** — a next-generation software and AI company.

**The Core of What’s Next.**

## Stack

- Next.js (App Router) + TypeScript + React
- Tailwind CSS
- Three.js + React Three Fiber + Drei (interactive neural-core hero)
- GSAP ScrollTrigger (section reveals)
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

Dev server defaults to port **3456**:

```bash
npm run dev
```

Open <http://localhost:3456>.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Vitest suite |

## Site map

- `/` — Immersive neural-core hero + Technology, Solutions, Vision, About, Contact
- `/about` — Company philosophy
- `/contact` — Project inquiry form
- `/careers` — Open roles (empty state when none)
- `/admin` — Protected administrative dashboard

Legacy `/ecosystem` and `/build` redirect into the new structure.

The homepage WebGL scene lazy-loads on capable devices, respects `prefers-reduced-motion`, and falls back to a CSS/SVG Core Aperture when WebGL is unavailable. Official logo artwork in `/public/brand` is never redrawn or replaced.

## Environment variables

See `.env.example`. Required for admin login:

- `SESSION_SECRET` (≥ 32 characters)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH` (bcrypt)

Optional:

- Supabase URL / anon key / service role / `DATABASE_URL`
- `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_TO_EMAIL`
- `NEXT_PUBLIC_SITE_URL` — public HTTPS origin for Open Graph / sitemap (do not leave as localhost when sharing)

Forms work without Resend or Supabase. Success is returned only after the backend confirms storage.

## Database

SQL migrations live in `supabase/migrations/`.

1. Create a Supabase project
2. Apply migrations
3. Set environment variables

Local development can use the file store under `.data/` without Postgres.

## License

MIT © 2026 Auzzy. See [LICENSE](LICENSE).
