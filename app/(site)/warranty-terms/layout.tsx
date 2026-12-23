import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "شروط الضمان والاستخدام | صيانة شاشات ودش وكاميرات";
const PAGE_DESCRIPTION =
  "تعرف على شروط الضمان والاستخدام الخاصة بخدمات صيانة الشاشات وتركيب الدش وكاميرات المراقبة و IPTV وحدود المسؤولية والتواصل المباشر عبر واتساب أو الهاتف.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/warranty-terms"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/warranty-terms"),
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
};

export default function WarrantyTermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
