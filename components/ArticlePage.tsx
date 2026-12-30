import Link from "next/link";
import BranchesTable from "@/components/BranchesTable";
import JsonLd from "@/components/JsonLd";
import PriceTable from "@/components/PriceTable";
import {
  ContactButtons,
  CtaPanel,
  FaqList,
  FramedImage,
  InfoCard,
  NumberBadge,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
  cardStyles,
} from "@/components/ui";
import type { Article } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY } from "@/lib/site";

/** Shared layout for fault, guide, price-detail and home-repair pages. */
export default function ArticlePage({ article }: { article: Article }) {
  const message = article.message ?? `مرحبًا، عندي مشكلة: ${article.name}. الماركة والمقاس: `;
  const columns = article.table?.columns ?? ["اللي شايفه", "السبب الأقرب", "الحل"];

  return (
    <PageContainer>
      <JsonLd
        data={[
          articleSchema({
            path: article.path,
            title: article.h1,
            description: article.metaDescription,
            image: article.image.src,
            updatedAt: article.updatedAt,
          }),
          breadcrumbSchema([
            { name: "تصليح شاشات", path: "/tv-repair" },
            { name: article.name, path: article.path },
          ]),
        ]}
      />

      <nav aria-label="مسار الصفحة" className="text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" title="الرئيسية" className="hover:text-sky-300">الرئيسية</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/tv-repair" title="تصليح شاشات" className="hover:text-sky-300">تصليح شاشات</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">{article.name}</li>
        </ol>
      </nav>

      <PageHero
        badge={article.badge ?? "أعطال الشاشات"}
        title={article.h1}
        image={article.image}
        actions={<ContactButtons message={message} whatsappLabel="ابعت صورة العطل" />}
      >
        <p>{article.quickAnswer}</p>
      </PageHero>

      <Panel id="diagnosis">
        <SectionHeading badge={article.table?.badge ?? "تشخيص سريع"} title={article.table?.title ?? "اعرف السبب من شكل العطل"} />
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[600px] border-collapse text-right text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-950/80 text-white">
                <th scope="col" className="p-4 font-extrabold">{columns[0]}</th>
                <th scope="col" className="p-4 font-extrabold">{columns[1]}</th>
                <th scope="col" className="p-4 font-extrabold">{columns[2]}</th>
              </tr>
            </thead>
            <tbody>
              {article.diagnosis.map((row) => (
                <tr key={row.sign} className="border-t border-white/10 align-top">
                  <th scope="row" className="p-4 font-bold text-slate-100">{row.sign}</th>
                  <td className="p-4 text-sky-300">{row.cause}</td>
                  <td className="p-4 text-slate-300">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel id="steps">
        <SectionHeading
          badge={article.stepsIntro?.badge ?? "جرب بنفسك"}
          title={article.stepsIntro?.title ?? "خطوات تجربها قبل ما تطلب فني"}
          description={article.stepsIntro?.description ?? "كلها من بره ومن غير ما تفتح الشاشة. ما تفكش ضهر الشاشة بنفسك، لأن كارت الباور ممكن يفضل فيه كهربا حتى بعد فصل الفيشة."}
        />
        <ol className="space-y-4">
          {article.steps.map((step, i) => (
            <li key={step.title} className={`${cardStyles} flex gap-4`}>
              <NumberBadge value={i + 1} />
              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      {article.sections.map((section) => (
        <Panel key={section.heading}>
          <SectionHeading title={section.heading} />
          <div className={section.image ? "grid items-center gap-8 lg:grid-cols-2" : undefined}>
            <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
              {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            {section.image && (
              <FramedImage src={section.image.src} alt={section.image.alt} className="aspect-video" />
            )}
          </div>
          {section.bullets && (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {section.bullets.map((b) => <InfoCard key={b.title} title={b.title}>{b.text}</InfoCard>)}
            </div>
          )}
          {section.links && (
            <div className="mt-6 flex flex-wrap gap-3">
              {section.links.map((l) => (
                <Link key={l.href} href={l.href} title={l.label} className={buttonStyles.ghost}>{l.label}</Link>
              ))}
            </div>
          )}
        </Panel>
      ))}

      {article.price && (
        <Panel id="prices">
          <SectionHeading badge="الأسعار" title={article.priceTitle ?? `تكلفة إصلاح عطل: ${article.name}`} description={article.priceNote} />
          <PriceTable show={article.price} />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            الأسعار استرشادية، والسعر النهائي بيتحدد بعد الفحص وقبل ما نبدأ. شوف{" "}
            <Link href="/prices" title="أسعار تصليح الشاشات" className="text-sky-300 underline-offset-4 hover:underline">
              كل أسعار تصليح الشاشات
            </Link>
            .
          </p>
        </Panel>
      )}

      {article.showBranches && (
        <Panel id="branches">
          <SectionHeading badge="عناوين الفروع" title="أقرب فرع ليك" />
          <BranchesTable />
        </Panel>
      )}

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title={`أسئلة عن ${article.name}`} />
        <FaqList items={article.faqs} />
      </Panel>

      <Panel>
        <SectionHeading badge="اقرأ كمان" title="صفحات هتفيدك" />
        <div className="grid gap-4 sm:grid-cols-2">
          {article.related.map((r) => (
            <Link key={r.href} href={r.href} title={r.label} className={`${cardStyles} block`}>
              <h3 className="text-lg font-extrabold text-white">{r.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{r.text}</p>
            </Link>
          ))}
        </div>
      </Panel>

      <CtaPanel title={article.ctaTitle ?? "جربت الخطوات والعطل لسه موجود؟"} message={message}>
        <p>
          ابعت صورة أو فيديو للشاشة مع الماركة والمقاس على واتساب، أو اتصل على {PHONE_DISPLAY}، ونقولك
          رأي مبدئي قبل أي زيارة.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
