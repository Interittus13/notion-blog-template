import { SocialLink } from '../types'
import { siteConfig } from './site'

/** Replace URLs and handles with your own social profiles. */
export const links: readonly SocialLink[] = [
  {
    url: siteConfig.social.github,
    icon: 'SiGithub',
    name: 'GitHub',
  },
  {
    url: siteConfig.social.linkedin,
    icon: 'SiLinkedin',
    name: 'LinkedIn',
  },
  {
    url: siteConfig.social.twitter,
    icon: 'SiX',
    name: 'X',
  },
]
