# Next.js + Notion Blog Template

A **starter template** for deploying your own Notion-powered blog with Next.js 15, Giscus comments, dark mode, SEO, RSS, and an optional `/me` portfolio page.

Use the **Use this template** button on GitHub, or fork and clone this repository.

## Features

| Included | Intentionally omitted |
|----------|----------------------|
| Notion CMS (posts, tags, categories) | Google AdSense / ads |
| Giscus comments (GitHub Discussions) | Waline + Postgres server |
| Dark mode, RSS, sitemap, JSON-LD | Server-side GA4 / engagement badges |
| Generic `/me` about + projects page | PWA / install prompt |
| Infinite-scroll post feed | Cookie consent banner |

Advanced features (analytics, self-hosted comments, ads) are left for you to add on your own fork.

## Quick start

### 1. Use the template

Create a new repository from this template on GitHub.

### 2. Notion setup

See [docs/notion-setup.md](docs/notion-setup.md) for database properties and integration steps.

### 3. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NOTION_TOKEN` | Yes | Notion integration secret |
| `NOTION_DATABASE_ID` | Yes | Posts database ID |
| `NEXT_PUBLIC_SITE_URL` | Yes | Production URL (e.g. `https://myblog.dev`) |
| `NEXT_PUBLIC_GISCUS_REPO` | For comments | `owner/repo` with Discussions enabled |
| `NEXT_PUBLIC_GISCUS_REPO_ID` | For comments | From [giscus.app](https://giscus.app) |
| `NEXT_PUBLIC_GISCUS_CATEGORY` | For comments | Discussion category name |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | For comments | Category ID from giscus.app |
| `NOTION_PROJECT_DATABASE_ID` | Optional | Projects for `/me` page |

### 4. Customize site config

Edit these files with your name, links, and copy:

- [`src/config/site.ts`](src/config/site.ts) — site name, URL, author, social links
- [`src/config/me.ts`](src/config/me.ts) — about page content
- [`public/static/images/`](public/static/images/) — replace `og.png` and `portrait.png`

### 5. Giscus setup

1. Enable **GitHub Discussions** on your repository.
2. Install the [Giscus GitHub App](https://github.com/apps/giscus) for that repo.
3. Open [giscus.app](https://giscus.app), enter your repo, and copy the configuration values into `.env.local`.
4. Redeploy after setting env vars on Vercel.

### 6. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 7. Deploy to Vercel

1. Import the repository on [Vercel](https://vercel.com).
2. Add all env vars from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
4. Update [`public/robots.txt`](public/robots.txt) with your `Host` and `Sitemap` lines after the first deploy.

## Project structure

```
src/
  app/           # Next.js App Router pages
  components/    # UI, post renderer, Giscus
  config/        # site.ts, me.ts, blog.ts
  lib/notion/    # Notion API client
  lib/apis/      # Post fetching pipeline
```

## Syncing from upstream

This template is periodically updated from a private production blog. See [SYNC.md](SYNC.md) for the maintainer workflow and [TEMPLATE_CHANGELOG.md](TEMPLATE_CHANGELOG.md) for release notes.

## Credits

Inspired by [MannyCooper/anzifan.com](https://github.com/MannyCooper/anzifan.com). MIT License — see [LICENSE](LICENSE).
