import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "اشتراكات IPTV وتفعيل السيرفرات على الشاشات والرسيفرات";
const PAGE_DESCRIPTION =
  "تفعيل وتجديد اشتراكات IPTV مستقرة على الشاشات الذكية والرسيفرات والهواتف بجودة عالية وسهولة تشغيل مع دعم فني وتواصل مباشر وسريع عبر واتساب أو الهاتف.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/iptv-subscriptions"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/iptv-subscriptions"),
    locale: "ar_EG",
    type: "website",
    images: ["/iptv-benefit.webp"],
  },
};

export default function IptvSubscriptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
