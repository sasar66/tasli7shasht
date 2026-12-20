import Link from "next/link";
import { CtaPanel, PageContainer, PageHero, Panel } from "./ui";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export interface LegalSection {
  title: string;
  items: string[];
}

export default function LegalPage({
  badge,
  path,
  title,
  intro,
  sections,
  cta,
}: {
  badge: string;
  /** URL path of this page, for the breadcrumb schema */
  path: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  cta: {
    title: string;
    message: string;
    related: { title: string; href: string };
  };
}) {
  return (
    <PageContainer narrow>
      <JsonLd data={breadcrumbSchema([{ name: title, path }])} />
      <PageHero badge={badge} title={title}>
        <p>{intro}</p>
      </PageHero>

      {sections.map((section, index) => (
        <Panel key={section.title} className="space-y-4">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            <span className="text-sky-300">{index + 1}.</span> {section.title}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {section.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ))}

      <CtaPanel badge="تواصل معنا" title={cta.title} message={cta.message}>
        <p>
          تواصل معنا مباشرة عبر واتساب أو الهاتف، أو اطّلع على{" "}
          <Link
            href={cta.related.href}
            title={cta.related.title}
            className="font-bold text-sky-300 underline underline-offset-4 hover:text-sky-200"
          >
            {cta.related.title}
          </Link>
          .
        </p>
      </CtaPanel>
    </PageContainer>
  );
}
