import JsonLd from "@/components/JsonLd";
import LocalLinks from "@/components/LocalLinks";
import { serviceSchema } from "@/lib/schema";
import {
  BackToServicesLink,
  ContactButtons,
  CtaPanel,
  FaqList,
  FramedImage,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  ReviewCard,
  SectionHeading,
} from "@/components/ui";
import { WHATSAPP_DISPLAY } from "@/lib/site";

const WHATSAPP_MESSAGE =
  "مرحبًا، أرغب في الاستفسار عن اشتراكات IPTV والتفعيل أو التجديد.";

const IPTV_BENEFITS = [
  {
    title: "سهولة الوصول وتنوع المحتوى",
    description:
      "القنوات والمحتوى في قوائم واضحة يسهل التنقل بينها والوصول لما تبحث عنه بسرعة دون كابلات أو أجهزة معقدة.",
  },
  {
    title: "ملاءمة للشاشات الذكية",
    description:
      "تعمل الخدمة على الشاشات السمارت وأجهزة البث المتوافقة مع تطبيقات IPTV، مما يجعل الاستخدام اليومي مريحًا ومرنًا.",
  },
  {
    title: "تجربة مشاهدة منظمة للأسرة",
    description:
      "القوائم المرتبة والفئات الواضحة تساعد أفراد الأسرة على اختيار المحتوى المناسب بسهولة.",
  },
  {
    title: "مرونة التفعيل والتجديد",
    description:
      "التفعيل والمتابعة والتجديد بالتواصل المباشر، مع شرح خطوات التشغيل البسيطة لضمان استمرار الاستخدام.",
  },
];

const WHY_US = [
  {
    title: "شرح واضح قبل التفعيل",
    description:
      "نوضح طريقة التشغيل ومتطلبات الاتصال والتوافق قبل البدء، حتى تعرف بالضبط كيف ستستخدم الاشتراك على جهازك.",
  },
  {
    title: "سرعة في الترتيب والمساعدة",
    description:
      "نسهّل خطوات الإعداد الأولى ونرد مباشرة على الاستفسارات عبر واتساب لتكون التجربة سلسة من أول لحظة.",
  },
  {
    title: "اهتمام بالاستقرار وسهولة الاستخدام",
    description:
      "تنظيم عملي يساعدك على التنقل بين القنوات والمحتوى بوضوح، مع متابعة مريحة عند التجديد أو الاستفسار.",
  },
];

const IPTV_REVIEWS = [
  {
    name: "كريم أشرف",
    device: "شاشة سمارت منزلية",
    quote:
      "الإعداد كان سهل جدًا والخطوات مشروحة بوضوح، وقدرت أشغل الخدمة على الشاشة وأتنقل بين القنوات بسهولة من أول يوم.",
  },
  {
    name: "شريف طارق",
    device: "اشتراك عائلي",
    quote:
      "التواصل على واتساب كان سريع ومحترم، والتنظيم واضح ومريح، وكل ما احتجت استفسار لقيت رد عملي ومباشر.",
  },
  {
    name: "مصطفى جمال",
    device: "متابعة وتجديد",
    quote:
      "تجربة منظمة من البداية، وضّحوا لي التفاصيل قبل التفعيل وساعدوني في ضبط التشغيل من غير تعقيد.",
  },
  {
    name: "رامي حسين",
    device: "مشاهدة منزلية",
    quote:
      "مناسب جدًا للاستخدام اليومي في البيت، والقوائم مرتبة والوصول للمحتوى سريع ومباشر.",
  },
];

const IPTV_FAQS = [
  {
    question: "ما معنى IPTV وكيف يختلف عن البث التقليدي؟",
    answer:
      "IPTV هو نقل القنوات والمحتوى التلفزيوني عبر الإنترنت بدلًا من الإشارة الفضائية عبر طبق الدش، ويعتمد على تطبيقات وأجهزة متوافقة متصلة بالإنترنت.",
  },
  {
    question: "ما الذي أحتاجه لتشغيل اشتراك IPTV؟",
    answer:
      "اتصال إنترنت مستقر وجهاز متوافق مثل شاشة ذكية أو رسيفر أو جهاز بث يدعم تطبيقات IPTV، بالإضافة إلى بيانات الاشتراك المفعّلة.",
  },
  {
    question: "هل يؤثر الإنترنت على جودة وثبات البث؟",
    answer:
      "نعم، لأن الخدمة تعتمد على الإنترنت، فإن سرعة الاتصال واستقرار الشبكة المنزلية يؤثران على سلاسة التشغيل، وتتوفر جودات متعددة تناسب السرعات المتوسطة.",
  },
  {
    question: "كيف أطلب اشتراكًا جديدًا أو أجدد اشتراكي الحالي؟",
    answer: `تواصل معنا عبر واتساب على الرقم ${WHATSAPP_DISPLAY} ووضّح إذا كنت تريد اشتراكًا جديدًا أو تجديدًا، مع ذكر نوع الجهاز المستخدم لترتيب الخطوات بسرعة.`,
  },
];

export default function IptvSubscriptionsPage() {
  return (
    <PageContainer>
      <JsonLd data={serviceSchema("/iptv-subscriptions")} />
      <PageHero
        badge="ما هي اشتراكات IPTV؟"
        title="اشتراكات IPTV: تفعيل وتجديد بتشغيل سهل ومستقر"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <ContactButtons
              message={WHATSAPP_MESSAGE}
              whatsappLabel="استفسر عن الاشتراك عبر واتساب"
            />
            <BackToServicesLink />
          </div>
        }
      >
        <p>
          IPTV يعني تشغيل القنوات والمحتوى عبر الإنترنت بدلًا من طبق الدش.
          ببساطة، بدل أن تصل الإشارة عبر طبق على السطح، يعمل المحتوى من خلال
          تطبيق متوافق متصل بالإنترنت.
        </p>
        <p className="text-sm text-slate-300 sm:text-base">
          تجربة مرنة تعتمد على سرعة واستقرار الإنترنت لديك، داخل واجهة منظمة
          وسهلة التصفح على شاشة ذكية أو جهاز تشغيل داعم، مع التفعيل والمتابعة
          والتجديد بشكل مباشر.
        </p>
      </PageHero>

      <Panel>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              badge="الفوائد"
              title="كيف تفيدك اشتراكات IPTV في الاستخدام اليومي؟"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {IPTV_BENEFITS.map((benefit) => (
                <InfoCard key={benefit.title} title={benefit.title}>
                  {benefit.description}
                </InfoCard>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <FramedImage
              src="/iptv-benefit.webp"
              alt="تشغيل اشتراكات IPTV على الشاشة الذكية"
              className="h-72 sm:h-96"
            />
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="ما يميزنا"
          title="ثلاث مزايا تميز تجربتك معنا في اشتراكات IPTV"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {WHY_US.map((card, idx) => (
            <InfoCard key={card.title} title={card.title} index={idx + 1}>
              {card.description}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          badge="آراء العملاء"
          title="ماذا يقول عملاؤنا عن تجربة اشتراكات IPTV؟"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IPTV_REVIEWS.map((review) => (
            <ReviewCard
              key={review.name}
              quote={review.quote}
              name={review.name}
              meta={review.device}
            />
          ))}
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading
          badge="أسئلة شائعة"
          title="الأسئلة الشائعة حول اشتراكات IPTV"
          description="اضغط على أي سؤال لعرض الإجابة."
        />
        <FaqList items={IPTV_FAQS} />
      </Panel>

      <LocalLinks service="iptv" />

      <CtaPanel
        title="عايز تبدأ التفعيل أو تجدد اشتراكك؟"
        message={WHATSAPP_MESSAGE}
      >
        <p>
          ابعت لنا نوع جهازك (شاشة سمارت، رسيفر، TV Box أو موبايل) وهنساعدك في
          التفعيل والتشغيل خطوة بخطوة.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
