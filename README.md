# Ocre Services — Marrakech

Website + leader dashboard for a team of artisans and technicians working in the riads of Marrakech.

- **Public site** (`/`): services, portfolio of finished jobs, quote request form. Languages: FR · EN · AR (RTL) · ES.
- **Leader area** (`/admin`, password-protected): dashboard, jobs, weekly schedule & attendance, riads/clients with history, invoices (printable / PDF, MAD), team, incoming quote requests (WhatsApp links).

## Stack
Next.js 16 (App Router, server actions) · Tailwind CSS 4 · Neon Postgres (`@neondatabase/serverless`) · Vercel.

## Setup
1. Copy `.env.example` to `.env.local` and fill in the values.
2. `npm install`
3. `npm run db:init` (creates the tables)
4. `npm run dev`

On Vercel, set the same environment variables (`DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET`, optional `BRAND_*`).
