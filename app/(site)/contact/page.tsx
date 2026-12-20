import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import Link from "next/link";
import WhatsAppRequestForm from "@/components/WhatsAppRequestForm";
import {
  FaqList,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  cardStyles,
} from "@/components/ui";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/site";

const FAQS = [
  {
    question: "كيف يتم حجز موعد الفحص أو التركيب؟",
    answer:
      "تواصل معنا عبر واتساب أو الهاتف ووضّح نوع الخدمة والمشكلة أو المكان، وهننسق معاك أقرب موعد مناسب.",
  },
  {
    question: "هل يمكن إرسال وصف أو فيديو للعطل قبل الزيارة؟",
    answer:
      "أكيد، إرسال تفاصيل العطل أو صورة أو فيديو عبر واتساب يساعدنا في تجهيز الأدوات وقطع الغيار المحتملة قبل التحرك.",
  },
  {
    question: "ما هي أسرع وسيلة للرد؟",
    answer: `واتساب على الرقم ${WHATSAPP_DISPLAY} أو الاتصال الهاتفي على الرقم ${PHONE_DISPLAY}.`,
  },
];

export default function ContactPage() {
  return (
    <PageContainer>
      <JsonLd data={breadcrumbSchema([{ name: "تواصل معنا", path: "/contact" }])} />
      <PageHero
        badge="تواصل معنا"
        title="احجز صيانتك أو استفسر عن خدمات التركيب والتفعيل"
      >
        <p>
          سواء كنت تحتاج إلى إصلاح شاشة، أو تركيب وضبط دش، أو تجهيز كاميرات
          مراقبة، أو تفعيل اشتراك IPTV، تواصل معنا مباشرة بالطريقة الأنسب لك.
        </p>
      </PageHero>

      <section className="grid gap-6 lg:grid-cols-12">
        <Panel className="space-y-4 lg:col-span-5">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            التواصل المباشر
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            لتحديد موعد أو استفسار سريع عن الخدمة:
          </p>

          <a
            href={whatsappLink("مرحبًا، أرغب في التواصل بخصوص حجز خدمة صيانة أو تركيب.")}
            title="تواصل معنا عبر واتساب"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 transition hover:bg-emerald-500/20"
          >
            <div className="text-sm font-semibold text-emerald-300">واتساب</div>
            <div dir="ltr" className="mt-1 text-right text-lg font-extrabold text-white">
              {WHATSAPP_DISPLAY}
            </div>
          </a>

          <a
            href={PHONE_HREF}
            title="اتصل بنا"
            className="block rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4 transition hover:bg-sky-500/20"
          >
            <div className="text-sm font-semibold text-sky-300">اتصال هاتفي</div>
            <div dir="ltr" className="mt-1 text-right text-lg font-extrabold text-white">
              {PHONE_DISPLAY}
            </div>
          </a>

          <p className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
            <span className="font-bold text-white">نصيحة:</span> اذكر نوع الجهاز
            أو الخدمة ووصفًا مختصرًا للمطلوب لتسريع الرد وتحديد الموعد بدقة.
          </p>
        </Panel>

        <Panel className="lg:col-span-7">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            نموذج طلب خدمة سريع
          </h2>
          <p className="mb-6 mt-1 text-sm leading-relaxed text-slate-300 sm:text-base">
            اكتب بياناتك واختر الخدمة، وسيتم تجهيز رسالتك وفتح واتساب مباشرة.
          </p>
          <WhatsAppRequestForm />
        </Panel>
      </section>

      <Panel>
        <SectionHeading
          badge="خدماتنا"
          title="استعرض تفاصيل خدماتنا قبل الحجز"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((item) => (
            <Link key={item.href} href={item.href} title={item.title} className={`${cardStyles} block`}>
              <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title="أسئلة حول التواصل والحجز" />
        <FaqList items={FAQS} />
      </Panel>
    </PageContainer>
  );
}
