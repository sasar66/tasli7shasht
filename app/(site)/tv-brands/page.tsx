import type { Metadata } from "next";
import BrandCard from "@/components/BrandCard";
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
} from "@/components/ui";
import { BRANDS } from "@/lib/brands";
import { breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

const TITLE = `أنواع الشاشات اللي بنصلحها | صيانة شاشات كل الماركات | ${PHONE_DISPLAY}`;
const DESCRIPTION = `اتصل ${PHONE_DISPLAY} — صيانة شاشات تلفزيون سامسونج و LG وتوشيبا وتورنيدو و ATA وجاك ويونيون اير، LED و OLED و QLED وسمارت، بالمنزل أو في أقرب فرع.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: getCanonicalUrl("/tv-brands") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: getCanonicalUrl("/tv-brands"),
    type: "website",
    locale: "ar_EG",
    images: [BRANDS.find((b) => b.image)?.image?.src ?? "/hero-side.webp"],
  },
};

const SCREEN_TYPES = [
  {
    title: "شاشات LED",
    text: "الأكثر انتشارًا. أشهر أعطالها في الإضاءة الخلفية (الليد) والباور، وأغلبها إصلاحه اقتصادي.",
  },
  {
    title: "شاشات LCD",
    text: "الشاشات الأقدم. بنصلح الباور والبوردة والإضاءة، وبنقولك بصراحة لو الإصلاح مش مستاهل.",
  },
  {
    title: "شاشات OLED",
    text: "كل بكسل بينور لوحده ومفيهاش إضاءة خلفية. أعطالها غالبًا في الباور أو البوردة أو البانل.",
  },
  {
    title: "شاشات QLED و Mini LED",
    text: "إضاءة أقوى وتفاصيل أكتر، ومحتاجة فك وتركيب بحرص لأن البانل رفيع وحساس.",
  },
  {
    title: "الشاشات السمارت والأندرويد",
    text: "بطء، أو تطبيقات بتقفل، أو واي فاي مش بيوصل. تحديث وإعادة ضبط في أغلب الحالات.",
  },
  {
    title: "شاشات العرض في المحلات",
    text: "شاشات شغالة ساعات طويلة كل يوم، بنصلحها قبل الفتح أو بعد القفل.",
  },
];

const FAQS = [
  {
    question: "بتصلحوا أنهي ماركات شاشات؟",
    answer:
      "سامسونج، LG، توشيبا، تورنيدو، ATA، جاك، يونيون اير، وكمان شارب و TCL وشاومي وغيرها.",
  },
  {
    question: "إنتم توكيل لأي ماركة؟",
    answer:
      "لأ، إحنا مركز صيانة مستقل بنصلح كل الماركات. ولو شاشتك لسه في ضمان الشركة، روح للخدمة الرسمية الأول.",
  },
  {
    question: "بتصلحوا الشاشات في البيت؟",
    answer: "أيوه، أغلب الأعطال بتتصلح في البيت، والأكبر في أقرب فرع ليك.",
  },
];

export default function TvBrandsPage() {
  const whatsappMessage = "مرحبًا، عندي شاشة محتاجة صيانة.";
  return (
    <PageContainer>
      <JsonLd data={breadcrumbSchema([{ name: "أنواع الشاشات", path: "/tv-brands" }])} />

      <PageHero
        badge="أنواع الشاشات اللي بنصلحها"
        title="صيانة شاشات التلفزيون لكل الماركات"
        actions={<ContactButtons message={whatsappMessage} />}
      >
        <p>
          بنصلح شاشات التلفزيون بكل ماركاتها وأنواعها: LED و LCD و OLED و QLED
          والسمارت. اختار ماركة شاشتك وهتلاقي أشهر أعطالها وحلها، وعناوين كل
          فروعنا علشان تختار الأقرب ليك.
        </p>
      </PageHero>

      <Panel>
        <SectionHeading
          badge={`${BRANDS.length} ماركات`}
          title="اختار ماركة شاشتك"
          description="ماركتك مش موجودة؟ ابعت لنا صورة الشاشة والموديل على واتساب ونقولك على طول."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="حسب التكنولوجيا"
          title="أنواع الشاشات اللي بنصلحها"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCREEN_TYPES.map((t) => (
            <InfoCard key={t.title} title={t.title}>
              {t.text}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title="أسئلة عن صيانة الشاشات" />
        <FaqList items={FAQS} />
      </Panel>

      <CtaPanel title="شاشتك فيها عطل؟" message={whatsappMessage}>
        <p>
          ابعت صورة أو فيديو للعطل والموديل على واتساب {PHONE_DISPLAY}، ونحدد معاك
          أقرب فرع أو ميعاد زيارة.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
