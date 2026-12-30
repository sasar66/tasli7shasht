import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HOME_DESCRIPTION, HOME_TITLE, SERVICES, getCanonicalUrl } from "@/lib/site";
import ArticlesTicker from "@/components/ArticlesTicker";
import AreasSlider from "@/components/AreasSlider";
import BrandsSlider from "@/components/BrandsSlider";
import LocalSlider from "@/components/LocalSlider";
import {
  CtaPanel,
  FaqList,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  ReviewCard,
  SectionHeading,
  WhatsAppButton,
  buttonStyles,
  cardStyles,
} from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: getCanonicalUrl("/") },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: getCanonicalUrl("/"),
    type: "website",
    locale: "ar_EG",
    images: ["/hero-side.webp"],
  },
};

const ADVANTAGES = [
  {
    title: "تشخيص واضح قبل التنفيذ",
    description:
      "نبدأ بفحص العطل بدقة وتوضيح الصورة الكاملة حول المشكلة وخطوات الحل قبل البدء في أي إجراء، حتى يكون قرارك مبنيًا على وضوح وثقة.",
  },
  {
    title: "تعدد الخدمات في مكان واحد",
    description:
      "بدلًا من البحث عن أكثر من جهة للشاشة والدش والكاميرات واشتراكات IPTV، نوفر لك هذه الخدمات المتكاملة بتنسيق مرتب وسهل الوصول.",
  },
  {
    title: "اهتمام بالتفاصيل وجودة التنفيذ",
    description:
      "من تصليح الشاشة إلى ضبط إشارة الدش وتمديد كابلات الكاميرات، نركز على التفاصيل الصغيرة التي تصنع فرقًا في الاستخدام اليومي.",
  },
  {
    title: "تواصل مباشر وسريع عبر واتساب",
    description:
      "أرسل وصف العطل أو صورة أو فيديو قصير عبر واتساب، ونرد عليك بسرعة لتنسيق الخطوات والموعد المناسب.",
  },
  {
    title: "ملاءمة للمنازل والأنشطة التجارية",
    description:
      "نراعي اختلاف احتياجات الاستخدام المنزلي اليومي عن المحلات والمكاتب التي تحتاج إلى اعتمادية مستمرة وسرعة استجابة.",
  },
  {
    title: "تنظيم ووضوح في كل خطوة",
    description:
      "تجربة منظمة من لحظة اختيار الخدمة وحتى إتمام العمل أو التفعيل، مع إمكانية العودة للاستفسار في أي وقت.",
  },
];

const PORTFOLIO_ITEMS = [
  {
    category: "تصليح شاشات",
    title: "معالجة انقطاع الإضاءة الخلفية لشاشة سمارت 55 بوصة",
    summary:
      "كان الصوت يعمل بشكل طبيعي بينما الصورة شبه مختفية؛ تم فحص دائرة الإضاءة وتوضيح المشكلة للعميل وإعادة الشاشة للعمل بصورة واضحة ومستقرة.",
    href: "/tv-repair",
  },
  {
    category: "تركيب دش",
    title: "إعادة تثبيت طبق دش وضبط إشارة القنوات في منزل سكني",
    summary:
      "تم تأمين قاعدة الطبق ضد الرياح، وضبط زوايا الالتقاط بدقة لتقليل التقطيع، وترتيب القنوات وبرمجة الرسيفر لتسهيل الاستخدام اليومي.",
    href: "/dish-installation",
  },
  {
    category: "تركيب كاميرات",
    title: "تجهيز منظومة كاميرات مراقبة داخلية وخارجية لمحل تجاري",
    summary:
      "تم اختيار زوايا تغطي المدخل ومنطقة العرض، وتمرير الكابلات بشكل منظم يحافظ على مظهر المكان ويوفر رؤية واضحة.",
    href: "/cameras-installation",
  },
  {
    category: "اشتراكات IPTV",
    title: "تفعيل وتهيئة اشتراك IPTV على شاشة ذكية",
    summary:
      "تم ضبط التطبيق والتشغيل على شاشة سمارت وتوضيح خطوات الاستخدام والتجديد للعميل ليحصل على تجربة مشاهدة سلسة دون تعقيد.",
    href: "/iptv-subscriptions",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "أحمد محمود",
    service: "تصليح شاشات",
    quote:
      "الشاشة كانت فاصلة صورة تمامًا، وتم شرح المشكلة بوضوح قبل التنفيذ ورجعت تشتغل كويس جدًا. التعامل محترم والخطوات كانت منظمة.",
  },
  {
    name: "محمود عبد الله",
    service: "تركيب دش",
    quote:
      "الإشارة كانت بتقطع مع أقل هوا، وبعد ضبط الطبق وتثبيته كويس القنوات بقت مستقرة ومترتبة بشكل مريح جدًا.",
  },
  {
    name: "كريم سمير",
    service: "تركيب كاميرات",
    quote:
      "ركبنا كاميرات للمحل وتوزيع الزوايا كان عملي جدًا وتمديد الأسلاك مرتب من غير فوضى، والتواصل عبر واتساب كان سريع.",
  },
  {
    name: "إسلام حسن",
    service: "اشتراكات IPTV",
    quote:
      "التفعيل تم بسرعة وشرحوا لي طريقة التشغيل بسهولة، والتجربة عملية ومناسبة للاستخدام اليومي على الشاشة.",
  },
];

const FAQS = [
  {
    question: "ما هي أبرز الأعطال التي تشملها خدمة تصليح شاشات التلفزيون؟",
    answer:
      "تشمل الخدمة فحص ومعالجة الأعطال الشائعة مثل ضعف أو انقطاع الإضاءة الخلفية، وجود صوت بدون صورة، مشاكل دائرة الباور وعدم استجابة الجهاز للتشغيل، بالإضافة إلى فحص مخارج التوصيل والصوت بحسب حالة كل شاشة.",
  },
  {
    question: "هل يمكنني طلب أكثر من خدمة مثل تصليح شاشات وتركيب دش أو كاميرات؟",
    answer:
      "نعم، يمكنك الاطلاع على صفحة كل خدمة لمعرفة تفاصيلها، أو التواصل مباشرة عبر واتساب لتوضيح الخدمات المطلوبة سواء كانت صيانة شاشة أو تركيب دش أو تركيب كاميرات أو اشتراكات IPTV.",
  },
  {
    question: "كيف أستفسر عن تركيب الدش وضبط الإشارة؟",
    answer:
      "ادخل صفحة تركيب دش للتعرف على نطاق الخدمة، ثم اضغط زر واتساب لإرسال تفاصيل الموقع أو المشكلة الحالية مثل ضعف الإشارة أو الحاجة إلى تركيب طبق جديد وبرمجة رسيفر.",
  },
  {
    question: "هل تناسب خدمات تركيب الكاميرات المنازل والمحلات التجارية؟",
    answer:
      "نعم، الخدمة مناسبة للمنازل والوحدات السكنية وكذلك المحلات والأنشطة التجارية التي تحتاج إلى تنظيم زوايا المراقبة والتجهيز العملي المناسب للمكان.",
  },
  {
    question: "كيف تتم متابعة اشتراكات IPTV وتجديدها؟",
    answer:
      "من خلال صفحة اشتراكات IPTV تتعرف على طبيعة الخدمة، ثم تتواصل معنا عبر واتساب للتفعيل أو التجديد مع توضيح نوع الجهاز المستخدم لديك.",
  },
  {
    question: "ما هي أسرع طريقة للتواصل وحجز الخدمة؟",
    answer:
      "التواصل المباشر عبر واتساب هو الأسرع والأوضح؛ اشرح طلبك باختصار ونبدأ معك في تنسيق الخطوات المناسبة.",
  },
];

export default function HomePage() {
  return (
    <PageContainer>
      <PageHero
        badge="خدمات الشاشات والدش والكاميرات و IPTV"
        title="تصليح شاشات وخدمات متكاملة بأسلوب منظم وسريع"
        image={{
          src: "/hero-side.webp",
          alt: "تصليح شاشات وخدمات الصيانة والتركيب",
        }}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a href="#services" title="استعرض الخدمات" className={buttonStyles.primary}>
              استعرض الخدمات
            </a>
            <WhatsAppButton />
          </div>
        }
      >
        <p>
          من تصليح شاشات التلفزيون بمختلف أعطالها، إلى تركيب الدش وضبط الإشارة،
          وتركيب كاميرات المراقبة، واشتراكات IPTV — كل ما تحتاجه في مكان واحد،
          مع تواصل مباشر وسريع عبر واتساب.
        </p>
      </PageHero>

      <Panel id="services">
        <SectionHeading
          badge="خدماتنا"
          title="اختر الخدمة المناسبة لاحتياجك"
          description="لكل خدمة صفحة مستقلة توضح تفاصيلها، ويمكنك الطلب مباشرة عبر واتساب من أي مكان في الموقع."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.href}
              className={`${cardStyles} flex flex-col justify-between hover:-translate-y-1`}
            >
              <div className="space-y-3">
                <span className="inline-block rounded-lg bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
                  {service.tag}
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  <Link href={service.href} title={service.title} className="transition hover:text-sky-300">
                    {service.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link href={service.href} title={`تفاصيل ${service.title}`} className={buttonStyles.ghost}>
                  التفاصيل
                </Link>
                <WhatsAppButton
                  message={`مرحبًا، أرغب في الاستفسار عن خدمة ${service.title}.`}
                >
                  اطلب عبر واتساب
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <AreasSlider />

      <LocalSlider service="faults" />

      <LocalSlider service="dish" />

      <LocalSlider service="cameras" />

      <LocalSlider service="iptv" />

      <BrandsSlider />

      <Panel id="portfolio">
        <SectionHeading
          badge="أعمالنا السابقة"
          title="نماذج من أعمال الصيانة والتركيب والتشغيل"
          description="أمثلة عملية لأعمال نفذناها في مختلف الأقسام توضح أسلوب العمل والاهتمام بالتفاصيل."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {PORTFOLIO_ITEMS.map((item) => (
            <article
              key={item.title}
              className={`${cardStyles} flex flex-col justify-between`}
            >
              <div className="space-y-3">
                <span className="inline-block rounded-lg bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
                  {item.category}
                </span>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.summary}
                </p>
              </div>
              <Link
                href={item.href}
                title={item.title}
                className="mt-5 text-sm font-bold text-sky-400 transition hover:text-sky-300"
              >
                المزيد عن {item.category} ←
              </Link>
            </article>
          ))}
        </div>
      </Panel>

      <Panel id="why-us">
        <SectionHeading
          badge="لماذا يختارنا العملاء؟"
          title="ما يميزنا في تصليح الشاشات والخدمات المتكاملة"
          description="الوضوح والالتزام وسرعة التواصل هي ما نركز عليه في عملنا اليومي."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, index) => (
            <InfoCard key={item.title} title={item.title} index={index + 1}>
              {item.description}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel id="reviews">
        <SectionHeading
          badge="آراء العملاء"
          title="ماذا يقول عملاؤنا عن تجربتهم معنا؟"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_REVIEWS.map((review) => (
            <ReviewCard
              key={review.name}
              quote={review.quote}
              name={review.name}
              meta={review.service}
            />
          ))}
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading
          badge="الأسئلة الشائعة"
          title="إجابات سريعة عن خدماتنا"
          description="اضغط على أي سؤال لعرض الإجابة."
        />
        <FaqList items={FAQS} />
      </Panel>

      <CtaPanel title="جاهز لطلب الخدمة أو عندك استفسار؟">
        <p>
          تواصل معنا الآن عبر واتساب أو الهاتف بخصوص تصليح الشاشات أو تركيب
          الدش أو كاميرات المراقبة أو اشتراكات IPTV. اكتب تفاصيل طلبك باختصار
          وسنوضح لك الخطوات التالية.
        </p>
      </CtaPanel>

      <Suspense fallback={null}>
        <ArticlesTicker />
      </Suspense>
    </PageContainer>
  );
}