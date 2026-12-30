import Image from "next/image";
import Link from "next/link";
import { SectionHeading, buttonStyles } from "./ui";
import { LOCAL_SERVICES, localPages, type LocalPage, type LocalServiceKey } from "@/lib/local";
import { PHONE_DISPLAY } from "@/lib/site";

const HEADINGS: Record<LocalServiceKey, { badge: string; title: string; description: string }> = {
  faults: {
    badge: "تصليح شاشات",
    title: "أعطال وصيانة الشاشات في منطقتك",
    description: "اختار منطقتك واعرف سبب العطل وتتصرف إزاي قبل ما تطلب الصيانة.",
  },
  dish: {
    badge: "تركيب دش",
    title: "فني دش قريب منك",
    description: "تركيب طبق وضبط إشارة وتوزيع على كل الأوض من أقرب فرع ليك.",
  },
  cameras: {
    badge: "تركيب كاميرات",
    title: "تركيب وصيانة كاميرات مراقبة في منطقتك",
    description: "كاميرات للبيوت والمحلات والعمارات، حسب طبيعة كل منطقة.",
  },
  iptv: {
    badge: "اشتراكات IPTV",
    title: "تفعيل وتجديد IPTV في منطقتك",
    description: "اعرف سرعة النت والجهاز المناسب قبل ما تشترك.",
  },
};

function LocalCard({ page, tabIndex }: { page: LocalPage; tabIndex?: number }) {
  return (
    <Link
      href={page.path}
      title={page.name}
      tabIndex={tabIndex}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 transition hover:-translate-y-1 hover:border-sky-400/50"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10">
        <Image
          src={page.image.src}
          alt={page.image.alt}
          title={page.image.alt}
          fill
          sizes="(min-width: 640px) 384px, 320px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-white transition group-hover:text-sky-300">{page.name}</h3>
        <p className="text-lg font-extrabold text-sky-300">
          <span className="sr-only">رقم الهاتف: </span>
          📞 <span dir="ltr">{PHONE_DISPLAY}</span>
        </p>
        <p className="text-sm font-semibold leading-relaxed text-slate-300">📍 {page.area.branches[0]?.address}</p>
      </div>
    </Link>
  );
}

/** Auto-scrolling strip of one service's area pages. Same looping technique as AreasSlider. */
export default function LocalSlider({ service }: { service: LocalServiceKey }) {
  const pages = localPages(service);
  const { parent } = LOCAL_SERVICES[service];
  const heading = HEADINGS[service];
  const items = Array.from({ length: Math.ceil(6 / pages.length) }, () => pages).flat();

  return (
    <section
      id={`${service}-areas`}
      className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 py-6 shadow-2xl backdrop-blur-sm sm:py-8 md:py-10"
    >
      <div className="flex flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-8 md:px-10">
        <SectionHeading {...heading} />
        <div className="mb-8 shrink-0">
          <Link href={parent.path} title={parent.name} className={buttonStyles.ghost}>
            تفاصيل الخدمة ←
          </Link>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="marquee-track" style={{ animationDuration: `${items.length * 6}s` }}>
          {[0, 1].map((copy) =>
            items.map((page, i) => {
              const duplicate = copy === 1 || i >= pages.length;
              return (
                <div
                  key={`${copy}-${i}`}
                  aria-hidden={duplicate ? "true" : undefined}
                  className="w-80 shrink-0 px-2.5 sm:w-96"
                >
                  <LocalCard page={page} tabIndex={duplicate ? -1 : undefined} />
                </div>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
}
