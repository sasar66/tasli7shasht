import LocalServicePage, { localMetadata } from "@/components/LocalServicePage";
import { localPages } from "@/lib/local";

export const generateStaticParams = () => localPages("faults").map((p) => ({ area: p.area.slug }));

export const generateMetadata = localMetadata("faults");

export default function Page({ params }: { params: Promise<{ area: string }> }) {
  return <LocalServicePage service="faults" params={params} />;
}
