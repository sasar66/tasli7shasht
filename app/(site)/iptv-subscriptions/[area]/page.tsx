import LocalServicePage, { localMetadata } from "@/components/LocalServicePage";
import { localPages } from "@/lib/local";

export const generateStaticParams = () => localPages("iptv").map((p) => ({ area: p.area.slug }));

export const generateMetadata = localMetadata("iptv");

export default function Page({ params }: { params: Promise<{ area: string }> }) {
  return <LocalServicePage service="iptv" params={params} />;
}
