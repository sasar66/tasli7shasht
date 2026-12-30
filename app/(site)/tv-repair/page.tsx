import JsonLd from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";
import {
  BackToServicesLink,
  ContactButtons,
  CtaPanel,
  FaqList,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  ReviewCard,
  SectionHeading,
  cardStyles,
} from "@/components/ui";
import Image from "next/image";
import BrandCard from "@/components/BrandCard";
import { BRANDS } from "@/lib/brands";
import { ARTICLES } from "@/lib/articles";
import Link from "next/link";

const WHATSAPP_MESSAGE =
  "مرحبًا، أرغب في الاستفسار عن خدمة تصليح شاشات التلفزيون.";

const TV_REVIEWS = [
  {
    name: "حسن السيد",
    model: "شاشة سمارت 50 بوصة",
    quote:
      "الشاشة كانت بتطلع صوت من غير صورة، والتيم فحصها ووضّح لي السبب بدقة قبل أي خطوة، ورجعت تشتغل بصورة واضحة ومستقرة.",
  },
  {
    name: "مجدي كمال",
    model: "شاشة LED 43 بوصة",
    quote:
      "التعامل كان محترم جدًا والخطوات منظمة، ومفيش كلام مبهم، عرفت المشكلة فين وإيه الحل المناسب قبل التنفيذ.",
  },
  {
    name: "تامر نبيل",
    model: "شاشة LCD 32 بوصة",
    quote:
      "الجهاز كان فاصل باور تمامًا ومش بيستجيب، وبعد الفحص والصيانة رجع يشتغل بكفاءة والنتيجة كانت مرضية جدًا.",
  },
  {
    name: "علاء الدين",
    model: "شاشة سمارت 65 بوصة",
    quote:
      "الاهتمام بالتفاصيل والتوضيح الصريح فرق معايا جدًا، خصوصًا في شاشة بحجم كبير محتاجة حذر ودقة في التعامل.",
  },
  {
    name: "سامح فؤاد",
    model: "شاشة LED 55 بوصة",
    quote:
      "تواصل سريع على واتساب وتنظيم واضح من أول سؤال لحد استلام الشاشة، تجربة مريحة وتستحق الثقة.",
  },
];

const UNIQUE_TV_CARDS = [
  {
    image: "/tv-unique-1.webp",
    alt: "تشخيص دقيق لمشاكل شاشات التلفزيون قبل الإصلاح",
    badge: "وضوح قبل التنفيذ",
    title: "تحديد العطل بدقة ومصارحتك قبل البدء",
    description:
      "نوضح طبيعة المشكلة والبدائل المتاحة والتكلفة المتوقعة قبل البدء في الصيانة الفعلية، فلا توجد مفاجآت.",
  },
  {
    image: "/tv-unique-2.webp",
    alt: "تعامل حذر مع شاشات LED و LCD و Smart",
    badge: "حذر واحترافية",
    title: "تعامل دقيق يحافظ على سلامة الشاشة واللوحات",
    description:
      "شاشات التلفزيون حساسة وتحتاج إلى أدوات وخطوات مدروسة لتفادي أي ضرر إضافي، لذلك نعتني بكل مرحلة من مراحل الفحص والتركيب.",
  },
  {
    image: "/tv-unique-3.webp",
    alt: "تواصل مباشر ومتابعة سهلة عبر واتساب والهاتف",
    badge: "راحة وسرعة تواصل",
    title: "متابعة مباشرة وتجربة خالية من التعقيد",
    description:
      "قناة تواصل مباشرة عبر واتساب والهاتف لشرح العطل، وإرسال صورة أو فيديو للمشكلة عند الحاجة، وتنسيق المواعيد بسهولة.",
  },
];

const GUIDE_LINKS = [
  {
    href: "/prices",
    title: "أسعار تصليح الشاشات 2027",
    text: "جدول أسعار تغيير الليدات والبانلات لكل المقاسات.",
  },
  {
    href: "/prices/calculator",
    title: "حاسبة أسعار التصليح",
    text: "اختار المقاس والعطل واعرف التكلفة التقريبية فورًا.",
  },
  {
    href: "/tv-models",
    title: "موسوعة موديلات الشاشات",
    text: "اقرا رقم الموديل واعرف نوع الشاشة وإضاءتها.",
  },
  ...ARTICLES.filter((a) => !a.path.startsWith("/home-repair/")).map((a) => ({ href: a.path, title: a.name, text: a.cardText })),
];

const COMMON_TV_FAULTS = [
  {
    title: "صوت بدون صورة",
    description:
      "الصوت طبيعي مع بقاء الشاشة داكنة أو شبه مظلمة، وغالبًا يرتبط بالإضاءة الخلفية أو دوائر تشغيلها.",
  },
  {
    title: "فصل الباور وعدم التشغيل",
    description:
      "عدم استجابة الشاشة عند التشغيل أو انطفاء لمبة البيان أو عدم ثبات الطاقة في دائرة الباور.",
  },
  {
    title: "ضعف أو بهتان الإضاءة",
    description:
      "ظهور بقع معتمة أو تباين غير متوازن في الإضاءة عبر أجزاء مختلفة من الشاشة.",
  },
  {
    title: "مشاكل الصوت أو تشويشه",
    description:
      "انقطاع الصوت فجأة أو صوت متقطع أو مشوش رغم وضوح الصورة على الشاشة.",
  },
  {
    title: "أعطال المداخل والتوصيل",
    description:
      "عدم قراءة بعض مداخل التوصيل أو ضعف استجابتها عند توصيل الرسيفر أو الأجهزة الخارجية.",
  },
  {
    title: "إعادة التشغيل أو التهنيج",
    description:
      "توقف الشاشة الذكية أو تكرار إعادة التشغيل بشكل غير طبيعي أثناء الاستخدام.",
  },
];

const TV_FAQ_ITEMS = [
  {
    question: "هل يمكن إصلاح الشاشة إذا كان فيها صوت بدون صورة؟",
    answer:
      "في كثير من الحالات نعم، حيث يكون العطل مرتبطًا بالإضاءة الخلفية أو دائرتها وليس باللوحة الرئيسية بالكامل، وبعد الفحص يتضح التشخيص الدقيق ومدى ملاءمة الإصلاح.",
  },
  {
    question: "هل تصلحون مختلف أنواع الشاشات مثل LED و LCD و Smart؟",
    answer:
      "نعم، نستقبل مختلف شاشات التلفزيون المنزلية والتجارية من LED و LCD وشاشات Smart، ويتم التعامل مع كل جهاز وفق تصميمه والعطل الظاهر عليه.",
  },
  {
    question: "هل يتم إبلاغي بتفاصيل المشكلة قبل بدء الإصلاح؟",
    answer:
      "بالتأكيد، نوضح نتيجة الفحص وطبيعة العطل وما يلزمه من إجراء قبل البدء في التنفيذ الفعلي حتى تكون على دراية كاملة.",
  },
  {
    question: "ما المعلومات المفيدة التي أرسلها عند التواصل على واتساب؟",
    answer:
      "نوع الشاشة ومقاسها التقريبي ووصف مختصر للعطل (مثل فصل باور أو صوت بدون صورة أو مشكلة إضاءة)، وإذا أمكن مقطع قصير أو صورة توضح المشكلة.",
  },
  {
    question: "هل يغطي الضمان العطل الذي تم إصلاحه؟",
    answer:
      "تخضع خدمات الصيانة والقطع المستبدلة لضوابط الضمان الموضحة في صفحة شروط الضمان والاستخدام، ولا يشمل سوء الاستخدام أو الكسر أو السوائل.",
  },
];

export default function TvRepairPage() {
  return (
    <PageContainer>
      <JsonLd data={serviceSchema("/tv-repair")} />
      <PageHero
        badge="صيانة متخصصة وفريق عمل موثوق"
        title="صيانة شاشات التلفزيون: تصليح LED و LCD و Smart وجميع الأعطال"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <ContactButtons
              message={WHATSAPP_MESSAGE}
              whatsappLabel="تواصل عبر واتساب لفحص الشاشة"
            />
            <BackToServicesLink />
          </div>
        }
      >
        <p>
          عندما يتعطل التلفزيون فجأة، تقلق من خطورة المشكلة أو من تعامل غير دقيق
          قد يزيد الأمر سوءًا. لذلك نبدأ بفحص الأعطال وتحديد مصدر الخلل بدقة
          قبل أي خطوة، مما يمنحك اطمئنانًا حقيقيًا منذ لحظة التواصل الأولى.
        </p>
        <p className="text-sm text-slate-300 sm:text-base">
          فنيون معتادون على شاشات LED و LCD والشاشات الذكية Smart بمختلف
          مقاساتها، مع حرص كامل على سلامة الجهاز وتوضيح العطل والحل المناسب
          بصراحة وشفافية.
        </p>
      </PageHero>

      <Panel id="brands">
        <SectionHeading
          badge="أنواع الشاشات اللي بنصلحها"
          title="صيانة شاشات التلفزيون حسب الماركة"
          description="اختار ماركة شاشتك وهتلاقي أشهر أعطالها وحلها، وعناوين كل فروعنا."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="ما يميزنا"
          title="مميزات يبحث عنها العميل بالفعل عند صيانة شاشته"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {UNIQUE_TV_CARDS.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 transition hover:-translate-y-1 hover:border-sky-400/40"
            >
              <div className="relative h-48 border-b border-white/10">
                <Image
                  src={card.image}
                  alt={card.alt}
                  title={card.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-5 sm:p-6">
                <span className="inline-block rounded-lg bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
                  {card.badge}
                </span>
                <h3 className="text-lg font-extrabold text-white">{card.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="أشهر الأعطال"
          title="أبرز الأعطال الشائعة التي نواجهها في الشاشات"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMON_TV_FAULTS.map((fault, idx) => (
            <InfoCard key={fault.title} title={fault.title} index={idx + 1}>
              {fault.description}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel id="guides">
        <SectionHeading badge="الأسعار والأعطال" title="اعرف التكلفة والسبب قبل ما تتصل" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_LINKS.map((g) => (
            <Link key={g.href} href={g.href} title={g.title} className={`${cardStyles} block`}>
              <h3 className="text-lg font-extrabold text-white">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{g.text}</p>
            </Link>
          ))}
        </div>
      </Panel>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 py-6 shadow-2xl backdrop-blur-sm sm:py-8 md:py-10">
        <SectionHeading
          className="px-6 sm:px-8 md:px-10"
          badge="آراء العملاء"
          title="تجارب عملائنا في صيانة الشاشات"
        />

        <div className="overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map((copy) =>
              TV_REVIEWS.map((review) => (
                <div
                  key={`${copy}-${review.name}`}
                  aria-hidden={copy === 1 ? "true" : undefined}
                  className="w-80 shrink-0 px-2.5 sm:w-96"
                >
                  <ReviewCard
                    className="h-full"
                    quote={review.quote}
                    name={review.name}
                    meta={review.model}
                  />
                </div>
              )),
            )}
          </div>
        </div>
      </section>

      <Panel id="faq">
        <SectionHeading
          badge="أسئلة شائعة"
          title="الأسئلة الشائعة عن صيانة الشاشات"
          description="اضغط على أي سؤال لعرض الإجابة."
        />
        <FaqList items={TV_FAQ_ITEMS} />
      </Panel>

      <CtaPanel
        title="شاشتك فيها عطل؟ ابعت لنا التفاصيل دلوقتي"
        message={WHATSAPP_MESSAGE}
      >
        <p>
          اكتب نوع الشاشة ومقاسها ووصف العطل، ولو أمكن صورة أو فيديو قصير،
          وهنرد عليك بالتشخيص المبدئي والخطوات التالية.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
