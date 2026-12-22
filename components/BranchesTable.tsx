import Link from "next/link";
import { AREAS } from "@/lib/areas";

/**
 * Every branch address, one row per branch, each linking to its area page
 * with the anchor "تصليح شاشات في <المنطقة>" (the query each area page targets).
 */
export default function BranchesTable({ service = "تصليح شاشات" }: { service?: string }) {
  const rows = AREAS.flatMap((area) =>
    area.branches.map((branch, i) => ({ area, branch, i })),
  );

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[560px] border-collapse text-right text-sm sm:text-base">
        <thead>
          <tr className="bg-slate-950/80 text-white">
            <th scope="col" className="p-4 font-extrabold">
              المنطقة
            </th>
            <th scope="col" className="p-4 font-extrabold">
              عنوان الفرع
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ area, branch, i }) => (
            <tr key={`${area.slug}-${i}`} className="border-t border-white/10 align-top">
              <th scope="row" className="p-4 font-bold">
                <Link
                  href={`/areas/${area.slug}`}
                  title={`${service} في ${area.name}`}
                  className="text-sky-300 underline-offset-4 hover:underline"
                >
                  {service} في {area.name}
                </Link>
              </th>
              <td className="p-4 leading-relaxed text-slate-300">{branch.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
