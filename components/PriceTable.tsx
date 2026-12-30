import { SIZE_PRICES, formatRange } from "@/lib/prices";

/** LED + panel price ranges side by side, or one column only; `sizes` limits the rows. */
export default function PriceTable({
  show = "both",
  sizes,
}: {
  show?: "both" | "led" | "panel";
  sizes?: number[];
}) {
  const rows = sizes ? SIZE_PRICES.filter((r) => sizes.includes(r.size)) : SIZE_PRICES;
  const led = show !== "panel";
  const panel = show !== "led";
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full border-collapse text-right text-sm sm:text-base">
        <caption className="sr-only">أسعار استرشادية بالجنيه المصري حسب مقاس الشاشة</caption>
        <thead>
          <tr className="bg-slate-950/80 text-white">
            <th scope="col" className="p-3 font-extrabold sm:p-4">المقاس</th>
            {led && <th scope="col" className="p-3 font-extrabold sm:p-4">تغيير الليدات (جنيه)</th>}
            {panel && <th scope="col" className="p-3 font-extrabold sm:p-4">تغيير البانل (جنيه)</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size} className="border-t border-white/10">
              <th scope="row" className="whitespace-nowrap p-3 font-bold text-sky-300 sm:p-4">
                {row.size} بوصة
              </th>
              {led && <td className="p-3 text-slate-200 sm:p-4">{formatRange(row.led)}</td>}
              {panel && <td className="p-3 text-slate-200 sm:p-4">{formatRange(row.panel)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
