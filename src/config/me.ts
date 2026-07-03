import { links } from '../config/links'
import { projects } from './projects'
import { siteConfig } from './site'

/** TODO: Replace placeholder copy, education, skills, and project sections. */
export const me = {
  metadata: {
    title: `About Me | ${siteConfig.author.name}`,
    description: siteConfig.description,
  },
  site: siteConfig.url.replace(/\/$/, ''),
  name: siteConfig.author.name,
  nickname: siteConfig.author.nickname,
  image: '/static/images/portrait.png',
  email: `mailto:${siteConfig.author.email}`,
  bio: 'A short tagline about what you write about.',
  intro: {
    line1: 'Building and writing about ',
    highlight: 'your focus area',
    line2: ' — replace this intro in src/config/me.ts.',
  },
  titles: {
    about: 'About Me',
    portfolio: 'Portfolio',
    projects: 'Featured Projects',
    journeyHeader: 'Journey',
    journeyTitle: 'Education & Career',
    spotlightHeader: 'Spotlight',
    spotlightTitle: 'Professional Work',
    openSourceHeader: 'Contributions',
    openSourceTitle: 'Open Source',
    freelancerHeader: 'Freelance',
    freelancerTitle: 'Independent Work',
    otherHeader: 'Experiments',
    otherTitle: 'Other Works',
  },
  roles: ['Writer', 'Developer'],
  social: [
    ...links,
    {
      url: `mailto:${siteConfig.author.email}`,
      icon: 'SiGmail',
      name: 'Gmail',
    },
  ],
  overview: {
    specialty: 'Your focus areas\nand specialties',
    specialtyTags: ['TypeScript', 'Next.js', 'Notion'],
    footnote: '...and any other challenging technology',
    rolePrimary: 'Writer',
    roleSecondary: 'Developer',
  },
  education: [
    {
      name: 'Your University',
      time: '20XX–20XX',
      degree: 'Degree, Field of Study',
      color: 'blue',
    },
  ],
  projects,
  skills: [
    {
      title: 'Skills',
      items: [
        { name: 'TypeScript', color: 'bg-[#3178C6]', icon: 'SiTypescript' },
        { name: 'Next.js', color: 'bg-[#000000]', icon: 'SiNextdotjs' },
        { name: 'Notion', color: 'bg-[#000000]', icon: 'SiNotion' },
      ],
    },
  ],
}
