import { SocialLink } from '../types'
import { siteConfig } from './site'

/** TODO: Replace URLs and handles with your own social profiles. */
export const links: readonly SocialLink[] = [
  {
    url: siteConfig.social.github,
    icon: 'SiGithub',
    color: 'from-[#24292f] to-[#040d21]',
    fill: 'fill-[#181717]',
    border: 'border-[#181717]',
    text: 'text-[#181717]',
    shadow: 'shadow-true-gray-400',
    id: siteConfig.author.nickname,
    name: 'GitHub',
  },
  {
    url: siteConfig.social.linkedin,
    icon: 'SiLinkedin',
    fill: 'fill-[#0A66C2]',
    border: 'border-[#0A66C2]',
    shadow: 'shadow-blue-300',
    text: 'text-[#0A66C2]',
    color: 'from-[#0b66c2] to-[#008bff]',
    name: 'LinkedIn',
  },
  {
    url: siteConfig.social.twitter,
    icon: 'SiX',
    color: 'from-[#1DA1F2] to-[#1DA1F2] dark:(from-[#1DA1F2] to-[#1DA1F2])',
    fill: 'fill-[#1DA1F2]',
    border: 'border-[#1DA1F2]',
    shadow: 'shadow-blue-300',
    text: 'text-[#1DA1F2]',
    id: 'optional',
    name: 'X',
  },
]
