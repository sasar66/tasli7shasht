/**
 * Schema.org structured data (JSON-LD) builders.
 * Service area / address are intentionally left out for now — they will be
 * added once the service regions are decided.
 */
import {
  PHONE_HREF,
  SERVICES,
  SITE_DOMAIN,
  SITE_NAME,
  WHATSAPP_NUMBER,
  getCanonicalUrl,
} from "./site";

const BASE = SITE_DOMAIN.replace(/\/+$/, "");

export const BUSINESS_ID = `${BASE}/#business`;
export const WEBSITE_ID = `${BASE}/#website`;

type JsonLdObject = Record<string, unknown>;

/** Site-wide: the business itself + the website. */
export function siteGraph(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ElectronicsRepairShop"],
        "@id": BUSINESS_ID,
        name: SITE_NAME,
        description:
          "صيانة وتصليح شاشات التلفزيون، تركيب الدش وضبط الإشارة، تركيب كاميرات المراقبة، واشتراكات IPTV.",
        url: getCanonicalUrl("/"),
        logo: `${BASE}/logo.webp`,
        image: `${BASE}/hero-side.webp`,
        telephone: PHONE_HREF.replace("tel:", ""),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: PHONE_HREF.replace("tel:", ""),
            contactType: "customer service",
            availableLanguage: ["ar"],
          },
          {
            "@type": "ContactPoint",
            telephone: `+${WHATSAPP_NUMBER}`,
            contactType: "customer service",
            url: `https://wa.me/${WHATSAPP_NUMBER}`,
            availableLanguage: ["ar"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "خدماتنا",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@id": `${getCanonicalUrl(s.href)}#service` },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: getCanonicalUrl("/"),
        name: SITE_NAME,
        inLanguage: "ar",
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** BreadcrumbList. `items` excludes the home page (it is always first). */
export function breadcrumbSchema(
  items: { name: string; path: string }[],
): JsonLdObject {
  const all = [{ name: "الرئيسية", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

/** Service + its breadcrumb, for a service page in SERVICES. */
export function serviceSchema(href: (typeof SERVICES)[number]["href"]): JsonLdObject[] {
  const service = SERVICES.find((s) => s.href === href)!;
  const url = getCanonicalUrl(service.href);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.description,
      url,
      provider: { "@id": BUSINESS_ID },
    },
    breadcrumbSchema([{ name: service.title, path: service.href }]),
  ];
}

export function faqSchema(
  items: { question: string; answer: string }[],
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function blogPostingSchema(post: {
  slug: string;
  title: string;
  description?: string;
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  keywords?: string[];
}): JsonLdObject {
  const url = getCanonicalUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    ...(post.description && { description: post.description }),
    ...(post.image && { image: [post.image] }),
    ...(post.publishedAt && { datePublished: post.publishedAt }),
    ...((post.updatedAt || post.publishedAt) && {
      dateModified: post.updatedAt || post.publishedAt,
    }),
    ...(post.keywords?.length && { keywords: post.keywords.join(", ") }),
    inLanguage: "ar",
    author: { "@id": BUSINESS_ID },
    publisher: { "@id": BUSINESS_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}
