import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "سياسة الخصوصية | صيانة شاشات ودش وكاميرات";
const PAGE_DESCRIPTION =
  "تعرف على سياسة الخصوصية وكيفية التعامل مع بيانات التواصل والاستفسارات في خدمات صيانة الشاشات وتركيب الدش وكاميرات المراقبة و IPTV والتواصل المباشر.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/privacy-policy"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/privacy-policy"),
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
