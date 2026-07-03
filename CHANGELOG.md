# Template changelog

## v1.1.0 — 2026-07-03

Notion schema cleanup, author support, and codebase hardening.

### Notion & SEO

- Standardized Notion database properties; removed redundant fields
- Added per-post `author` from Notion (Select), with fallback to `site.ts` default
- SEO metadata, JSON-LD, and RSS now derive from `title` and `summary`
- RSS author uses per-post name; omits email when author is not the site default
- Removed JSON-LD `SearchAction` (no search UI in the template)
- Categories page uses shared `getMetadata()` helper



### Analytics

- Optional Google Analytics (GA4) and Google Search Console verification via env vars
- GA4 tracks client-side navigations (pageviews on route changes)



### Security & correctness

- Category and tag list pages strip server-only fields (`thumbnailSource`) before sending posts to the client
- Fixed double top padding on category/tag list pages
- `FormattedDate` shows visible text on invalid dates
- Notion fetch errors are logged instead of failing silently with an empty site
- Giscus discussion block only renders when fully configured
- Case-insensitive `isSiteAuthor` matching



### Config & template UX

- `/me` overview bento driven by `me.overview` (with fallbacks from roles and skills)
- Footer tagline uses `siteConfig.description`
- Simplified `SocialLink` type and `links.ts` (removed styling fields)
- Generic hash-based category colors with optional overrides
- Open source project cards show a GitHub icon on the cover panel



### Code quality

- Removed dead code: unused components, exports, and types
- Consolidated share actions (`useShareActions`), social icons (`SocialIconRow`), and Notion property readers in `getPosts`
- Extended `src/lib/apis/index.ts` barrel exports
- Updated README and Notion setup docs, including steps to duplicate the Notion database



## v1.0.0 — 2026-06-22

Initial public template release.

- Notion-backed blog (posts, archive, tags, categories)
- Giscus comments via GitHub Discussions
- Generic `/me` portfolio page with placeholder config
- Dark mode, SEO metadata, RSS, sitemap, JSON-LD

Derived from [interittus13.in](https://interittus13.in) production codebase.