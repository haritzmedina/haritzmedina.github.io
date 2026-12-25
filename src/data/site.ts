export const SITE_URL = 'https://haritzmedina.com'
export const SITE_NAME = 'Haritz Medina'
export const CONTACT_EMAIL = 'me@haritzmedina.com'
export const GTM_ID = 'GTM-WCM3RKD'
export const ORCID_URL = 'https://orcid.org/0000-0003-2545-9216'
export const SOURCE_REPOSITORY_URL =
  'https://github.com/haritzmedina/haritzmedina.github.io'

export const SOCIAL_LINKS = [
  {
    id: 'twitter',
    href: 'https://x.com/haritzmedina',
    label: 'X (Twitter)'
  },
  {
    id: 'github',
    href: 'https://github.com/haritzmedina',
    label: 'GitHub'
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/haritzmedina',
    label: 'LinkedIn'
  },
  {
    id: 'email',
    href: `mailto:${CONTACT_EMAIL}`,
    label: 'Email'
  },
  {
    id: 'orcid',
    href: ORCID_URL,
    label: 'ORCID'
  }
] as const
