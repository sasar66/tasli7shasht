import type { MetadataRoute } from 'next'
import { SITE_DOMAIN } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_DOMAIN.replace(/\/$/, '')

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/studio', '/studio/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}