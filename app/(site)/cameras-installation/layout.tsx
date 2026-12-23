import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "تركيب كاميرات مراقبة للمنازل والمحلات وربطها بالموبايل";
const PAGE_DESCRIPTION =
  "تركيب وبرمجة كاميرات مراقبة داخلية وخارجية للمنازل والمحلات والشركات وتجهيز التسجيل وربط الكاميرات بالموبايل بوضوح واستقرار مع تواصل مباشر عبر واتساب.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/cameras-installation"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/cameras-installation"),
    locale: "ar_EG",
    type: "website",
    images: ["/camera-1.webp"],
  },
};

export default function CamerasInstallationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
