# Syncing improvements from the private blog

The production blog at `interittus13.in` is maintained in a **private** repository. This public template receives **manual ports** of core improvements — not a full mirror.

## When to port

Port changes that benefit all template users:

- Notion renderer / block fixes
- SEO, accessibility, or layout improvements
- Next.js / dependency upgrades
- Bug fixes in shared blog pages

**Do not port:**

- Waline, AdSense, GA Data API, or engagement widgets
- Personal `ads.txt`, publisher IDs, or production env values
- Site-specific copy in `src/config/me.ts` from production

## Workflow

```bash
# 1. Identify the commit on private main
cd /path/to/interittus13.in-private
git log --oneline main

# 2. In the template repo, cherry-pick or manually apply the patch
cd /path/to/next-notion-blog-template
git cherry-pick <commit-sha>   # only if the commit is template-safe

# 3. Re-run the strip checklist (no ads/analytics/waline leaked)
rg -i "adsense|waline|ga_property|pub-" .

# 4. Build and tag
npm run build
git tag v1.x.x
git push origin main --tags
```

## Release rhythm

Tag template releases (`v1.0.0`, `v1.1.0`, …) when meaningful ports land. Record changes in [TEMPLATE_CHANGELOG.md](TEMPLATE_CHANGELOG.md).

## Enable GitHub Template repository

Repo **Settings → General → Template repository** — allows users to click **Use this template** when creating a new repo.
