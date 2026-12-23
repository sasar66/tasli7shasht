import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/lib/brands";
import { PHONE_DISPLAY } from "@/lib/site";

export default function BrandCard({
  brand,
  className = "",
  tabIndex,
}: {
  brand: Brand;
  className?: string;
  tabIndex?: number;
}) {
  return (
    <Link
      href={`/tv-repair/${brand.slug}`}
      title={`صيانة شاشات تلفزيون ${brand.name} | ${PHONE_DISPLAY}`}
      tabIndex={tabIndex}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 transition hover:-translate-y-1 hover:border-sky-400/50 ${className}`}
    >
      {brand.image ? (
        <div className="relative aspect-video w-full overflow-hidden border-b border-white/10">
          <Image
            src={brand.image.src}
            alt={brand.image.alt}
            title={brand.image.alt}
            fill
            sizes="(min-width: 640px) 384px, 320px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="relative flex aspect-video w-full items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-sky-500/25 via-slate-900 to-emerald-500/15"
        >
          <span className="text-4xl font-black text-white/90 drop-shadow">{brand.latin}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-white transition group-hover:text-sky-300">
          صيانة شاشات {brand.name}
        </h3>
        <p className="text-xs font-bold text-sky-300">{brand.latin}</p>
        <p className="text-sm leading-relaxed text-slate-300">{brand.cardText}</p>
      </div>
    </Link>
  );
}
