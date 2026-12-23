import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "تركيب دش وضبط إشارة القمر الصناعي وبرمجة الرسيفرات";
const PAGE_DESCRIPTION =
  "فني تركيب دش وضبط إشارة نايل سات والأقمار الصناعية وتمديد السلك وبرمجة وترتيب القنوات على الرسيفر بدقة واستقرار مع تواصل مباشر عبر واتساب أو الهاتف.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/dish-installation"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/dish-installation"),
    locale: "ar_EG",
    type: "website",
    images: ["/dish-1.webp"],
  },
};

export default function DishInstallationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
