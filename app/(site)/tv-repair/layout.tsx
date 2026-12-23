import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site";

const PAGE_TITLE = "تصليح شاشات التلفزيون LED و LCD وسمارت وفحص الأعطال";
const PAGE_DESCRIPTION =
  "صيانة وتصليح شاشات التلفزيون LED و LCD و Smart ومعالجة أعطال الصورة والإضاءة والباور والصوت بسرعة ووضوح مع تواصل مباشر عبر واتساب أو الهاتف الآن.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: getCanonicalUrl("/tv-repair"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: getCanonicalUrl("/tv-repair"),
    locale: "ar_EG",
    type: "website",
    images: ["/tv-unique-1.webp"],
  },
};

export default function TvRepairLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
