import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "من نحن | صيانة شاشات ودش وكاميرات و IPTV";
const PAGE_DESCRIPTION =
  "تعرف على فريقنا ومنهجيتنا في صيانة الشاشات وتركيب الدش وكاميرات المراقبة و IPTV وأعمالنا السابقة وتواصل معنا مباشرة عبر واتساب أو الهاتف.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/about"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/about"),
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
