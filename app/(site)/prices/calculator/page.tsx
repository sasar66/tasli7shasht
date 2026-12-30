import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PriceCalculator from "@/components/PriceCalculator";
import {
  CtaPanel,
  FaqList,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
} from "@/components/ui";
import { PRICES_YEAR } from "@/lib/prices";
import { breadcrumbSchema } from "@/lib/schema";
import { getCanonicalUrl } from "@/lib/site";

const PATH = "/prices/calculator";
const TITLE = `حاسبة أسعار تصليح الشاشات ${PRICES_YEAR}`;
const DESCRIPTION =
  "احسب تكلفة تصليح شاشتك في ثواني: اختار الماركة والمقاس والعطل، وشوف السعر التقريبي لتغيير الليدات أو البانل بالجنيه، وابعته على واتساب.";
const IMAGE = { src: "/guides/calculator.webp", alt: "حاسبة أسعار تصليح شاشات التلفزيون حسب المقاس والعطل" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: getCanonicalUrl(PATH) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: getCanonicalUrl(PATH), type: "website", locale: "ar_EG", images: [IMAGE.src] },
};

const FAQS = [
  { question: "السعر اللي بيطلع في الحاسبة نهائي؟", answer: "لأ، ده مدى استرشادي حسب المقاس والعطل. السعر النهائي بيتحدد بعد الفحص ومعرفة الموديل ورقم القطعة، وبنقولهولك قبل ما نبدأ." },
  { question: "ليه مفيش سعر لأعطال الباور والسوفت وير؟", answer: "لأن نفس العرض ممكن يكون وراه قطعة صغيرة أو بوردة كاملة. بدل ما نكتب رقم مش مظبوط، بنفحص الأول ونقولك." },
  { question: "أعرف مقاس الشاشة إزاي؟", answer: "قيس بالمتر من ركن الشاشة للركن المقابل بالميل، من غير الإطار، واقسم الرقم بالسنتيمتر على 2.54. مثلًا 109 سم يعني 43 بوصة تقريبًا." },
  { question: "الماركة بتغير السعر؟", answer: "أيوه جوه المدى نفسه. القطع المنتشرة بتقرب من أول المدى، والموديلات النادرة أو الحديثة بتقرب من آخره." },
];

export default function CalculatorPage() {
  return (
    <PageContainer>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: TITLE,
            description: DESCRIPTION,
            url: getCanonicalUrl(PATH),
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            inLanguage: "ar",
            isAccessibleForFree: true,
          },
          breadcrumbSchema([
            { name: "أسعار تصليح الشاشات", path: "/prices" },
            { name: "حاسبة الأسعار", path: PATH },
          ]),
        ]}
      />
      <PageHero badge="تقدير فوري ومجاني" title={TITLE} image={IMAGE}>
        <p>اختار الماركة والمقاس واللي بيحصل في الشاشة، وهيظهر لك السعر التقريبي على طول، من غير ما تسيب رقمك.</p>
      </PageHero>
      <Panel id="calculator">
        <PriceCalculator />
      </Panel>
      <Panel>
        <SectionHeading title="إزاي تاخد تقدير أدق؟" />
        <div className="grid gap-5 md:grid-cols-3">
          <InfoCard index={1} title="صوّر استيكر الموديل">موجود على ضهر الشاشة، وفيه الموديل اللي بيحدد نوع الليدات والبانل.</InfoCard>
          <InfoCard index={2} title="صوّر العطل والشاشة شغالة">فيديو قصير بيوضح اللون أو الخطوط أو الرعشة أحسن من الوصف.</InfoCard>
          <InfoCard index={3} title="قول لنا حصل إيه قبلها">وقعة أو قطع كهربا أو سائل، كل ده بيغير التشخيص.</InfoCard>
        </div>
        <div className="mt-6">
          <Link href="/prices" title="أسعار تصليح الشاشات" className={buttonStyles.ghost}>شوف جدول الأسعار كامل</Link>
        </div>
      </Panel>
      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title="أسئلة عن حاسبة الأسعار" />
        <FaqList items={FAQS} />
      </Panel>
      <CtaPanel title="عايز سعر أدق لشاشتك؟" message="مرحبًا، عايز أعرف سعر تصليح شاشتي. الموديل: ">
        <p>ابعت صورة استيكر الموديل وصورة العطل على واتساب، ونرد عليك بتقدير أقرب.</p>
      </CtaPanel>
    </PageContainer>
  );
}
