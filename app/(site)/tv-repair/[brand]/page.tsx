import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import BranchesTable from "@/components/BranchesTable";
import {
  ContactButtons,
  CtaPanel,
  FaqList,
  InfoCard,
  PageContainer,
  PageHero,
  Panel,
  SectionHeading,
  buttonStyles,
  cardStyles,
} from "@/components/ui";
import { BRANDS, brandCommonSections, getBrand } from "@/lib/brands";
import { getModelBrand } from "@/lib/models";
import type { AreaSection } from "@/lib/areas";
import { BUSINESS_ID, breadcrumbSchema } from "@/lib/schema";
import { PHONE_DISPLAY, getCanonicalUrl } from "@/lib/site";

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand: brand.slug }));
}

function brandTitle(name: string, latin: string) {
  const both = name === latin ? name : `${latin} ${name}`;
  return `صيانة شاشات تلفزيون ${both} | ${PHONE_DISPLAY}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return {};

  const url = getCanonicalUrl(`/tv-repair/${brand.slug}`);
  const title = brandTitle(brand.name, brand.latin);
  return {
    title,
    description: brand.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: brand.metaDescription,
      url,
      type: "website",
      locale: "ar_EG",
      images: [brand.image?.src ?? "/hero-side.webp"],
    },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const url = getCanonicalUrl(`/tv-repair/${brand.slug}`);
  const title = brandTitle(brand.name, brand.latin);
  const whatsappMessage = `مرحبًا، عندي شاشة ${brand.name} محتاجة صيانة.`;
  const models = getModelBrand(brand.slug);
  const others = BRANDS.filter((b) => b.slug !== brand.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: `صيانة شاشات تلفزيون ${brand.name}`,
      serviceType: "TV repair",
      description: brand.metaDescription,
      url,
      brand: { "@type": "Brand", name: brand.latin },
      provider: { "@id": BUSINESS_ID },
    },
    breadcrumbSchema([
      { name: "تصليح شاشات", path: "/tv-repair" },
      { name: `صيانة شاشات ${brand.name}`, path: `/tv-repair/${brand.slug}` },
    ]),
  ];

  return (
    <PageContainer>
      <JsonLd data={schema} />

      <nav aria-label="مسار الصفحة" className="text-sm text-slate-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" title="الرئيسية" className="hover:text-sky-300">
              الرئيسية
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/tv-repair" title="تصليح شاشات" className="hover:text-sky-300">
              تصليح شاشات
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-200">
            {brand.name}
          </li>
        </ol>
      </nav>

      <PageHero
        badge={`صيانة شاشات ${brand.latin}`}
        image={brand.image}
        title={title}
        actions={
          <ContactButtons message={whatsappMessage} whatsappLabel={`اطلب فني ${brand.name}`} />
        }
      >
        {brand.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageHero>

      {[...brand.sections, ...brandCommonSections(brand)].map((section) => (
        <SectionPanel key={section.heading} section={section} />
      ))}

      {models && (
        <Panel>
          <SectionHeading badge="موسوعة الموديلات" title={`اعرف موديل شاشة ${brand.name} عندك`} description={models.cardText} />
          <Link href={`/tv-models/${models.slug}`} title={models.h1} className={buttonStyles.ghost}>
            موديلات شاشات {brand.name}
          </Link>
        </Panel>
      )}

      <Panel id="branches">
        <SectionHeading
          badge="عناوين الفروع"
          title={`عناوين فروع صيانة شاشات ${brand.name}`}
          description="اختار أقرب فرع ليك، أو افتح صفحة منطقتك علشان تشوف الخريطة والشوارع اللي بنغطيها."
        />
        <BranchesTable />
      </Panel>

      <Panel>
        <SectionHeading badge="ماركات تانية" title="بنصلح كمان شاشات" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((b) => (
            <Link
              key={b.slug}
              href={`/tv-repair/${b.slug}`}
              title={`صيانة شاشات تلفزيون ${b.name}`}
              className={`${cardStyles} block`}
            >
              <h3 className="text-lg font-extrabold text-white">صيانة شاشات {b.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{b.cardText}</p>
            </Link>
          ))}
        </div>
      </Panel>

      <Panel id="faq">
        <SectionHeading badge="أسئلة شائعة" title={`أسئلة عن صيانة شاشات ${brand.name}`} />
        <FaqList items={brand.faqs} />
      </Panel>

      <CtaPanel title={`شاشة ${brand.name} محتاجة صيانة؟`} message={whatsappMessage}>
        <p>
          ابعت صورة أو فيديو للعطل والموديل على واتساب {PHONE_DISPLAY}، ونحدد معاك أقرب فرع أو
          ميعاد زيارة.
        </p>
      </CtaPanel>
    </PageContainer>
  );
}

function SectionPanel({ section }: { section: AreaSection }) {
  return (
    <Panel>
      <SectionHeading title={section.heading} />
      <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base">
        {section.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {section.bullets && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {section.bullets.map((b) => (
            <InfoCard key={b.title} title={b.title}>
              {b.text}
            </InfoCard>
          ))}
        </div>
      )}
    </Panel>
  );
}
