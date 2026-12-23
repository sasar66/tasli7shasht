import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getCanonicalUrl } from '@/lib/site'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'

const BLOG_TITLE = 'المدونة وأحدث المقالات'
const BLOG_DESCRIPTION = 'مقالات وأدلة تقنية متخصصة ونصائح عملية للصيانة والإصلاح.'

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: { canonical: getCanonicalUrl('/blog') },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: getCanonicalUrl('/blog'),
    type: 'website',
    locale: 'ar_EG',
    images: ['/hero-side.webp'],
  },
}

interface PostItem {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  mainImage?: {
    asset?: { _ref: string }
    alt?: string
  }
  publishedAt?: string
}

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt
}`

async function getPosts(): Promise<PostItem[]> {
  'use cache'
  cacheLife('minutes')
  return client.fetch(POSTS_QUERY)
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <main id="main" className="mx-auto max-w-6xl px-4 pt-28 pb-20" dir="rtl">
      <JsonLd data={breadcrumbSchema([{ name: 'المدونة', path: '/blog' }])} />
      <header className="mb-12 text-center">
        <h1 className="mb-3 text-3xl font-bold text-white md:text-4xl">
          المدونة وأحدث المقالات
        </h1>
        <p className="mx-auto max-w-2xl text-slate-400">
          شروحات ونصائح عملية للحفاظ على أجهزتك والتعامل مع الأعطال الشائعة
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center text-slate-400">
          لا توجد مقالات منشورة حالياً. أضف أول مقال من لوحة التحكم.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug.current}`}
              title={post.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/10"
            >
              {post.mainImage?.asset ? (
                <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                  <Image
                    src={urlFor(post.mainImage).width(800).height(475).url()}
                    alt={post.mainImage.alt?.trim() || post.title}
                    title={post.mainImage.alt || post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex h-52 w-full items-center justify-center bg-slate-800/70 text-sm text-slate-500">
                  بدون صورة
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                {post.publishedAt && (
                  <time className="mb-2 text-xs text-sky-400">
                    {new Date(post.publishedAt).toLocaleDateString('ar-EG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                )}

                <h2 className="mb-3 text-xl font-bold leading-snug text-white transition group-hover:text-sky-400">
                  {post.title}
                </h2>

                {post.excerpt && (
                  <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {post.excerpt}
                  </p>
                )}

                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-400">
                  اقرأ المقال ←
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}