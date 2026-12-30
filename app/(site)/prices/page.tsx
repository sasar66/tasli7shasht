import type { Metadata } from "next";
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
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
  cardStyles,
} from "@/components/ui";
import { articlesIn } from "@/lib/articles";
import {
  LED_PRICES_URL,
  PANEL_PRICES_URL,
  PRICES_UPDATED_AT,
  PRICES_YEAR,
} from "@/lib/prices";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

const PATH = "/prices";
const TITLE = `أسعار تصليح شاشات التلفزيون في المنزل بالقاهرة ${PRICES_YEAR}`;
const DESCRIPTION = `جدول أسعار تصليح الشاشات ${PRICES_YEAR} بالجنيه: تغيير الليدات والبانل من 32 لـ 85 بوصة، وإمتى التصليح أوفر من شاشة جديدة. اتصل ${PHONE_DISPLAY}`;
const IMAGE = { src: "/guides/prices.webp", alt: "أسعار تصليح شاشات التلفزيون في القاهرة حسب المقاس ونوع العطل" };
const MESSAGE = "مرحبًا، عايز أعرف سعر تصليح شاشتي. الماركة والمقاس والعطل: ";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: getCanonicalUrl(PATH) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: getCanonicalUrl(PATH), type: "article", locale: "ar_EG", images: [IMAGE.src] },
};

const FACTORS = [
  { title: "نوع العطل", text: "ده أكبر فرق في السعر. تغيير الليدات أرخص بكتير من تغيير البانل في نفس المقاس، علشان كده التشخيص الصح بيوفر عليك." },
  { title: "مقاس الشاشة", text: "كل ما الشاشة تكبر، مساطر الليدات بتزيد والبانل بيغلى، وفك الشاشة ونقلها بيحتاجوا حرص أكتر." },
  { title: "الموديل ورقم القطعة", text: "شاشتين 55 بوصة من نفس الماركة ممكن يكون سعر البانل فيهم مختلف. الرقم اللي على القطعة هو اللي بيحسم." },
  { title: "توفر القطعة", text: "القطعة المنتشرة في السوق سعرها أقرب لأول المدى. والموديل القديم أو النادر ممكن قطعته تبقى أغلى أو مش موجودة." },
];

const FAULT_COST = [
  { fault: "صوت شغال ومفيش صورة", part: "الليدات غالبًا", price: "حسب جدول الليدات" },
  { fault: "الصورة زرقا أو إضاءتها ضعيفة", part: "إعدادات أو ليدات", price: "من غير قطع غيار، أو جدول الليدات" },
  { fault: "كسر أو شرخ في الشاشة", part: "البانل", price: "حسب جدول البانل" },
  { fault: "خطوط رأسية أو أفقية", part: "كابل أو تيكون أو بانل", price: "بعد الفحص" },
  { fault: "الشاشة مش بتفتح ولا لمبة", part: "الباور غالبًا", price: "بعد الفحص" },
  { fault: "تهنيج أو واي فاي أو تطبيقات", part: "سوفت وير أو مين بورد", price: "بعد الفحص" },
];

const FAQS = [
  { question: "تصليح شاشة التلفزيون بيتكلف كام؟", answer: "حسب العطل والمقاس. تغيير الليدات بيبدأ من 700 جنيه لمقاس 32 بوصة، وتغيير البانل بيبدأ من 2,000 جنيه لنفس المقاس. الأسعار استرشادية وبتتأكد بعد الفحص." },
  { question: "سعر تغيير ليدات شاشة 43 بوصة كام؟", answer: "من 1,000 لـ 1,500 جنيه تقريبًا، حسب الموديل وعدد مساطر الليدات." },
  { question: "سعر تغيير بانل شاشة 55 بوصة كام؟", answer: "من 7,000 لـ 13,000 جنيه تقريبًا، حسب رقم البانل ودقة الصورة وتوفره. قارنه بسعر شاشة جديدة قبل ما تقرر." },
  { question: "الشاشة المكسورة بتتصلح ولا لازم بانل جديد؟", answer: "البانل المكسور مش بيتلحم ولا بيتصلح، الحل تغييره. ولو سعره قريب من سعر شاشة جديدة، هنقولك إن الجديدة أوفر." },
  { question: "رسوم الكشف في البيت كام؟", answer: "اسأل عنها على واتساب قبل ما تأكد الميعاد، وقول لنا منطقتك، علشان تبقى عارفها قبل ما الفني يتحرك." },
  { question: "التصليح عليه ضمان؟", answer: "أيوه، على العطل اللي اتصلح أو القطعة اللي اتركبت، حسب المتفق عليه وقت التسليم وشروط الضمان المنشورة على الموقع. واحتفظ بالفاتورة." },
];

export default function PricesPage() {
  return (
    <PageContainer>
      <JsonLd
        data={[
          articleSchema({ path: PATH, title: TITLE, description: DESCRIPTION, image: IMAGE.src, updatedAt: PRICES_UPDATED_AT }),
          breadcrumbSchema([{ name: "أسعار تصليح الشاشات", path: PATH }]),
        ]}
      />

      <PageHero
        badge={`أسعار ${PRICES_YEAR} بالجنيه المصري`}
        title={TITLE}
        image={IMAGE}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <ContactButtons message={MESSAGE} whatsappLabel="اعرف سعر شاشتك" />
            <Link href="/prices/calculator" title="حاسبة أسعار التصليح" className={buttonStyles.ghost}>حاسبة الأسعار</Link>
          </div>
        }
      >
        <p>
          تغيير ليدات الشاشة في القاهرة بيبدأ من 700 جنيه لمقاس 32 بوصة، ومقاس 43 من 1,000 لـ 1,500
          جنيه، ومقاس 55 من 1,800 لـ 2,800 جنيه. وتغيير البانل بيبدأ من 2,000 جنيه لمقاس 32 بوصة.
        </p>
        <p>دي أسعار استرشادية، والسعر النهائي بتعرفه بعد الفحص وقبل ما نبدأ أي شغل.</p>
      </PageHero>

      <Panel id="table">
        <SectionHeading
          badge="جدول الأسعار"
          title={`أسعار تغيير الليدات والبانلات حسب المقاس ${PRICES_YEAR}`}
          description="دوّر على مقاس شاشتك، وقارن بين العمودين علشان تعرف قد إيه نوع العطل بيفرق في التكلفة."
        />
        <PriceTable />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link href={LED_PRICES_URL} title="أسعار تغيير ليدات الشاشات" className={`${cardStyles} block`}>
            <h3 className="text-lg font-extrabold text-white">أسعار تغيير الليدات بالتفصيل</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">علامات تلف الليدات، وليه بنغير الطقم كله، وإيه اللي بيزود السعر.</p>
          </Link>
          <Link href={PANEL_PRICES_URL} title="أسعار تغيير بانلات الشاشات" className={`${cardStyles} block`}>
            <h3 className="text-lg font-extrabold text-white">أسعار تغيير البانل بالتفصيل</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">علامات تلف البانل، ورقم البانل، وإمتى التغيير يستاهل.</p>
          </Link>
        </div>
      </Panel>

      <Panel id="faults">
        <SectionHeading
          badge="حسب العطل"
          title="العطل عندك هيحتاج إيه؟"
          description="مش كل عطل محتاج قطعة غالية. الجدول ده بيقولك القطعة المتوقعة، وفين نقدر نكتب سعر وفين لازم فحص الأول."
        />
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[520px] border-collapse text-right text-sm sm:text-base">
            <thead>
              <tr className="bg-slate-950/80 text-white">
                <th scope="col" className="p-4 font-extrabold">العطل</th>
                <th scope="col" className="p-4 font-extrabold">القطعة المتوقعة</th>
                <th scope="col" className="p-4 font-extrabold">السعر</th>
              </tr>
            </thead>
            <tbody>
              {FAULT_COST.map((r) => (
                <tr key={r.fault} className="border-t border-white/10">
                  <th scope="row" className="p-4 font-bold text-slate-100">{r.fault}</th>
                  <td className="p-4 text-sky-300">{r.part}</td>
                  <td className="p-4 text-slate-300">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {articlesIn("faults").map((f) => (
            <Link key={f.slug} href={`/faults/${f.slug}`} title={f.name} className={buttonStyles.ghost}>{f.name}</Link>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading title="ليه السعر مدى مش رقم واحد؟" />
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
            <p>
              شاشة التلفزيون طبقات فوق بعض: البانل اللي بيرسم الصورة، ووراه طبقات بتوزع الضوء، ووراها
              مساطر الليدات، وفي الضهر كارت الباور والمين بورد والتيكون. وكل قطعة فيهم ليها سعر مختلف.
            </p>
            <p>
              علشان كده لما حد يقولك سعر ثابت في التليفون من غير ما يعرف الموديل، يبقى بيخمن. إحنا بنكتب
              المدى علشان تبقى عارف الحدود، والفحص بيحدد الرقم.
            </p>
          </div>
          <FramedImage src="/guides/tv-layers.webp" alt="طبقات شاشة LED من الداخل: البانل وطبقات توزيع الضوء ومساطر الليدات" className="aspect-video" />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {FACTORS.map((f, i) => <InfoCard key={f.title} index={i + 1} title={f.title}>{f.text}</InfoCard>)}
        </div>
      </Panel>

      <Panel id="worth-it">
        <SectionHeading title="تصلّح الشاشة ولا تشتري جديدة؟" />
        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard title="التصليح غالبًا أوفر لو">
            العطل ليدات أو باور أو كابل أو سوفت وير، والبانل سليم، والشاشة مقاسها 43 بوصة أو أكبر وحالتها كويسة.
          </InfoCard>
          <InfoCard title="الشاشة الجديدة غالبًا أوفر لو">
            البانل مكسور وسعره قرّب من سعر شاشة جديدة بنفس المقاس، أو الشاشة قديمة وفيها أكتر من عطل في نفس الوقت.
          </InfoCard>
        </div>
        <p className="mt-6 text-sm leading-8 text-slate-300 sm:text-base">
          قاعدة عملية تساعدك: لو التصليح هيعدي نص سعر شاشة جديدة بنفس المقاس، قارن كويس قبل ما توافق.
          ولو شاشتك لسه في ضمان الشركة، ابدأ بالخدمة الرسمية علشان متخسرش الضمان.
        </p>
      </Panel>

      <Panel id="home">
        <SectionHeading title="التصليح في البيت ولا في الفرع؟" />
        <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
          <p>
            أغلب الأعطال بتتصلح في البيت قدامك. الفني بيفحص، ويقولك العطل والتكلفة، وما بيبدأش غير لما
            توافق. ولو العطل محتاج الورشة، زي بعض المقاسات الكبيرة، بننقل الشاشة واقفة ومتغلفة للفرع.
          </p>
          <p>
            قبل ما توافق على أي عرض سعر، منّا أو من غيرنا، اسأل عن أربع حاجات: السعر شامل المصنعية؟
            القطعة جديدة ولا مستعملة؟ الضمان على إيه وقد إيه؟ ورسوم الزيارة كام؟ وتفاصيل الضمان عندنا في{" "}
            <Link href="/warranty-terms" title="شروط الضمان" className="text-sky-300 underline-offset-4 hover:underline">شروط الضمان</Link>.
          </p>
        </div>
      </Panel>

      <Panel id="branches">
        <SectionHeading badge="عناوين الفروع" title="أقرب فرع لتصليح شاشتك" />
        <BranchesTable />
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title="أسئلة عن أسعار تصليح الشاشات" />
        <FaqList items={FAQS} />
      </Panel>

      <CtaPanel title="اعرف سعر شاشتك قبل ما تنزل من البيت" message={MESSAGE}>
        <p>ابعت صورة استيكر الموديل وصورة العطل على واتساب، ونقولك رأي مبدئي وسعر تقريبي.</p>
      </CtaPanel>
    </PageContainer>
  );
}
