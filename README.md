# Digonto Nexus — Company Website

Production Next.js 15 (App Router) codebase for Digonto Nexus — an AI software development company.
Built on the architecture defined in `ARCHITECTURE.md` (see project history / prior deliverable).

## Stack
Next.js 15 · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion · MongoDB Atlas · Mongoose ·
Auth.js v5 · React Hook Form · Zod · Cloudinary · Resend · next-themes · Lucide React

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in your own values
npm run seed                 # seeds MongoDB Atlas with demo content (12 portfolio projects,
                              # 6 case studies, 20 blog posts, 8 job postings, services, team, testimonials)
npm run dev
```

Open https://digonto-nexus-portfolio-leyq-g89agcay1-digonto-nexus.vercel.app/

## Environment Variables
See `.env.example` for the full list. At minimum you need `MONGODB_URI` to run the seed script and
any API route that reads/writes leads or applications. `RESEND_API_KEY` and `CLOUDINARY_*` are optional
for local development — email sends and uploads will simply fail gracefully if unset. `AUTH_SECRET` is
required before any `/admin` or `/client-portal` route is built out (Phase 2/3 — see roadmap).

## Content Model
Public pages currently render from typed seed data in `lib/data/*.ts` (matching the exact shape of the
Mongoose schemas in `lib/db/models/`). Fetchers in `lib/fetchers/*.ts` are written against the real
Mongoose models — swap their internals to query MongoDB directly (or run `npm run seed` and point the
fetchers at `connectDB()` + the models) once you're ready to manage content by database instead of by
committing to `lib/data/`. This was a deliberate Phase 1 choice (see architecture doc, §34 Roadmap):
launch on committed seed content, add the full Admin CMS in Phase 2 without any schema changes.

## Scripts
- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run a production build
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`
- `npm run seed` — seed MongoDB Atlas with demo content

## Project Structure
See the full architecture document for folder structure, database schema design, SEO strategy, and the
Phase 2–5 roadmap (Admin Dashboard/CMS, Client Portal, multi-tenant platform, AI-native features).

## Known Limitations / Next Steps
- `/admin` and `/client-portal` route groups are **not yet built** — this codebase ships with the
  Mongoose models, Auth.js role scaffolding, and `middleware.ts` route guards already in place for them
  (Phase 2/3 of the roadmap), but no UI yet.
- Resume upload in the careers application form submits a placeholder URL — wire up the Cloudinary
  signed-upload widget (`lib/cloudinary.ts#createSignedUploadParams`) for real file uploads.
- This project was authored in a sandboxed environment without package-registry network access, so
  `npm install` / `next build` have not been executed against it. Every file was written by hand and
  passed a TypeScript **syntax**-level parse check (no type or module-resolution errors were possible to
  run without installing dependencies) — run `npm install && npm run typecheck && npm run build` as your
  first step to confirm compilation in your own environment, and open an issue/fix forward for anything
  version-drift in the pinned dependencies surfaces.
