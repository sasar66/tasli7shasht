import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { cacheLife } from 'next/cache'
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from '@portabletext/react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getCanonicalUrl, whatsappLink } from '@/lib/site'
import JsonLd from '@/components/JsonLd'
import { blogPostingSchema, breadcrumbSchema } from '@/lib/schema'
import ArticlesTicker from '@/components/ArticlesTicker'

interface PostDetail {
  title: string
  seoTitle?: string
  excerpt?: string
  metaDescription?: string
  keywords?: string[]
  mainImage?: {
    asset?: { _ref: string }
    alt?: string
  }
  publishedAt?: string
  _updatedAt?: string
  contentMode?: 'rich' | 'html'
  body?: PortableTextBlock[]
  htmlContent?: string
}

interface SidebarPost {
  _id: string
  title: string
  slug: { current: string }
  mainImage?: {
    asset?: { _ref: string }
    alt?: string
  }
  publishedAt?: string
}

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  title,
  seoTitle,
  excerpt,
  metaDescription,
  keywords,
  mainImage,
  publishedAt,
  _updatedAt,
  contentMode,
  body,
  htmlContent
}`

const ALL_SLUGS_QUERY = `*[_type == "post" && defined(slug.current)].slug.current`

/**
 * Pre-render every published post at build time so the article text is in
 * the initial HTML (no "loading" placeholder). Posts published later are
 * rendered on first visit and cached. With Cache Components this must return
 * at least one entry, hence the fallback (it simply 404s).
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs: string[] = await client.fetch(ALL_SLUGS_QUERY).catch(() => [])
  return slugs.length > 0
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: '__no-posts-yet__' }]
}

/** A post must have exactly one <h1> (the title), so demote any <h1> in pasted HTML. */
function demoteH1(html: string): string {
  return html.replace(/<(\/?)h1(\s|>)/gi, '<$1h2$2')
}

const LATEST_FIVE_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...6] {
  _id,
  title,
  slug,
  mainImage,
  publishedAt
}`

async function getPost(slug: string): Promise<PostDetail | null> {
  'use cache'
  cacheLife('minutes')
  return client.fetch(POST_QUERY, { slug })
}

async function getLatestFivePosts(currentSlug: string): Promise<SidebarPost[]> {
  'use cache'
  cacheLife('minutes')
  const posts: SidebarPost[] = await client.fetch(LATEST_FIVE_QUERY)
  return posts.filter((p) => p.slug.current !== currentSlug).slice(0, 5)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: 'المقال غير موجود' }
  }

  const metaTitle = post.seoTitle?.trim() || post.title
  const metaDescription =
    post.metaDescription?.trim() || post.excerpt?.trim() || post.title
  const ogImage = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined

  const url = getCanonicalUrl(`/blog/${slug}`)

  return {
    title: metaTitle,
    description: metaDescription,
    ...(post.keywords && post.keywords.length > 0 && { keywords: post.keywords }),
    alternates: { canonical: url },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      type: 'article',
      ...(post.publishedAt && { publishedTime: post.publishedAt }),
      ...(post._updatedAt && { modifiedTime: post._updatedAt }),
      ...(ogImage && { images: [ogImage] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      ...(ogImage && { images: [ogImage] }),
    },
  }
}

/** Body renderers. `postTitle` is the alt/title fallback for inline images
 * the editor left without alt text (an empty alt is flagged by SEO crawlers). */
function makePortableTextComponents(postTitle: string): PortableTextComponents {
  return {
  block: {
    // the post title is the page's only <h1>; an "H1" chosen in the editor becomes <h2>
    h1: ({ children }) => (
      <h2 className="mt-8 mb-3 text-2xl font-bold text-white">{children}</h2>
    ),
    h2: ({ children }) => (
      <h2 className="mt-8 mb-3 text-2xl font-bold text-white">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2 text-xl font-semibold text-white">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-r-4 border-sky-400 bg-slate-900/70 py-3 pr-4 pl-3 text-slate-300">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        title={value?.title || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sky-400 underline hover:text-sky-300"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      const alt = value.alt?.trim() || postTitle
      return (
        <div className="my-6 overflow-hidden rounded-xl border border-slate-800">
          <Image
            src={urlFor(value).width(900).url()}
            alt={alt}
            title={alt}
            width={900}
            height={500}
            className="h-auto w-full object-cover"
          />
        </div>
      )
    },
  },
  }
}

const articleStyles =
  'space-y-5 text-base leading-8 text-slate-200 md:text-lg ' +
  '[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white ' +
  '[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white ' +
  '[&_a]:text-sky-400 [&_a]:underline hover:[&_a]:text-sky-300 ' +
  '[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pr-6 ' +
  '[&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pr-6 ' +
  '[&_strong]:font-bold [&_strong]:text-white ' +
  '[&_blockquote]:my-6 [&_blockquote]:border-r-4 [&_blockquote]:border-sky-400 [&_blockquote]:bg-slate-900/70 [&_blockquote]:py-3 [&_blockquote]:pr-4 [&_blockquote]:pl-3 ' +
  '[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:overflow-hidden [&_table]:rounded-xl ' +
  '[&_th]:border [&_th]:border-slate-700 [&_th]:bg-slate-800/80 [&_th]:p-3 [&_th]:text-right [&_th]:text-white ' +
  '[&_td]:border [&_td]:border-slate-800 [&_td]:p-3 ' +
  '[&_img]:my-6 [&_img]:rounded-xl'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [post, latestFive] = await Promise.all([
    getPost(slug),
    getLatestFivePosts(slug),
  ])

  if (!post) notFound()

  const description =
    post.metaDescription?.trim() || post.excerpt?.trim() || undefined
  const image = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined

  return (
    <div dir="rtl" className="pt-28 pb-12">
      <JsonLd
        data={[
          blogPostingSchema({
            slug,
            title: post.title,
            description,
            image,
            publishedAt: post.publishedAt,
            updatedAt: post._updatedAt,
            keywords: post.keywords,
          }),
          breadcrumbSchema([
            { name: 'المدونة', path: '/blog' },
            { name: post.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4">
        <nav className="mb-6 text-sm text-slate-400">
          <Link href="/blog" title="المدونة" className="transition hover:text-sky-400">
            ← العودة إلى المدونة
          </Link>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* العمود الرئيسي: محتوى المقال */}
          <article className="min-w-0 text-slate-200 lg:col-span-8">
            <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-4xl">
              {post.title}
            </h1>

            {post.publishedAt && (
              <time dateTime={post.publishedAt} className="mb-8 block text-sm font-semibold text-sky-400">
                {new Date(post.publishedAt).toLocaleDateString('ar-EG', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}

            {post.mainImage?.asset && (
              <div className="relative mb-10 h-72 w-full overflow-hidden rounded-2xl border border-slate-800 md:h-96">
                <Image
                  src={urlFor(post.mainImage).width(1200).height(650).url()}
                  alt={post.mainImage.alt?.trim() || post.title}
                  title={post.mainImage.alt || post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-cover"
                  preload
                />
              </div>
            )}

            {post.contentMode === 'html' ? (
              <div
                className={articleStyles}
                dangerouslySetInnerHTML={{ __html: demoteH1(post.htmlContent || '') }}
              />
            ) : (
              <div className={articleStyles}>
                <PortableText
                  value={post.body || []}
                  components={makePortableTextComponents(post.title)}
                />
              </div>
            )}
          </article>

          {/* الشريط الجانبي (في الجنب): أحدث 5 مقالات */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            {latestFive.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl backdrop-blur-md">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <h2 className="text-lg font-extrabold text-white">
                    أحدث 5 مقالات
                  </h2>
                  <Link
                    href="/blog"
                    title="المدونة"
                    className="text-xs font-bold text-sky-400 transition hover:text-sky-300"
                  >
                    الكل ←
                  </Link>
                </div>

                <div className="space-y-3.5">
                  {latestFive.map((item) => (
                    <Link
                      key={item._id}
                      href={`/blog/${item.slug.current}`}
                      title={item.title}
                      className="group flex items-center gap-3.5 rounded-xl border border-transparent bg-slate-950/60 p-2.5 transition hover:border-sky-400/40 hover:bg-slate-800/80"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-800">
                        {item.mainImage?.asset ? (
                          <Image
                            src={urlFor(item.mainImage).width(240).height(180).url()}
                            alt={item.mainImage.alt?.trim() || item.title}
                            title={item.mainImage.alt || item.title}
                            fill
                            sizes="80px"
                            className="object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] font-bold text-slate-500">
                            مقال
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-slate-100 transition group-hover:text-sky-300">
                          {item.title}
                        </h3>
                        {item.publishedAt && (
                          <time className="mt-1 block text-[11px] text-slate-400">
                            {new Date(item.publishedAt).toLocaleDateString('ar-EG', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </time>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* بطاقة تواصل سريعة في الجنب */}
            <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-sky-950/60 to-slate-900/90 p-5 text-center shadow-xl">
              <h3 className="mb-2 text-base font-extrabold text-white">
                تحتاج فحص أو صيانة عاجلة؟
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-slate-300">
                أرسل لنا صورة أو وصف العطل عبر واتساب وسنرد عليك بالتشخيص والتفاصيل فوراً.
              </p>
              <a
                href={whatsappLink()}
                title="تواصل معنا عبر واتساب"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
              >
                تواصل عبر واتساب الآن
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* القسم السفلي (تحت المقال): آخر 10 مقالات */}
      <div className="mt-12">
        <ArticlesTicker />
      </div>
    </div>
  )
}
