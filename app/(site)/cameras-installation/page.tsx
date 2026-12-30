import JsonLd from "@/components/JsonLd";
import LocalLinks from "@/components/LocalLinks";
import { serviceSchema } from "@/lib/schema";
import {
  BackToServicesLink,
  ContactButtons,
  CtaPanel,
  FramedImage,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
} from "@/components/ui";

const WHATSAPP_MESSAGE =
  "مرحبًا، أرغب في الاستفسار عن خدمة تركيب كاميرات المراقبة.";

const STEPS = [
  {
    badge: "التجهيز الداخلي والخارجي",
    title: "تجهيز الكاميرات الداخلية والخارجية وتثبيتها بإحكام",
    paragraphs: [
      "تختلف متطلبات التصوير داخل الغرف والممرات عن المساحات المفتوحة والمداخل المعرضة لتغير الضوء والعوامل الجوية. نثبت كل كاميرا في قاعدة قوية ومتزنة مع ضبط اتجاه العدسة بدقة لتغطية المساحة المستهدفة.",
      "ونضبط إعدادات الرؤية والوضوح بما يناسب كل موقع، سواء كنت تراقب مدخل منزل أو منطقة استقبال أو نقطة بيع.",
    ],
    image: {
      src: "/camera-2.webp",
      alt: "تثبيت كاميرات المراقبة الداخلية والخارجية",
    },
  },
  {
    badge: "الكابلات والتسجيل والتشغيل",
    title: "تنظيم مسارات الكابلات وضبط التسجيل والمتابعة اليومية",
    paragraphs: [
      "الأسلاك العشوائية لا تسيء فقط لشكل المكان، بل قد تتعرض للتلف مع الوقت. لذلك نمرر الكابلات ونؤمّن التوصيلات بشكل نظيف يحافظ على مظهر الحوائط ويسهّل الصيانة المستقبلية.",
      "بعد ربط النظام وضبط زاوية كل كاميرا، نختبر التشغيل الكامل أمامك ونشرح لك المتابعة من الموبايل واستعراض التسجيلات.",
    ],
    image: {
      src: "/camera-3.webp",
      alt: "تنظيم كابلات الكاميرات وتشغيل نظام التسجيل",
    },
  },
  {
    badge: "للمنازل والمحلات",
    title: "حلول مرنة للمنازل والمحلات والمكاتب",
    paragraphs: [
      "سواء كنت تجهز منظومة مراقبة جديدة أو تحتاج إلى إعادة ضبط وتنظيم كاميرات قائمة، نبدأ من معرفة نوع المكان وعدد الكاميرات التقريبي والموعد المناسب لك.",
    ],
    image: {
      src: "/camera-4.webp",
      alt: "أنظمة مراقبة للمنازل والمحلات التجارية",
    },
  },
];

export default function CamerasInstallationPage() {
  return (
    <PageContainer>
      <JsonLd data={serviceSchema("/cameras-installation")} />
      <PageHero
        badge="معاينة وتخطيط المواقع"
        title="تركيب كاميرات مراقبة بتوزيع مدروس يغطي أهم النقاط"
        image={{
          src: "/camera-1.webp",
          alt: "معاينة وتخطيط مواقع تركيب كاميرات المراقبة",
        }}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <ContactButtons
              message={WHATSAPP_MESSAGE}
              whatsappLabel="اطلب معاينة عبر واتساب"
            />
            <BackToServicesLink />
          </div>
        }
      >
        <p>
          نجاح أي منظومة مراقبة يبدأ من اختيار أماكن الكاميرات قبل تثبيتها.
          ندرس طبيعة المكان — شقة أو فيلا أو محل أو مكتب — لتحديد نقاط الدخول
          والممرات والواجهات دون ترك مناطق عمياء.
        </p>
        <p className="text-sm text-slate-300 sm:text-base">
          نراعي زاوية الرؤية والارتفاع والإضاءة المحيطة حتى تكون الصورة واضحة في
          مختلف أوقات اليوم، ونشرح لك خيارات التوزيع قبل التنفيذ.
        </p>
      </PageHero>

      {STEPS.map((step, index) => (
        <Panel key={step.title}>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div
              className={`space-y-4 lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <SectionHeading flush badge={step.badge} title={step.title} />
              {step.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <FramedImage src={step.image.src} alt={step.image.alt} className="h-64 sm:h-72" />
            </div>
          </div>
        </Panel>
      ))}

      <LocalLinks service="cameras" />

      <CtaPanel
        title="محتاج تركّب كاميرات لبيتك أو محلك؟"
        message={WHATSAPP_MESSAGE}
      >
        <p>
          ابعت لنا نوع المكان وعدد الكاميرات التقريبي، وهنرتب معاك معاينة
          ونقترح أفضل توزيع يناسب احتياجك.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
