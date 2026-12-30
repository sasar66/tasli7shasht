import LocalServicePage, { localMetadata } from "@/components/LocalServicePage";
import { localPages } from "@/lib/local";

export const generateStaticParams = () => localPages("cameras").map((p) => ({ area: p.area.slug }));

export const generateMetadata = localMetadata("cameras");

export default function Page({ params }: { params: Promise<{ area: string }> }) {
  return <LocalServicePage service="cameras" params={params} />;
}
