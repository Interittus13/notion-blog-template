# Next.js + Notion Blog Template

Next.js blog using Notion as a Content Management System (CMS). Write posts in Notion, deploy with Vercel.

## Features

**Writing posts using Notion**

- No need to commit to GitHub for every new post.
- Posts edited in Notion are reflected on your site after revalidation.

**SEO friendly**

- RSS feed, sitemap, and JSON-LD structured data.
- Cover images proxied so Notion signed URLs do not break.

**Customisable through config**

- Site profile and default author in `[src/config/site.ts](src/config/site.ts)`.
- Per-post `author` from the Notion `author` property (Select).
- Social links in `[src/config/links.ts](src/config/links.ts)`; about page and bento overview in `[src/config/me.ts](src/config/me.ts)`.
- Optional `/me` portfolio page with static project config in `[src/config/projects.ts](src/config/projects.ts)`.
- Giscus comments via GitHub Discussions.
- Optional Google Analytics (GA4) with client-side pageview tracking, and Google Search Console verification.

**Built for reading**

- Dark mode, infinite-scroll feed, archive, tags, and categories.



## Getting started



### 1. Use this template

Click **Use this template** on GitHub, or fork and clone the repository.

### 2. Set up Notion

You can **duplicate the ready-made database** (fastest) or **create one manually** — see [docs/notion-setup.md](docs/notion-setup.md).

1. Create a [Notion integration](https://www.notion.so/my-integrations) and copy the **Internal Integration Secret** → `NOTION_TOKEN`.
2. Set up the posts database using one of the options below.
3. Connect the database to your integration (**⋯ → Connections → your integration**).
4. Copy the **database ID** from the Notion URL and set `NOTION_DATABASE_ID` in `.env.local`.
  After duplicating, open **your copy** in Notion — do not use the ID from the public template link. Copy the 32-character segment from your workspace URL:
   Example: `NOTION_DATABASE_ID=a1b2c3d4e5f6789012345678abcdef01`

**Duplicate the Notion database (recommended)**

1. Prepare a [Notion](https://notion.so) account.
2. Open the [Notion blog database template](https://meadow-skink-aaf.notion.site/38759d613101809fb1b7c0ea1915e361?v=38759d613101807aab72000c3b852919&source=copy_link) and click **Duplicate** (top-right) to copy it into your workspace.
3. The database appears in your Notion sidebar — open it and review the sample posts.
4. Under **⋯ → Connections**, add the integration you created in step 1.
5. Open your duplicated database in the Notion app and copy the database ID from the URL (see step 4 in the overview above).
6. Update the `author` select options and default post fields to match your site (see `[src/config/site.ts](src/config/site.ts)`).

**Create the database manually**

Create a new Notion database with the properties listed in [Notion database properties](#notion-database-properties) below, then connect your integration and copy the database ID as described above.

Full property reference: [docs/notion-setup.md](docs/notion-setup.md).

### 3. Environment variables

```bash
cp .env.example .env.local
```


| Variable                               | Required     | Description                                    |
| -------------------------------------- | ------------ | ---------------------------------------------- |
| `NOTION_TOKEN`                         | Yes          | Notion integration secret                      |
| `NOTION_DATABASE_ID`                   | Yes          | Posts database ID                              |
| `NEXT_PUBLIC_SITE_URL`                 | Yes          | Production URL (e.g. `https://myblog.dev`)     |
| `NEXT_PUBLIC_GISCUS_ENABLED`           | For comments | Set to `true` to enable Giscus                 |
| `NEXT_PUBLIC_GISCUS_REPO`              | For comments | `owner/repo` with Discussions enabled          |
| `NEXT_PUBLIC_GISCUS_REPO_ID`           | For comments | From [giscus.app](https://giscus.app)          |
| `NEXT_PUBLIC_GISCUS_CATEGORY`          | For comments | Discussion category name                       |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID`       | For comments | Category ID from giscus.app                    |
| `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`    | Optional     | GA4 Measurement ID (e.g. `G-XXXXXXXXXX`)       |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional     | Google Search Console HTML tag `content` value |




### 4. Customize site config

Edit these files with your name, links, and copy:


| File                                               | Purpose                                                |
| -------------------------------------------------- | ------------------------------------------------------ |
| `[src/config/site.ts](src/config/site.ts)`         | Site name, URL, default author, social links           |
| `[src/config/me.ts](src/config/me.ts)`             | About page — bio, roles, skills, `overview` bento copy |
| `[src/config/links.ts](src/config/links.ts)`       | Social icons (GitHub, LinkedIn, X, etc.)               |
| `[src/config/projects.ts](src/config/projects.ts)` | Portfolio projects for `/me`                           |
| `[public/static/images/](public/static/images/)`   | Replace `og.png` and `portrait.png`                    |


The footer tagline uses `siteConfig.description`.

### 5. Giscus setup

1. Enable **GitHub Discussions** on your repository.
2. Install the [Giscus GitHub App](https://github.com/apps/giscus) for that repo.
3. Open [giscus.app](https://giscus.app), enter your repo, and copy the configuration values into `.env.local`.
4. Redeploy after setting env vars on Vercel.



### 6. Google Analytics & Search Console (optional)

1. **Google Analytics** — create a [GA4](https://analytics.google.com/) property for your site and copy the **Measurement ID** (`G-XXXXXXXXXX`). Set `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID` in `.env.local` and on Vercel.
2. **Google Search Console** — add a property using **URL prefix** (your production URL). Under ownership verification, choose **HTML tag** and copy only the `content` value from the meta tag into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. The TXT DNS method does not work for Vercel-hosted sites without custom DNS setup.
3. Redeploy after adding env vars. Analytics and verification can take a few hours to appear.



### 7. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 8. Deploy to Vercel

1. Import the repository on [Vercel](https://vercel.com).
2. Add all env vars from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
4. Update `[public/robots.txt](public/robots.txt)` with your `Host` and `Sitemap` lines after the first deploy.



## Notion database properties


| Property    | Type         | Purpose             |
| ----------- | ------------ | ------------------- |
| `title`     | Title        | Post title          |
| `slug`      | Text         | URL path            |
| `summary`   | Text         | Excerpt             |
| `status`    | Select       | `Public` to publish |
| `date`      | Date         | Publish date        |
| `author`    | Select       | Post author         |
| `category`  | Select       | Category            |
| `tags`      | Multi-select | Tags                |
| `thumbnail` | Files        | Cover image         |


Full setup guide: [docs/notion-setup.md](docs/notion-setup.md).

## FAQ

Why don't Notion posts update immediately?

Pages are cached with ISR (60 seconds — see `REVALIDATE` in `[src/config/blog.ts](src/config/blog.ts)`). After editing Notion, wait for the revalidation interval or trigger a redeploy on Vercel.

Do I need a manual sitemap file?

No. The site generates `sitemap.xml` dynamically from your published posts.

What if I leave `author` empty on a post?

The default author from `src/config/site.ts` is used for metadata, RSS, and JSON-LD.

What should be entered for `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`?

**Google Analytics:** Create a GA4 property at [analytics.google.com](https://analytics.google.com/), add your site URL as a data stream, and copy the **Measurement ID** (format `G-XXXXXXXXXX`) into `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`.

**Google Search Console:** Add your site as a **URL prefix** property at [search.google.com/search-console](https://search.google.com/search-console). Choose the **HTML tag** verification method and copy the `content` attribute value (a long hash string) into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Do not use the TXT DNS record unless you manage DNS for your domain separately.

Set both values in `.env.local` and in your Vercel project settings, then redeploy. Verification and analytics data may take some time to appear after deployment.

Images disappeared after a while

Notion file URLs expire. This template serves covers through `/api/cover/[slug]` so images stay reliable.

## Project structure

```
src/
  app/              # Next.js App Router pages
  components/       # UI, post renderer, Giscus, analytics
  config/
    site.ts         # Your site name, author, social URLs
    me.ts           # /me page content and overview bento
    links.ts        # Social link icons
    projects.ts     # Portfolio projects
    blog.ts         # Giscus, GA, ISR revalidate constant
  lib/notion/       # Notion API client
  lib/apis/         # Post fetching and filtering pipeline
```



## License

[MIT License](LICENSE).