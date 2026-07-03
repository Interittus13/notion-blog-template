# Notion database setup

This template expects a Notion **database** (not a plain page) for blog posts.

## 1. Create an integration

1. Go to [Notion Integrations](https://www.notion.so/my-integrations).
2. Create a new integration and copy the **Internal Integration Secret** → `NOTION_TOKEN`.

## 2. Set up the posts database

Choose **Option A** (duplicate) or **Option B** (manual).

### Option A — Duplicate the Notion database (recommended)

1. Open the [Notion blog database template](https://meadow-skink-aaf.notion.site/38759d613101809fb1b7c0ea1915e361?v=38759d613101807aab72000c3b852919&source=copy_link) in your browser.

2. Click **Duplicate** in the top-right corner to copy the database into your workspace.

3. Open the duplicated database from your Notion sidebar.

4. Connect your integration: **⋯ → Connections → your integration**.

5. Copy the database ID from **your duplicated database** URL (not the public template link):

   ```
   https://www.notion.so/yourworkspace/DATABASE_ID?v=...
   ```

   Use only the `DATABASE_ID` segment (32 characters). Set it as `NOTION_DATABASE_ID` in `.env.local`.

6. Customize the sample posts — set `status` to **Public** to publish, and add your name to the `author` select options.

### Option B — Create the database manually

Create a database with these properties:

| Property | Type | Required | Notes |
|----------|------|----------|-------|
| `title` | Title | Yes | Post title |
| `slug` | Text | Yes | URL slug (e.g. `hello-world`) |
| `summary` | Text | Recommended | Short excerpt for cards and SEO |
| `status` | Select | Yes | Use `Public` for published posts |
| `date` | Date | Recommended | Publish date (falls back to created time) |
| `author` | Select | Recommended | Post author (falls back to `site.ts` default) |
| `category` | Select | Optional | Single category |
| `tags` | Multi-select | Optional | Post tags |
| `thumbnail` | Files | Optional | Cover image (page cover is used as fallback) |

Share the database with your integration (**⋯ → Connections → your integration**).

Copy the database ID from the URL and set `NOTION_DATABASE_ID` in `.env.local`.

Portfolio projects on `/me` are configured in [`src/config/projects.ts`](../src/config/projects.ts), not in Notion.

## 3. Publish workflow

Only posts with `status` = **Public** appear on the site (see `src/lib/apis/filterPosts.ts`).

Set the `author` field on each post, or leave it empty to use the default author from [`src/config/site.ts`](../src/config/site.ts).

## Troubleshooting

- **401 / 404 from Notion** — integration not connected to the database.
- **Empty site** — no posts marked `Public`, or wrong `NOTION_DATABASE_ID`.
- **Images not loading** — Notion file URLs expire; this template proxies covers via `/api/cover/[slug]`.
- **Posts not updating** — adjust `revalidate` in page routes or redeploy; cached pages refresh on the interval you set.
