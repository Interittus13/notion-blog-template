# interittus13.in

Personal blog and portfolio site for **[Arpit Gupta](https://interittus13.in)** — DevOps, cloud infrastructure, and platform engineering notes.

This repository is the **production source** for [interittus13.in](https://interittus13.in). It is public for transparency and version history, but it is **not** a starter template or boilerplate for other projects. Configuration, analytics IDs, AdSense publisher data, and deployment targets are specific to this site.

## Live site

| | |
|---|---|
| **URL** | [https://interittus13.in](https://interittus13.in) |
| **Author** | Arpit Gupta |
| **Email** | [arpit.gupta.0121@gmail.com](mailto:arpit.gupta.0121@gmail.com) |

## What this repo contains

- **Blog app** (Next.js 15, App Router) — Notion-backed posts, engagement badges, Waline comments, GA4, consent-gated AdSense
- **Waline server** (`waline/`) — separate Vercel deployment with Supabase Postgres
- **Site-specific assets** — e.g. [`public/ads.txt`](public/ads.txt) with this site's AdSense publisher line (`pub-4955135768878204`)

Do not copy `ads.txt`, env values, or Vercel project settings into another domain without updating them for that property.

## Stack

- Next.js 15, React 18, Tailwind CSS v4
- Notion API (content CMS)
- Waline + Supabase (comments)
- Google Analytics 4 + Consent Mode v2
- Google AdSense (optional, consent-gated)
- PWA via `next-pwa` — installable on mobile home screen
- iOS-inspired UI — liquid glass surfaces, Framer Motion transitions, mobile bottom tab bar

## Local development

Requires private credentials (Notion, GA4, Waline, etc.). Secrets live in `.env.local` only — never commit them.

```bash
cp .env.example .env.local   # fill in your values for a local/staging setup
npm install
npm run dev
```

`.env.example` documents variable names; production values are set in the **blog** and **Waline** Vercel projects.

## Deployment

| Vercel project | Root directory | Domain |
|----------------|----------------|--------|
| Blog | `/` (repo root) | `interittus13.in` |
| Waline | `waline/` | separate `*.vercel.app` URL |

Production deploys from `main`. Feature work merges into `dev` first, then `main` after QA.

## AdSense (this site)

Publisher ID: `ca-pub-4955135768878204`

- [`public/ads.txt`](public/ads.txt) — committed for `interittus13.in`; verify at [interittus13.in/ads.txt](https://interittus13.in/ads.txt)
- Verification meta tag renders when `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set on the **blog** Vercel project
- Ads load only after cookie consent; slot IDs and `NEXT_PUBLIC_ENABLE_ADS=true` are set after AdSense account approval

## Comments (Waline)

Comments run on a **dedicated Waline Vercel project** connected to Supabase. The blog reads `NEXT_PUBLIC_WALINE_SERVER_URL` from its own env.

Production hardening on the Waline project:

| Variable | Purpose |
|----------|---------|
| `SITE_URL` | `https://interittus13.in` |
| `COMMENT_AUDIT` | `true` — comments require approval |
| `SECURE_DOMAINS` | `interittus13.in,<waline-host>.vercel.app` |
| `IPQPS` | Rate limit per IP |

`waline/index.cjs` uses the Supabase **session pooler** host when Vercel injects a direct `db.*.supabase.co` URL. See [`waline/`](waline/) and past deploy notes if `ENOTFOUND` appears.

## Analytics

GA4 property is configured for `interittus13.in`. Register `blog_slug` as an event-scoped custom dimension in GA4 Admin for per-post engagement reporting.

## Credits

Inspired by [MannyCooper/anzifan.com](https://github.com/MannyCooper/anzifan.com). MIT License — see [LICENSE](LICENSE).
