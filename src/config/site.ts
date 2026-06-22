/**
 * Central site configuration — customize this file after using the template.
 */
export const siteConfig = {
  name: 'My Blog',
  description:
    'A personal blog powered by Next.js and Notion. Replace this description in src/config/site.ts.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  author: {
    name: 'Your Name',
    email: 'you@example.com',
    nickname: 'yourhandle',
    twitter: '@yourhandle',
  },
  social: {
    github: 'https://github.com/yourhandle',
    linkedin: 'https://linkedin.com/in/yourhandle',
    twitter: 'https://x.com/yourhandle',
  },
  notion: {
    databaseId: process.env.NOTION_DATABASE_ID,
    projectDatabaseId: process.env.NOTION_PROJECT_DATABASE_ID,
  },
  watermark: {
    enabled: false,
    label: 'myblog.example.com',
  },
} as const
