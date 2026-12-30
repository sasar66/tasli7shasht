import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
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
import { MODELS_CHECKED_AT, MODEL_BRANDS, getModelBrand } from "@/lib/models";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

type Props = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return MODEL_BRANDS.map((m) => ({ brand: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getModelBrand((await params).brand);
  if (!model) return {};
  const url = getCanonicalUrl(`/tv-models/${model.slug}`);
  return {
    title: model.metaTitle,
    description: model.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: model.metaTitle,
      description: model.metaDescription,
      url,
      type: "article",
      locale: "ar_EG",
      images: [model.image.src],
    },
  };
}

const FAULT_LINKS = [
  { href: "/faults/sound-no-picture", label: "صوت بدون صورة" },
  { href: "/faults/blue-screen", label: "الشاشة لونها أزرق" },
  { href: "/faults/logo-then-off", label: "اللوجو يظهر ويختفي" },
  { href: "/faults/lines-on-screen", label: "خطوط في الشاشة" },
  { href: "/faults/no-power", label: "الشاشة مش بتفتح" },
];

export default async function ModelBrandPage({ params }: Props) {
  const model = getModelBrand((await params).brand);
  if (!model) notFound();

  const path = `/tv-models/${model.slug}`;
  const message = `مرحبًا، عندي شاشة ${model.name}. الموديل من الاستيكر: `;

  return (
    <PageContainer>
      <JsonLd
        data={[
          articleSchema({
            path,
            title: model.h1,
            description: model.metaDescription,
            image: model.image.src,
            updatedAt: MODELS_CHECKED_AT,
          }),
          breadcrumbSchema([
            { name: "موسوعة الموديلات", path: "/tv-models" },
            { name: `موديلات ${model.name}`, path },
          ]),
        ]}
      />

      <nav aria-label="مسار الصفحة" className="text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" title="الرئيسية" className="hover:text-sky-300">الرئيسية</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/tv-models" title="موسوعة موديلات الشاشات" className="hover:text-sky-300">موسوعة الموديلات</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">{model.name}</li>
        </ol>
      </nav>

      <PageHero
        badge={`موديلات ${model.latin}`}
        title={model.h1}
        image={model.image}
        actions={<ContactButtons message={message} whatsappLabel="ابعت صورة الاستيكر" />}
      >
        <p>{model.quickAnswer}</p>
      </PageHero>

      <Panel id="decode">
        <SectionHeading badge="اقرا الموديل" title={`معنى رقم موديل شاشة ${model.name}`} description={model.decode.intro} />
        <p dir="ltr" className="mb-5 text-center text-2xl font-extrabold tracking-widest text-sky-300 sm:text-4xl">
          {model.decode.code}
        </p>
        <dl dir="ltr" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {model.decode.parts.map((p) => (
            <div key={p.part} className={`${cardStyles} text-center`}>
              <dt className="text-xl font-extrabold text-white">{p.part}</dt>
              <dd dir="rtl" className="mt-2 text-sm leading-relaxed text-slate-300">{p.meaning}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{model.decode.note}</p>
      </Panel>

      {model.years && (
        <Panel id="years">
          <SectionHeading badge="سنة الإنتاج" title={model.years.title} description={model.years.intro} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {model.years.rows.map((r) => (
              <li key={r.code} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3">
                <span className="font-extrabold text-sky-300">{r.code}</span>
                <span className="text-sm text-slate-200">{r.meaning}</span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel id="models">
        <SectionHeading
          badge="جدول الموديلات"
          title={`موديلات شاشات ${model.name} في السوق المصري`}
          description={`راجعنا الموديلات دي من ${model.source}. القايمة مش كل موديلات ${model.name}، والموديلات بتتغير مع الوقت.`}
        />
        <div className="space-y-10">
          {model.groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-xl font-extrabold text-white">{g.title}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{g.intro}</p>
              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[600px] border-collapse text-right text-sm sm:text-base">
                  <thead>
                    <tr className="bg-slate-950/80 text-white">
                      <th scope="col" className="p-4 font-extrabold">السلسلة</th>
                      <th scope="col" className="p-4 font-extrabold">{model.slug === "tornado" ? "الموديلات" : "المقاسات (بوصة)"}</th>
                      <th scope="col" className="p-4 font-extrabold">الدقة</th>
                      <th scope="col" className="p-4 font-extrabold">الإضاءة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.rows.map((r) => (
                      <tr key={r.series} className="border-t border-white/10 align-top">
                        <th scope="row" className="p-4 font-bold text-slate-100"><bdi>{r.series}</bdi></th>
                        <td className="p-4 text-slate-300">{r.sizes}</td>
                        <td className="p-4 text-slate-300">{r.tech}</td>
                        <td className="p-4 text-sky-300">{r.light}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel id="faults">
        <SectionHeading
          badge="الأعطال حسب النوع"
          title={`أعطال متوقعة في شاشات ${model.name}`}
          description="نوع الإضاءة هو اللي بيحدد العطل المتوقع وطريقة تصليحه، أكتر من رقم الموديل نفسه."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {model.faults.map((f) => <InfoCard key={f.title} title={f.title}>{f.text}</InfoCard>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {FAULT_LINKS.map((l) => (
            <Link key={l.href} href={l.href} title={l.label} className={buttonStyles.ghost}>{l.label}</Link>
          ))}
        </div>
      </Panel>

      {model.sections.map((s) => (
        <Panel key={s.heading}>
          <SectionHeading title={s.heading} />
          <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          {s.links && (
            <div className="mt-6 flex flex-wrap gap-3">
              {s.links.map((l) => (
                <Link key={l.href} href={l.href} title={l.label} className={buttonStyles.ghost}>{l.label}</Link>
              ))}
            </div>
          )}
        </Panel>
      ))}

      <Panel id="prices">
        <SectionHeading
          badge="الأسعار"
          title={`أسعار ليدات وبانلات ${model.name} حسب المقاس`}
          description="أسعار استرشادية لشاشات LED العادية. شاشات OLED و Mini LED سعرها بعد الفحص."
        />
        <PriceTable />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/prices/calculator" title="حاسبة أسعار التصليح" className={buttonStyles.ghost}>حاسبة الأسعار</Link>
          <Link href={`/tv-repair/${model.slug}`} title={`صيانة شاشات ${model.name}`} className={buttonStyles.ghost}>صيانة شاشات {model.name}</Link>
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title={`أسئلة عن موديلات ${model.name}`} />
        <FaqList items={model.faqs} />
      </Panel>

      <Panel>
        <SectionHeading badge="ماركات تانية" title="كمّل في موسوعة الموديلات" />
        <div className="grid gap-4 sm:grid-cols-3">
          {MODEL_BRANDS.filter((m) => m.slug !== model.slug).map((m) => (
            <Link key={m.slug} href={`/tv-models/${m.slug}`} title={m.h1} className={`${cardStyles} block`}>
              <h3 className="text-lg font-extrabold text-white">موديلات {m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.cardText}</p>
            </Link>
          ))}
        </div>
      </Panel>

      <CtaPanel title="مش عارف تقرا الموديل؟" message={message}>
        <p>ابعت صورة الاستيكر على واتساب، أو اتصل على {PHONE_DISPLAY}، ونقولك نوع الشاشة وتكلفة العطل المتوقعة.</p>
      </CtaPanel>
    </PageContainer>
  );
}
