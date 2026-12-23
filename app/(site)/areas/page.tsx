import type { Metadata } from "next";
import AreaCard from "@/components/AreaCard";
import JsonLd from "@/components/JsonLd";
import {
  CtaPanel,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
} from "@/components/ui";
import { AREAS } from "@/lib/areas";
import { breadcrumbSchema } from "@/lib/schema";
import { getCanonicalUrl } from "@/lib/site";

const TITLE = "المناطق التي نخدمها | صيانة شاشات وتركيب دش وكاميرات";
const DESCRIPTION =
  "تعرف على المناطق التي نقدم فيها صيانة وتصليح شاشات التلفزيون وتركيب الدش وكاميرات المراقبة واشتراكات IPTV، وعنوان كل فرع وطريقة الحجز.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: getCanonicalUrl("/areas") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: getCanonicalUrl("/areas"),
    type: "website",
    locale: "ar_EG",
    images: ["/areas/ain-shams.webp"],
  },
};

export default function AreasPage() {
  return (
    <PageContainer>
      <JsonLd data={breadcrumbSchema([{ name: "المناطق", path: "/areas" }])} />

      <PageHero badge="المناطق التي نخدمها" title="فني صيانة قريب منك في منطقتك">
        <p>
          بنقدم خدماتنا من فروع داخل المناطق نفسها، علشان الزيارة تكون أسرع
          والمتابعة أسهل. اختار منطقتك وهتلاقي عنوان الفرع، والشوارع اللي
          بنغطيها، والخدمات المتاحة، وإجابات لأكتر الأسئلة اللي بتتسأل هناك.
        </p>
      </PageHero>

      <Panel>
        <SectionHeading
          badge={`${AREAS.length} ${AREAS.length === 1 ? "منطقة" : "مناطق"}`}
          title="اختار منطقتك"
          description="مناطق جديدة بتتضاف باستمرار. لو منطقتك مش موجودة، ابعت لنا العنوان على واتساب ونأكد لك إذا كنا بنوصل لها."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <AreaCard key={area.slug} area={area} />
          ))}
        </div>
      </Panel>

      <CtaPanel title="منطقتك مش في القايمة؟">
        <p>
          ابعت لنا اسم المنطقة والعطل على واتساب، وهنقولك فورًا إذا كنا بنغطيها
          وأقرب ميعاد متاح.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
