export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/kilamper/',
  github: 'https://github.com/Kilamper',
  instagram: 'https://www.instagram.com/kilamperphoto/',
} as const

export const GITHUB_USER = 'Kilamper'
