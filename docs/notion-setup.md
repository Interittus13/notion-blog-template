# Notion database setup

This template expects a Notion **database** (not a plain page) for blog posts.

## 1. Create an integration

1. Go to [Notion Integrations](https://www.notion.so/my-integrations).
2. Create a new integration and copy the **Internal Integration Secret** → `NOTION_TOKEN`.

## 2. Create the posts database

Create a database with at least these properties:

| Property | Type | Notes |
|----------|------|-------|
| `title` | Title | Post title |
| `slug` | Text | URL slug (e.g. `hello-world`) |
| `summary` | Text | Short excerpt |
| `status` | Select | Use `Published` for public posts |
| `date` | Date | Publish date |
| `category` | Select | Single category |
| `tags` | Multi-select | Optional |
| `thumbnail` or `cover` | Files | Cover image |
| `SEO Title` | Text | Optional |
| `SEO Description` | Text | Optional |

Share the database with your integration (**⋯ → Connections → your integration**).

Copy the database ID from the URL:

```
https://www.notion.so/yourworkspace/DATABASE_ID?v=...
```

Set `NOTION_DATABASE_ID` in `.env.local`.

## 3. Optional projects database (`/me` page)

For portfolio projects on `/me`, create a second database and set `NOTION_PROJECT_DATABASE_ID`. If omitted, the projects section stays empty and static config in `src/config/me.ts` is still shown.

## 4. Publish workflow

Only posts with `status` = **Published** appear on the site (see `src/lib/apis/filterPosts.ts`).

## Troubleshooting

- **401 / 404 from Notion** — integration not connected to the database.
- **Empty site** — no posts marked Published, or wrong `NOTION_DATABASE_ID`.
- **Images not loading** — Notion file URLs expire; this template proxies covers via `/api/cover/[slug]`.
