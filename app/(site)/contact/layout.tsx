import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "تواصل معنا | صيانة شاشات ودش وكاميرات و IPTV";
const PAGE_DESCRIPTION =
  "تواصل معنا مباشرة عبر واتساب أو الهاتف لحجز صيانة الشاشات وتركيب الدش وكاميرات المراقبة و IPTV والاستفسار عن المواعيد والأسعار بسرعة ووضوح.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/contact"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/contact"),
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
