import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import LocalLinks from "@/components/LocalLinks";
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
import { LOCAL_SERVICE_KEYS, getLocalPage, type LocalServiceKey } from "@/lib/local";
import { breadcrumbSchema, localServiceSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

type Params = { params: Promise<{ area: string }> };

export function localMetadata(key: LocalServiceKey) {
  return async function generateMetadata({ params }: Params): Promise<Metadata> {
    const page = getLocalPage(key, (await params).area);
    if (!page) return {};
    const title = `${page.name} | ${page.branch}`;
    const { description } = page.content;
    const url = getCanonicalUrl(page.path);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      openGraph: { title, description, url, type: "website", locale: "ar_EG", images: [{ url: page.image.src, alt: page.image.alt }] },
      twitter: { card: "summary_large_image", title, description, images: [page.image.src] },
    };
  };
}

/** Shared layout for the "service in area" pages. */
export default async function LocalServicePage({
  service: key,
  params,
}: Params & { service: LocalServiceKey }) {
  const page = getLocalPage(key, (await params).area);
  if (!page) notFound();
  const { service, area, content, name } = page;
  const message = `مرحبًا، محتاج ${name}. التفاصيل: `;
  const otherServices = LOCAL_SERVICE_KEYS.filter((k) => k !== key)
    .map((k) => getLocalPage(k, area.slug))
    .filter((p) => p !== undefined);

  return (
    <PageContainer>
      <JsonLd
        data={[
          localServiceSchema(page),
          breadcrumbSchema([service.parent, { name, path: page.path }]),
        ]}
      />

      <nav aria-label="مسار الصفحة" className="text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" title="الرئيسية" className="hover:text-sky-300">الرئيسية</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={service.parent.path} title={service.parent.name} className="hover:text-sky-300">{service.parent.name}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">{name}</li>
        </ol>
      </nav>

      <PageHero
        badge={`${service.badge} · ${page.branch}`}
        title={name}
        image={page.image}
        actions={<ContactButtons message={message} whatsappLabel={service.whatsappLabel} />}
      >
        <p>{content.answer}</p>
      </PageHero>

      <Panel>
        <SectionHeading badge={service.tableBadge} title={content.table.title} />
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[560px] border-collapse text-right text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-950/80 text-white">
                {content.table.columns.map((c) => <th key={c} scope="col" className="p-4 font-extrabold">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {content.table.rows.map(([head, ...cells]) => (
                <tr key={head} className="border-t border-white/10 align-top">
                  <th scope="row" className="p-4 font-bold text-slate-100">{head}</th>
                  {cells.map((cell, i) => <td key={i} className="p-4 text-slate-300">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {content.sections.map((section) => (
        <Panel key={section.heading}>
          <SectionHeading title={section.heading} />
          <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
            {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Panel>
      ))}

      <Panel>
        <SectionHeading badge="من أول رسالة" title="الشغل بيمشي إزاي؟" />
        <div className="grid gap-5 md:grid-cols-3">
          {service.steps.map((s, i) => <InfoCard key={s.title} title={s.title} index={i + 1}>{s.text}</InfoCard>)}
        </div>
      </Panel>

      <Panel id="branch">
        <SectionHeading badge={page.branch} title={`عنوان الفرع والأماكن اللي بنخدمها في ${area.name}`} />
        <div className="grid gap-4 md:grid-cols-2">
          {area.branches.map((b) => (
            <div key={b.address} className={cardStyles}>
              <p className="leading-relaxed text-slate-200">{b.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                title={`الاتجاهات إلى ${b.address}`}
                className="mt-3 inline-block font-bold text-sky-300 hover:underline"
              >
                افتح على الخريطة
              </a>
            </div>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {area.coverage.map((c) => (
            <li key={c} className="rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-300">{c}</li>
          ))}
        </ul>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title={`أسئلة عن ${name}`} />
        <FaqList items={content.faqs.map(([question, answer]) => ({ question, answer }))} />
      </Panel>

      <Panel>
        <SectionHeading badge="نفس المنطقة" title={`خدمات تانية في ${area.name}`} />
        <div className="flex flex-wrap gap-3">
          {otherServices.map((p) => (
            <Link key={p.path} href={p.path} title={p.name} className={buttonStyles.ghost}>{p.name}</Link>
          ))}
          <Link href={`/areas/${area.slug}`} title={`فرع ${area.name}`} className={buttonStyles.ghost}>
            كل خدماتنا في {area.name}
          </Link>
        </div>
      </Panel>

      <LocalLinks service={key} exclude={area.slug} />

      <CtaPanel title={`محتاج ${name}؟`} message={message}>
        <p>ابعت التفاصيل على واتساب أو اتصل على {PHONE_DISPLAY}، ونقولك الخطوة الجاية والتكلفة قبل أي شغل.</p>
      </CtaPanel>
    </PageContainer>
  );
}
