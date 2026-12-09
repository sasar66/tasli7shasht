import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { Panel, SectionHeading, buttonStyles } from "./ui";

interface TickerPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  mainImage?: {
    asset?: { _ref: string };
    alt?: string;
  };
  publishedAt?: string;
}

const TICKER_POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...10] {
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt
}`;

async function getTickerPosts(): Promise<TickerPost[]> {
  "use cache";
  cacheLife("minutes");
  return client.fetch(TICKER_POSTS_QUERY);
}

export default async function ArticlesTicker() {
  const posts = await getTickerPosts();

  if (!posts || posts.length === 0) {
    return null;
  }

  // تكرار الكروت عند قلة العدد لضمان استمرار الحركة بسلاسة على الشاشات العريضة بدون فراغات
  const repeatedPosts =
    posts.length < 4 ? [...posts, ...posts, ...posts] : posts;

  const durationSeconds = Math.max(repeatedPosts.length * 9, 30);

  return (
    <Panel id="latest-articles">
      <style>{`
        @keyframes articlesCardsScroll {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .articles-cards-track {
          display: flex;
          width: max-content;
          animation: articlesCardsScroll var(--cards-duration, 36s) linear infinite;
        }
        .articles-cards-wrapper:hover .articles-cards-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          badge="المدونة وأحدث المقالات"
          title="أدلة تقنية ونصائح لصيانة الشاشات والأنظمة الذكية"
          description="مرّر المؤشر على أي مقال لإيقاف الحركة وقراءة التفاصيل، أو اضغط لفتح الدليل الكامل."
        />

        <div className="mb-6 shrink-0">
          <Link href="/blog" className={buttonStyles.ghost}>
            عرض جميع المقالات ←
          </Link>
        </div>
      </div>

      {/* مسار الكروت المتحرك */}
      <div
        dir="ltr"
        className="articles-cards-wrapper relative -mx-4 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] sm:mx-0"
      >
        <div
          className="articles-cards-track"
          style={
            { "--cards-duration": `${durationSeconds}s` } as React.CSSProperties
          }
        >
          {/* المجموعة الأولى */}
          <div className="flex shrink-0 items-stretch gap-5 px-2.5">
            {repeatedPosts.map((post, idx) => (
              <ArticleSlideCard
                key={`${post._id}-1-${idx}`}
                post={post}
              />
            ))}
          </div>

          {/* المجموعة الثانية المطابقة لاستمرار الحركة الدائرية */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-stretch gap-5 px-2.5"
          >
            {repeatedPosts.map((post, idx) => (
              <ArticleSlideCard
                key={`${post._id}-2-${idx}`}
                post={post}
                hiddenFromTab
              />
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function ArticleSlideCard({
  post,
  hiddenFromTab = false,
}: {
  post: TickerPost;
  hiddenFromTab?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug.current}`}
      dir="rtl"
      tabIndex={hiddenFromTab ? -1 : undefined}
      className="group flex w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-sky-400/60 hover:shadow-[0_18px_40px_-12px_rgba(14,165,233,0.3)] sm:w-[360px]"
    >
      {/* الصورة البارزة */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-800 sm:h-52">
        {post.mainImage?.asset ? (
          <Image
            src={urlFor(post.mainImage).width(720).height(420).url()}
            alt={post.mainImage.alt || post.title}
            fill
            sizes="(max-width: 640px) 300px, 360px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-sky-950 text-sm font-bold text-slate-400">
            دليل صيانة الشاشات
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>

      {/* محتوى الكارت */}
      <div className="flex flex-1 flex-col p-5">
        {post.publishedAt && (
          <time className="mb-2 text-xs font-bold text-sky-400">
            {new Date(post.publishedAt).toLocaleDateString("ar-EG", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        )}

        <h3 className="mb-2.5 line-clamp-2 text-lg font-extrabold leading-snug text-white transition group-hover:text-sky-300 sm:text-xl">
          {post.title}
        </h3>

        {post.excerpt && (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-300">
            {post.excerpt}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-sm font-extrabold text-sky-400">
          <span>اقرأ المقال بالكامل</span>
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
        </div>
      </div>
    </Link>
  );
}