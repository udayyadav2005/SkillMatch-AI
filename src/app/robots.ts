import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard/', '/analyze/', '/report/'],
    },
    sitemap: 'https://skillmatchai.vercel.app/sitemap.xml',
  }
}
