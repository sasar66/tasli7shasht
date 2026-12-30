import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import {
  ContactButtons,
  CtaPanel,
  FaqList,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
  cardStyles,
} from "@/components/ui";
import AreaCard from "@/components/AreaCard";
import PriceTable from "@/components/PriceTable";
import { AREAS, getArea, getNearbyAreas } from "@/lib/areas";
import { getAreaBoost } from "@/lib/areas/boost";
import { areaSearchFaqs, areaSearchSections } from "@/lib/areas/seo";
import { areaSchema } from "@/lib/schema";
import { PRICES_YEAR } from "@/lib/prices";
import { PHONE_DISPLAY, SERVICES, getCanonicalUrl } from "@/lib/site";

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  const url = getCanonicalUrl(`/areas/${area.slug}`);
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url,
      type: "website",
      locale: "ar_EG",
      images: [area.image?.src ?? "/hero-side.webp"],
    },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const whatsappMessage = `مرحبًا، أنا من ${area.name} وأرغب في الاستفسار عن خدمة صيانة / تركيب.`;
  const [firstSection, ...restSections] = area.sections;
  const nearby = getNearbyAreas(area);
  const searchSections = areaSearchSections(area);
  const boost = getAreaBoost(area.slug);
  const faqs = [...(boost?.faqs ?? []), ...area.faqs, ...areaSearchFaqs(area)];

  return (
    <PageContainer>
      <JsonLd data={areaSchema(area)} />

      <nav aria-label="مسار الصفحة" className="text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" title="الرئيسية" className="hover:text-sky-300">
              الرئيسية
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/areas" title="كل المناطق اللي بنخدمها" className="hover:text-sky-300">
              المناطق
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">
            {area.name}
          </li>
        </ol>
      </nav>

      <PageHero
        badge={`خدماتنا في ${area.name}`}
        image={area.image}
        title={area.h1}
        actions={
          <ContactButtons
            message={whatsappMessage}
            whatsappLabel={`اطلب فني في ${area.name}`}
          />
        }
      >
        <p>
          <strong className="text-white">تصليح شاشات في {area.name}</strong> لكل الماركات:
          سامسونج و LG وتوشيبا وتورنيدو وجاك و ATA ويونيون اير، في البيت أو في الفرع. اتصل
          أو ابعت واتساب على <span dir="ltr">{PHONE_DISPLAY}</span>
        </p>
        {area.heroIntro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageHero>

      {area.branches.map((branch, i) => {
        const multi = area.branches.length > 1;
        const label = multi
          ? `الفرع ${i === 0 ? "الأول" : "الثاني"} في ${area.name}`
          : `فرعنا في ${area.name}`;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`;
        return (
          <Panel key={branch.address}>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <SectionHeading flush badge="عنوان الفرع" title={label} />
                <address className="not-italic">
                  <p className="text-lg font-bold leading-relaxed text-white">
                    {branch.address}
                  </p>
                </address>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  تقدر تعدّي علينا في الفرع، أو تبعت لنا على واتساب ونحدد معاك
                  زيارة منزلية في الميعاد اللي يناسبك.
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`موقع ${label} على خرائط جوجل`}
                  className={buttonStyles.ghost}
                >
                  افتح الموقع على خرائط جوجل
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 p-2">
                  <iframe
                    title={`خريطة ${label}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&hl=ar&z=16&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-72 w-full rounded-xl border-0 sm:h-80"
                  />
                </div>
              </div>
            </div>
          </Panel>
        );
      })}

      {firstSection && <AreaSectionPanel section={firstSection} />}

      {boost && (
        <Panel id="prices">
          <SectionHeading
            badge="الأسعار"
            title={`أسعار تصليح الشاشات في ${area.name} ${PRICES_YEAR}`}
            description={boost.priceNote}
          />
          <PriceTable sizes={boost.sizes} />
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/prices" title="كل أسعار تصليح الشاشات" className={buttonStyles.ghost}>كل المقاسات والأسعار</Link>
            <Link href="/prices/calculator" title="حاسبة أسعار التصليح" className={buttonStyles.ghost}>حاسبة الأسعار</Link>
          </div>
        </Panel>
      )}

      {boost?.sections.map((section) => (
        <AreaSectionPanel key={section.heading} section={section} />
      ))}

      <Panel>
        <SectionHeading
          badge="مقارنة واضحة"
          title={`الفرق بين اللي بتلاقيه في السوق واللي بنلتزم بيه في ${area.name}`}
          description="راجعنا الإعلانات والصفحات اللي بتظهر في البحث عن صيانة الشاشات في المنطقة، ودي أكتر النقط اللي العملاء بيشتكوا منها، وإزاي بنتعامل معاها."
        />
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] border-collapse text-right text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-950/80 text-white">
                <th scope="col" className="p-4 font-extrabold">
                  النقطة
                </th>
                <th scope="col" className="p-4 font-extrabold text-slate-300">
                  اللي بتلاقيه عادة
                </th>
                <th scope="col" className="p-4 font-extrabold text-sky-300">
                  اللي بنقدمه
                </th>
              </tr>
            </thead>
            <tbody>
              {area.comparison.map((row) => (
                <tr key={row.topic} className="border-t border-white/10 align-top">
                  <th scope="row" className="p-4 font-bold text-white">
                    {row.topic}
                  </th>
                  <td className="p-4 leading-relaxed text-slate-400">{row.market}</td>
                  <td className="p-4 leading-relaxed text-slate-200">{row.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {[...restSections, ...searchSections].map((section) => (
        <AreaSectionPanel key={section.heading} section={section} />
      ))}

      <Panel>
        <SectionHeading
          badge="نطاق التغطية"
          title={`المناطق والشوارع اللي بنخدمها في ${area.name} وحواليها`}
        />
        <ul className="flex flex-wrap gap-2.5">
          {area.coverage.map((place) => (
            <li
              key={place}
              className="rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-sm font-bold text-sky-200"
            >
              {place}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <SectionHeading
          badge="تفاصيل كل خدمة"
          title="اعرف أكتر عن كل خدمة قبل ما تحجز"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link key={service.href} href={service.href} title={`${service.title} في ${area.name}`} className={`${cardStyles} block`}>
              <h3 className="text-lg font-extrabold text-white">
                {service.title} في {area.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </Panel>

      {nearby.length > 0 && (
        <Panel>
          <SectionHeading
            badge="فروع قريبة"
            title={`مناطق قريبة من ${area.name} ليها فروع برضه`}
            description="لو أقرب لك فرع تاني، كل فرع ليه صفحة بعنوانه والشوارع اللي بيغطيها."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((n) => (
              <AreaCard key={n.slug} area={n} />
            ))}
          </div>
        </Panel>
      )}

      <Panel id="faq">
        <SectionHeading
          badge="أسئلة شائعة"
          title={`أسئلة أهل ${area.name} عن الصيانة والتركيب`}
        />
        <FaqList items={faqs} />
      </Panel>

      <CtaPanel title={area.ctaTitle} message={whatsappMessage}>
        <p>{area.ctaText}</p>
      </CtaPanel>

      <p className="text-center text-xs text-slate-400">
        آخر تحديث لمحتوى الصفحة:{" "}
        <time dateTime={area.updatedAt}>
          {new Date(area.updatedAt).toLocaleDateString("ar-EG", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </p>
    </PageContainer>
  );
}

function AreaSectionPanel({
  section,
}: {
  section: (typeof AREAS)[number]["sections"][number];
}) {
  return (
    <Panel>
      <SectionHeading title={section.heading} />
      <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
        {section.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {section.bullets && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {section.bullets.map((b) => (
            <InfoCard key={b.title} title={b.title}>
              {b.text}
            </InfoCard>
          ))}
        </div>
      )}
      {section.links && (
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {section.links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                title={l.label}
                className="inline-block rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-sm font-bold text-sky-200 transition hover:border-sky-300 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
