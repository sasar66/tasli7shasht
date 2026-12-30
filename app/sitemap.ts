import type { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { AREAS } from '@/lib/areas'
import { BRANDS } from '@/lib/brands'
import { ARTICLES } from '@/lib/articles'
import { MODELS_CHECKED_AT, MODEL_BRANDS } from '@/lib/models'
import { PRICES_UPDATED_AT } from '@/lib/prices'
import {
  LEGAL_LINKS,
  NAV_LINKS,
  SERVICES,
  SITE_DOMAIN,
} from '@/lib/site'

interface SitemapPost {
  slug: string
  publishedAt?: string
  _updatedAt?: string
}

const SITEMAP_POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  _updatedAt
}`

async function getPublishedPosts(): Promise<SitemapPost[]> {
  'use cache'
  cacheLife('minutes')
  try {
    return await client.fetch(SITEMAP_POSTS_QUERY)
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_DOMAIN.replace(/\/$/, '')
  const now = new Date()
  const entries = new Map<string, MetadataRoute.Sitemap[number]>()

  // 1. الصفحة الرئيسية
  entries.set(baseUrl, {
    url: baseUrl,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 1,
  })

  // 2. صفحات الخدمات (أولوية عالية)
  for (const service of SERVICES) {
    const url = `${baseUrl}${service.href}`
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  }

  // 3. صفحة المدونة الرئيسية
  const blogUrl = `${baseUrl}/blog`
  entries.set(blogUrl, {
    url: blogUrl,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  })

  // 4. باقي صفحات الموقع الأساسية (من نحن، تواصل معنا، إلخ)
  for (const link of NAV_LINKS) {
    const url = link.href === '/' ? baseUrl : `${baseUrl}${link.href}`
    if (!entries.has(url)) {
      entries.set(url, {
        url,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  // 5. الصفحات القانونية والضمان
  for (const legal of LEGAL_LINKS) {
    const url = `${baseUrl}${legal.href}`
    if (!entries.has(url)) {
      entries.set(url, {
        url,
        lastModified: now,
        changeFrequency: 'yearly',
        priority: 0.4,
      })
    }
  }

  // صفحات المناطق
  for (const area of AREAS) {
    const url = `${baseUrl}/areas/${area.slug}`
    entries.set(url, {
      url,
      lastModified: new Date(area.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  }

  // صفحات صيانة الماركات
  for (const brand of BRANDS) {
    const url = `${baseUrl}/tv-repair/${brand.slug}`
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  }

  // صفحات الأسعار والحاسبة
  for (const path of ['/prices', '/prices/calculator']) {
    const url = `${baseUrl}${path}`
    entries.set(url, {
      url,
      lastModified: new Date(PRICES_UPDATED_AT),
      changeFrequency: 'monthly',
      priority: 0.9,
    })
  }

  // موسوعة الموديلات
  for (const path of ['/tv-models', ...MODEL_BRANDS.map((m) => `/tv-models/${m.slug}`)]) {
    const url = `${baseUrl}${path}`
    entries.set(url, {
      url,
      lastModified: new Date(MODELS_CHECKED_AT),
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  }

  // صفحات الأعطال والأدلة وتفاصيل الأسعار والخدمة المنزلية
  for (const article of ARTICLES) {
    const url = `${baseUrl}${article.path}`
    entries.set(url, {
      url,
      lastModified: new Date(article.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  }

  // 6. جميع مقالات المدونة المنشورة من Sanity
  const posts = await getPublishedPosts()
  for (const post of posts) {
    const url = `${baseUrl}/blog/${post.slug}`
    const lastMod = post._updatedAt || post.publishedAt
    entries.set(url, {
      url,
      lastModified: lastMod ? new Date(lastMod) : now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  }

  return Array.from(entries.values())
}