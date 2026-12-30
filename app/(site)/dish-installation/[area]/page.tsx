import LocalServicePage, { localMetadata } from "@/components/LocalServicePage";
import { localPages } from "@/lib/local";

export const generateStaticParams = () => localPages("dish").map((p) => ({ area: p.area.slug }));

export const generateMetadata = localMetadata("dish");

export default function Page({ params }: { params: Promise<{ area: string }> }) {
  return <LocalServicePage service="dish" params={params} />;
}
