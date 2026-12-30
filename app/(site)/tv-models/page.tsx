import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  ContactButtons,
  CtaPanel,
  FaqList,
  NumberBadge,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
  cardStyles,
} from "@/components/ui";
import { MODELS_CHECKED_AT, MODEL_BRANDS } from "@/lib/models";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

const PATH = "/tv-models";
const TITLE = "موسوعة موديلات الشاشات: اعرف موديل شاشتك";
const H1 = "موسوعة موديلات شاشات التلفزيون";
const DESCRIPTION = `إزاي تعرف موديل شاشتك ونوع إضاءتها؟ شرح أرقام موديلات سامسونج و LG وتوشيبا وتورنيدو، والمقاسات والأعطال وأسعار القطع. اتصل ${PHONE_DISPLAY}`;
const IMAGE = { src: "/guides/tv-models.webp", alt: "موسوعة موديلات شاشات سامسونج و LG وتوشيبا وتورنيدو" };
const MESSAGE = "مرحبًا، عايز أعرف نوع شاشتي وقطعها. الموديل: ";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: getCanonicalUrl(PATH) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: getCanonicalUrl(PATH), type: "article", locale: "ar_EG", images: [IMAGE.src] },
};

const FIND_STEPS = [
  { title: "استيكر الضهر", text: "أدق مكان. فيه الموديل الكامل والسيريال والجهد. صوّره كله، مش أول رقم بس." },
  { title: "الإعدادات", text: "في الشاشات السمارت: الدعم أو «حول». مفيد لو الشاشة متعلقة ومش عارف توصل للضهر." },
  { title: "الكرتونة أو الفاتورة", text: "لو الاستيكر اتمسح. اتأكد إن الكرتونة لنفس الشاشة." },
  { title: "رقم القطعة نفسها", text: "لو الشاشة مفتوحة عند فني، الرقم اللي على البانل أو البوردة هو المرجع عند الشراء." },
];

const TECHS = [
  { tech: "LED و UHD", light: "ليدات ورا البانل أو على الحافة", repair: "طقم الليدات بيتغير" },
  { tech: "QLED و QNED و NANO", light: "ليدات مع طبقة ألوان", repair: "طقم الليدات بيتغير بحرص على الطبقة" },
  { tech: "Mini LED و Neo QLED", light: "ليدات صغيرة في مناطق كتير", repair: "فحص متخصص والسعر بعده" },
  { tech: "OLED", light: "كل بيكسل بينور نفسه", repair: "مفيش ليدات، والعطل في البانل أو الكروت" },
];

const FAQS = [
  { question: "ليه الفني بيطلب الموديل قبل السعر؟", answer: "لأن نفس المقاس ممكن يكون فيه أكتر من طقم ليدات وأكتر من بانل. الموديل بيقلل التخمين في السعر والقطعة." },
  { question: "الموديل هو نفسه السيريال؟", answer: "لأ. الموديل مشترك بين كل الشاشات من نفس النوع، والسيريال رقم خاص بشاشتك انت بس." },
  { question: "أقدر أعرف نوع الشاشة من شكلها؟", answer: "صعب. شاشات كتير شكلها واحد ونوعها مختلف. الموديل هو اللي بيحسم." },
  { question: "ماركتي مش من الأربعة، تتصلح؟", answer: "أيوه. بنصلح كمان ATA وجاك ويونيون اير وغيرهم، وصفحات الماركات فيها التفاصيل." },
];

export default function TvModelsPage() {
  return (
    <PageContainer>
      <JsonLd
        data={[
          articleSchema({ path: PATH, title: H1, description: DESCRIPTION, image: IMAGE.src, updatedAt: MODELS_CHECKED_AT }),
          breadcrumbSchema([{ name: "موسوعة الموديلات", path: PATH }]),
        ]}
      />

      <PageHero
        badge="دليل الموديلات"
        title={H1}
        image={IMAGE}
        actions={<ContactButtons message={MESSAGE} whatsappLabel="ابعت صورة الاستيكر" />}
      >
        <p>
          رقم الموديل بيقولك 3 حاجات: مقاس الشاشة، ونوعها، والجيل بتاعها. وده اللي بيحدد القطعة
          المناسبة وسعرها. اختار ماركتك علشان تعرف تقرا الرقم، وتشوف الموديلات الموجودة في السوق
          المصري بنوع إضاءتها.
        </p>
      </PageHero>

      <Panel id="brands">
        <SectionHeading badge="اختار الماركة" title="موديلات الشاشات حسب الماركة" />
        <div className="grid gap-5 sm:grid-cols-2">
          {MODEL_BRANDS.map((m) => (
            <Link key={m.slug} href={`/tv-models/${m.slug}`} title={m.h1} className={`${cardStyles} block`}>
              <h3 className="text-xl font-extrabold text-white">موديلات شاشات {m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{m.cardText}</p>
              <p className="mt-3 text-sm text-sky-300">مثال: <bdi>{m.decode.code}</bdi></p>
            </Link>
          ))}
        </div>
      </Panel>

      <Panel id="find">
        <SectionHeading badge="فين الموديل؟" title="إزاي تعرف موديل الشاشة؟" />
        <ol className="grid gap-4 md:grid-cols-2">
          {FIND_STEPS.map((s, i) => (
            <li key={s.title} className={`${cardStyles} flex gap-4`}>
              <NumberBadge value={i + 1} />
              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel id="tech">
        <SectionHeading
          badge="أنواع الشاشات"
          title="نوع الشاشة بيغير التصليح إزاي؟"
          description="الأسماء التجارية كتير، بس من ناحية التصليح السؤال واحد: فيه ليدات ورا الصورة ولا لأ؟"
        />
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[560px] border-collapse text-right text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-950/80 text-white">
                <th scope="col" className="p-4 font-extrabold">النوع</th>
                <th scope="col" className="p-4 font-extrabold">الإضاءة</th>
                <th scope="col" className="p-4 font-extrabold">التصليح</th>
              </tr>
            </thead>
            <tbody>
              {TECHS.map((t) => (
                <tr key={t.tech} className="border-t border-white/10 align-top">
                  <th scope="row" className="p-4 font-bold text-slate-100">{t.tech}</th>
                  <td className="p-4 text-slate-300">{t.light}</td>
                  <td className="p-4 text-sky-300">{t.repair}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/guides/backlight-repair" title="إصلاح الباك لايت" className={buttonStyles.ghost}>إصلاح الباك لايت</Link>
          <Link href="/guides/backlight-vs-panel" title="باك لايت ولا بانل" className={buttonStyles.ghost}>باك لايت ولا بانل؟</Link>
          <Link href="/prices" title="أسعار التصليح" className={buttonStyles.ghost}>أسعار التصليح</Link>
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title="أسئلة عن موديلات الشاشات" />
        <FaqList items={FAQS} />
      </Panel>

      <CtaPanel title="عرفت الموديل؟ ابعته" message={MESSAGE}>
        <p>ابعت الموديل مع وصف العطل على واتساب، أو اتصل على {PHONE_DISPLAY}، ونقولك القطعة المتوقعة وسعرها.</p>
      </CtaPanel>
    </PageContainer>
  );
}
