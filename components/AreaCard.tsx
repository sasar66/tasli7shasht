import Image from "next/image";
import Link from "next/link";
import type { Area } from "@/lib/areas";
import { PHONE_DISPLAY } from "@/lib/site";

export default function AreaCard({
  area,
  className = "",
  tabIndex,
}: {
  area: Area;
  className?: string;
  tabIndex?: number;
}) {
  return (
    <Link
      href={`/areas/${area.slug}`}
      title={`تصليح شاشات في ${area.name} | ${PHONE_DISPLAY}`}
      tabIndex={tabIndex}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 transition hover:-translate-y-1 hover:border-sky-400/50 ${className}`}
    >
      {area.image ? (
        <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
          <Image
            src={area.image.src}
            alt={area.image.alt}
            title={area.image.alt}
            fill
            sizes="(min-width: 640px) 384px, 320px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-sky-500/25 via-slate-900 to-emerald-500/15"
        >
          <span className="text-4xl font-black text-white/90 drop-shadow">{area.name}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <h3 className="text-xl font-extrabold text-white transition group-hover:text-sky-300">
              تصليح شاشات في {area.name}
            </h3>
          </div>
          <p className="text-lg font-extrabold text-sky-300">
            <span className="sr-only">رقم الهاتف: </span>
            📞 <span dir="ltr">{PHONE_DISPLAY}</span>
          </p>
          <p className="text-sm font-semibold leading-relaxed text-slate-300">
            📍 {area.branches[0]?.address}
            {area.branches.length > 1 && " — وفرع تاني في المنطقة"}
          </p>
        </div>
      </div>
    </Link>
  );
}
