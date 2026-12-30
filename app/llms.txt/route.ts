import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { ARTICLES } from '@/lib/articles'
import { MODEL_BRANDS } from '@/lib/models'
import {
  LEGAL_LINKS,
  PHONE_DISPLAY,
  SERVICES,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  WHATSAPP_DISPLAY,
} from '@/lib/site'

interface LlmsPost {
  title: string
  slug: string
  excerpt?: string
  metaDescription?: string
}

const LLMS_POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...30] {
  title,
  "slug": slug.current,
  excerpt,
  metaDescription
}`

async function buildLlmsContent(): Promise<string> {
  'use cache'
  cacheLife('minutes')

  const baseUrl = SITE_DOMAIN.replace(/\/$/, '')
  let posts: LlmsPost[] = []

  try {
    posts = await client.fetch(LLMS_POSTS_QUERY)
  } catch {
    posts = []
  }

  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_TAGLINE} — خدمات متكاملة في صيانة وتصليح شاشات التلفزيون (LED / LCD / QLED / OLED / Smart)، تركيب الدش وضبط الإشارة، تركيب كاميرات المراقبة، وتفعيل اشتراكات IPTV.`,
    '',
    '## بيانات التواصل والموقع',
    `- الموقع الإلكتروني: ${baseUrl}`,
    `- واتساب: ${WHATSAPP_DISPLAY}`,
    `- الهاتف: ${PHONE_DISPLAY}`,
    `- صفحة التواصل والحجز: ${baseUrl}/contact`,
    '',
    '## الخدمات الرئيسية',
    ...SERVICES.map(
      (service) =>
        `- [${service.title}](${baseUrl}${service.href}): ${service.description}`
    ),
    '',
    '## الأسعار والأعطال',
    `- [أسعار تصليح الشاشات](${baseUrl}/prices): أسعار استرشادية لتغيير الليدات والبانلات حسب المقاس بالجنيه المصري.`,
    `- [حاسبة أسعار التصليح](${baseUrl}/prices/calculator): تقدير التكلفة حسب المقاس ونوع العطل.`,
    ...ARTICLES.map((a) => `- [${a.name}](${baseUrl}${a.path}): ${a.quickAnswer}`),
    `- [موسوعة موديلات الشاشات](${baseUrl}/tv-models): إزاي تعرف موديل الشاشة ونوع إضاءتها`,
    ...MODEL_BRANDS.map((m) => `- [${m.h1}](${baseUrl}/tv-models/${m.slug}): ${m.quickAnswer}`),
    '',
    '## المدونة والأدلة التقنية',
    `- [جميع مقالات المدونة](${baseUrl}/blog): شروحات هندسية وأدلة تشخيص أعطال الشاشات والأنظمة الذكية.`,
    ...posts.map((post) => {
      const summary =
        post.metaDescription?.trim() || post.excerpt?.trim() || post.title
      return `- [${post.title}](${baseUrl}/blog/${post.slug}): ${summary}`
    }),
    '',
    '## معلومات وسياسات الموقع',
    `- [من نحن](${baseUrl}/about)`,
    `- [اتصل بنا](${baseUrl}/contact)`,
    ...LEGAL_LINKS.map((item) => `- [${item.title}](${baseUrl}${item.href})`),
    '',
  ]

  return lines.join('\n')
}

export async function GET() {
  const content = await buildLlmsContent()

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}