import JsonLd from "@/components/JsonLd";
import LocalLinks from "@/components/LocalLinks";
import { serviceSchema } from "@/lib/schema";
import {
  BackToServicesLink,
  ContactButtons,
  CtaPanel,
  FramedImage,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  ReviewCard,
  SectionHeading,
} from "@/components/ui";

const WHATSAPP_MESSAGE =
  "مرحبًا، أرغب في الاستفسار عن خدمة تركيب الدش وضبط الإشارة.";

const MARKET_STRENGTH_CARDS = [
  {
    title: "خبرة عملية في مختلف أنظمة الدش",
    description:
      "نتعامل مع أطباق الدش بمختلف مقاساتها، والأنظمة الفردية والمركزية، وضبط الأقمار الصناعية والرسيفرات الحديثة والقديمة بدقة تضمن استقرار القنوات.",
  },
  {
    title: "معالجة جذرية لمشاكل الإشارة والتقطيع",
    description:
      "نبحث عن السبب الحقيقي وراء ضعف الإشارة أو انقطاعها: ميل في الطبق، أو تلف في العدسة والكابل، أو تثبيت غير محكم أمام الرياح.",
  },
  {
    title: "التزام بالتفاصيل وسرعة في الإنجاز",
    description:
      "ترتيب القنوات وتنظيم الأسلاك وتأمين نقاط التثبيت بعناية، مع خطوات واضحة للتواصل والمتابعة من البداية للنهاية.",
  },
];

const SHOWCASE_IMAGES = [
  {
    src: "/dish-1.webp",
    alt: "تثبيت طبق الدش وضبط زاوية الالتقاط بدقة",
    caption: "تثبيت متين وضبط إشارة",
  },
  {
    src: "/dish-2.webp",
    alt: "فحص كابلات الدش والعدسات وتقليل التقطيع",
    caption: "توصيلات محكمة وكابلات منظمة",
  },
  {
    src: "/dish-3.webp",
    alt: "برمجة الرسيفر وترتيب القنوات بوضوح",
    caption: "برمجة وترتيب سهل للقنوات",
  },
];

const DISH_REVIEWS = [
  {
    name: "طارق إبراهيم",
    area: "تركيب طبق وضبط إشارة",
    comment:
      "كان عندنا تقطيع مستمر في القنوات مع أي نسمة هواء، وبعد إعادة تثبيت الطبق وضبط الإشارة بقت الصورة ثابتة وممتازة.",
  },
  {
    name: "هاني منصور",
    area: "صيانة كابلات وبرمجة رسيفر",
    comment:
      "المشكلة كانت في توصيل الكابل وتوزيع الإشارة على أكتر من غرفة، واتحلت بهدوء ووضوح، والقنوات اتبرمجت وتنظمت بشكل مريح.",
  },
  {
    name: "وليد سعيد",
    area: "تركيب دش منزلي جديد",
    comment:
      "من أول تواصل على واتساب لحد ما خلص التركيب، كل حاجة كانت واضحة والاهتمام بالتفاصيل باين في التثبيت وتنظيم السلك.",
  },
  {
    name: "عمرو عادل",
    area: "ضبط أقمار وتثبيت قاعدة",
    comment:
      "القاعدة القديمة كانت مهزوزة وبتأثر على الإشارة، تم تأمين التثبيت وضبط الزوايا كويس جدًا، والنتيجة فرقت بوضوح.",
  },
];

const WHY_HOME_DISH_POINTS = [
  {
    title: "مشاهدة مستقرة دون الاعتماد على الإنترنت",
    description:
      "الدش يعمل مباشرة عبر الأقمار الصناعية دون أن يتأثر ببطء الإنترنت أو الضغط على الشبكة في أوقات الذروة.",
  },
  {
    title: "وضوح القنوات وتنوع المحتوى للأسرة",
    description:
      "وصول مباشر لمجموعة واسعة من القنوات الإخبارية والرياضية والترفيهية بجودة صورة وصوت مناسبة لكل أفراد الأسرة.",
  },
  {
    title: "مرونة التوزيع على أكثر من غرفة",
    description:
      "تخطيط التوصيلات والتوزيع الداخلي ليناسب غرفة المعيشة أو الغرف المختلفة مع الحفاظ على استقرار الإشارة.",
  },
  {
    title: "تكلفة واضحة واعتمادية طويلة المدى",
    description:
      "مع التركيب السليم والكابلات المناسبة يصبح النظام عمليًا واقتصاديًا على المدى الطويل مع صيانة بسيطة عند الحاجة.",
  },
];

export default function DishInstallationPage() {
  return (
    <PageContainer>
      <JsonLd data={serviceSchema("/dish-installation")} />
      <PageHero
        badge="تركيب وضبط إشارة"
        title="تركيب دش وضبط إشارة يعتمد على الخبرة والدقة في التنفيذ"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <ContactButtons
              message={WHATSAPP_MESSAGE}
              whatsappLabel="اطلب تركيب أو صيانة عبر واتساب"
            />
            <BackToServicesLink />
          </div>
        }
      >
        <p>
          الفارق الحقيقي لا يكون في مجرد تركيب الطبق، بل في دقة الضبط وثبات
          الإشارة وجودة التفاصيل التي تمنع المشاكل المتكررة.
        </p>
      </PageHero>

      <Panel>
        <SectionHeading badge="قوتنا في سوق العمل" title="ثلاث ركائز توضح أسلوب عملنا" />
        <div className="grid gap-5 md:grid-cols-3">
          {MARKET_STRENGTH_CARDS.map((card, idx) => (
            <InfoCard key={card.title} title={card.title} index={idx + 1}>
              {card.description}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              flush
              badge="ما يميزنا"
              title="لماذا نختلف في خدمات الدش وضبط الإشارة؟"
              description={
                <>
                  كثير من مشاكل الدش تعود إلى التثبيت السريع غير المحكم أو إهمال
                  فحص الكابل والعدسة. نتعامل مع كل تركيب كمنظومة متكاملة توازن بين
                  قوة الإشارة وأمان التثبيت وسهولة الاستخدام، ونسلّم الخدمة جاهزة
                  للتشغيل الفوري.
                </>
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {SHOWCASE_IMAGES.map((img) => (
              <figure key={img.src} className="space-y-2.5">
                <FramedImage
                  src={img.src}
                  alt={img.alt}
                  className="h-48 sm:h-52"
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                />
                <figcaption className="text-center text-sm font-bold text-sky-300">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="ليه تركب دش في بيتك؟"
          title="فوائد عملية تجعل الدش اختيارًا مناسبًا لمنزلك"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {WHY_HOME_DISH_POINTS.map((point) => (
            <InfoCard key={point.title} title={point.title}>
              {point.description}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="آراء العملاء"
          title="تجارب عملائنا بعد التركيب وضبط الإشارة"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {DISH_REVIEWS.map((review) => (
            <ReviewCard
              key={review.name}
              quote={review.comment}
              name={review.name}
              meta={review.area}
            />
          ))}
        </div>
      </Panel>

      <LocalLinks service="dish" />

      <CtaPanel
        title="الإشارة بتقطع أو محتاج تركب دش جديد؟ كلمنا دلوقتي"
        message={WHATSAPP_MESSAGE}
      >
        <p>
          ابعتلنا على واتساب وقولنا محتاج إيه — تركيب طبق جديد، ضبط إشارة
          وتثبيت، فحص الكابلات، أو برمجة الرسيفر — وهنرتب معاك الخطوات بسرعة.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
