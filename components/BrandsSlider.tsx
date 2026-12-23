import Link from "next/link";
import BrandCard from "./BrandCard";
import { SectionHeading, buttonStyles } from "./ui";
import { BRANDS } from "@/lib/brands";

/**
 * Auto-scrolling strip of the screen brands we repair (home page). Same
 * `.marquee-track` animation as AreasSlider: pauses on hover, static for
 * reduced motion; list repeated so the loop is seamless.
 */
export default function BrandsSlider() {
  if (BRANDS.length === 0) return null;

  const minCards = 8;
  const repeat = Math.max(1, Math.ceil(minCards / BRANDS.length));
  const items = Array.from({ length: repeat }, () => BRANDS).flat();

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 py-6 shadow-2xl backdrop-blur-sm sm:py-8 md:py-10">
      <div className="flex flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-8 md:px-10">
        <SectionHeading
          badge="أنواع الشاشات اللي بنصلحها"
          title="صيانة شاشات كل الماركات"
          description="سامسونج و LG وتوشيبا وتورنيدو و ATA وجاك ويونيون اير: اختار ماركة شاشتك واعرف أشهر أعطالها وحلها."
        />
        <div className="mb-8 shrink-0">
          <Link href="/tv-brands" title="أنواع الشاشات اللي بنصلحها" className={buttonStyles.ghost}>
            كل الماركات ←
          </Link>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="marquee-track"
          style={{ animationDuration: `${items.length * 6}s` }}
        >
          {[0, 1].map((copy) =>
            items.map((brand, i) => (
              <div
                key={`${copy}-${i}-${brand.slug}`}
                aria-hidden={copy === 1 || i >= BRANDS.length ? "true" : undefined}
                className="w-72 shrink-0 px-2.5 sm:w-80"
              >
                <BrandCard
                  brand={brand}
                  tabIndex={copy === 1 || i >= BRANDS.length ? -1 : undefined}
                />
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
