import Link from "next/link";
import { Panel, SectionHeading, buttonStyles } from "@/components/ui";
import { LOCAL_SERVICES, localPages, type LocalServiceKey } from "@/lib/local";

/** Links to every area page of one service. */
export default function LocalLinks({ service, exclude }: { service: LocalServiceKey; exclude?: string }) {
  return (
    <Panel id="areas">
      <SectionHeading badge="حسب المنطقة" title={`${LOCAL_SERVICES[service].name} في ${exclude ? "مناطق تانية" : "منطقتك"}`} />
      <div className="flex flex-wrap gap-3">
        {localPages(service).filter((p) => p.area.slug !== exclude).map((p) => (
          <Link key={p.path} href={p.path} title={p.name} className={buttonStyles.ghost}>
            {p.name}
          </Link>
        ))}
      </div>
    </Panel>
  );
}
