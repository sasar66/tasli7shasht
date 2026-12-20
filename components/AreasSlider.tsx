import Link from "next/link";
import AreaCard from "./AreaCard";
import { SectionHeading, buttonStyles } from "./ui";
import { AREAS } from "@/lib/areas";

/**
 * Auto-scrolling strip of service areas on the home page. Uses the global
 * `.marquee-track` animation (pauses on hover, static for reduced motion).
 * The list is repeated so the strip is always wider than the screen, then
 * rendered twice so the loop is seamless.
 */
export default function AreasSlider() {
  if (AREAS.length === 0) return null;

  const minCards = 6;
  const repeat = Math.max(1, Math.ceil(minCards / AREAS.length));
  const items = Array.from({ length: repeat }, () => AREAS).flat();

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 py-6 shadow-2xl backdrop-blur-sm sm:py-8 md:py-10">
      <div className="flex flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-8 md:px-10">
        <SectionHeading
          badge="المناطق التي نخدمها"
          title="فروعنا قريبة منك"
          description="اختار منطقتك واعرف عنوان الفرع والشوارع اللي بنغطيها."
        />
        <div className="mb-8 shrink-0">
          <Link href="/areas" title="كل المناطق اللي بنخدمها" className={buttonStyles.ghost}>
            كل المناطق ←
          </Link>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="marquee-track"
          style={{ animationDuration: `${items.length * 6}s` }}
        >
          {[0, 1].map((copy) =>
            items.map((area, i) => (
              <div
                key={`${copy}-${i}-${area.slug}`}
                aria-hidden={copy === 1 || i >= AREAS.length ? "true" : undefined}
                className="w-80 shrink-0 px-2.5 sm:w-96"
              >
                <AreaCard
                  area={area}
                  tabIndex={copy === 1 || i >= AREAS.length ? -1 : undefined}
                />
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
