import type { Project } from '@/src/types'

const defaultLogo = {
  light: '/static/images/portrait.png',
  dark: '/static/images/portrait.png',
}

/** Portfolio projects shown on `/me`. Group by category. */
export const projects: {
  employee: Project[]
  freelancer: Project[]
  openSource: Project[]
  other: Project[]
} = {
  employee: [
    {
      name: 'Internal Design System',
      description:
        'Led the rebuild of a shared React component library used across three product teams — tokens, accessibility audits, and Storybook docs.',
      link: 'https://github.com/yourhandle/design-system',
      live_url: 'https://design.example.com',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      logo: defaultLogo,
      tip: 'Reduced UI inconsistency bugs by ~40% in the first quarter after rollout.',
      tags: ['React', 'TypeScript', 'Storybook'],
      spotlight: true,
      category: 'Employee',
    },
    {
      name: 'Analytics Dashboard',
      description:
        'Shipped a real-time metrics dashboard for content editors — Notion sync status, publish queue, and engagement snapshots.',
      link: 'https://github.com/yourhandle/analytics-dashboard',
      live_url: 'https://dashboard.example.com',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      logo: defaultLogo,
      tip: 'Cut weekly reporting time from hours to a single glance.',
      tags: ['Next.js', 'Charts', 'Notion API'],
      spotlight: true,
      category: 'Employee',
    },
  ],
  freelancer: [],
  openSource: [
    {
      name: 'Notion Blog Template',
      description:
        'A starter template for deploying a Notion-powered blog with Next.js — posts, tags, Giscus comments, and dark mode out of the box.',
      link: 'https://github.com/Interittus13/notion-blog-template',
      live_url: 'https://notion-blog-template.vercel.app',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      logo: defaultLogo,
      tip: 'Fork-friendly template with static config for the /me portfolio page.',
      tags: ['Next.js', 'Notion', 'Open Source'],
      category: 'Open Source',
    },
    {
      name: 'next-image-proxy',
      description:
        'Lightweight utility for proxying and resizing remote images in Next.js API routes — handy for expiring Notion file URLs.',
      link: 'https://github.com/yourhandle/next-image-proxy',
      image:
        'https://images.unsplash.com/photo-1618401471357-baf7650aaeb7?auto=format&fit=crop&w=1200&q=80',
      logo: defaultLogo,
      tags: ['Next.js', 'Images', 'MIT'],
      category: 'Open Source',
    },
  ],
  other: [],
}
