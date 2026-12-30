"use client";

import { useState } from "react";
import { SIZE_PRICES, formatRange, type PriceRange } from "@/lib/prices";
import { whatsappLink } from "@/lib/site";
import { buttonStyles } from "./ui";

type Service = "led" | "panel" | "inspect";

const FAULTS: { id: string; label: string; service: Service; note: string }[] = [
  { id: "sound", label: "صوت شغال ومفيش صورة", service: "led", note: "أشهر سبب هو ليدات الإضاءة الخلفية، وده سعر تغيير الطقم. لو الفحص طلع الباور أو التيكون، السعر بيتغير." },
  { id: "blue", label: "الصورة لونها أزرق", service: "led", note: "لو ظبط ألوان الصورة ما حلش المشكلة، فالغالب إن الليدات ضعفت، وده سعر تغيير الطقم." },
  { id: "dim", label: "الإضاءة ضعيفة أو فيها بقع منورة", service: "led", note: "غالبًا ليدات ضعيفة أو عدسة اتحركت، وده سعر تغيير الطقم." },
  { id: "broken", label: "الشاشة مكسورة", service: "panel", note: "الكسر معناه تغيير البانل. السعر بيتأكد برقم البانل ومدى توفره." },
  { id: "lines", label: "خطوط ثابتة في الصورة", service: "inspect", note: "الخطوط ممكن تكون كابل أو تيكون أو بانل، والفرق بينهم في السعر كبير، فلازم فحص الأول." },
  { id: "power", label: "الشاشة مش بتفتح خالص", service: "inspect", note: "غالبًا باور أو مين بورد. السعر حسب القطعة التالفة، وبنقولهولك بعد الفحص وقبل الإصلاح." },
  { id: "smart", label: "مشكلة سمارت أو واي فاي أو صوت", service: "inspect", note: "ساعات بتتحل بتحديث أو إعادة ضبط من غير قطع غيار، فالسعر بعد الفحص." },
];

const BRAND_NAMES = ["سامسونج", "ال جي", "توشيبا", "تورنيدو", "ATA", "جاك", "يونيون اير", "ماركة تانية"];

const SERVICE_LABEL: Record<Service, string> = {
  led: "تغيير طقم الليدات",
  panel: "تغيير البانل",
  inspect: "فحص وتحديد العطل",
};

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-slate-950/80 px-4 py-3 text-base text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-200";

export default function PriceCalculator() {
  const [brand, setBrand] = useState(BRAND_NAMES[0]);
  const [size, setSize] = useState(43);
  const [faultId, setFaultId] = useState(FAULTS[0].id);

  const fault = FAULTS.find((f) => f.id === faultId)!;
  const row = SIZE_PRICES.find((r) => r.size === size)!;
  const range: PriceRange | null = fault.service === "inspect" ? null : row[fault.service];

  const message = [
    "مرحبًا، استخدمت حاسبة الأسعار على الموقع:",
    `الماركة: ${brand}`,
    `المقاس: ${size} بوصة`,
    `العطل: ${fault.label}`,
    range ? `التقدير: ${formatRange(range)} جنيه (${SERVICE_LABEL[fault.service]})` : "محتاج فحص لتحديد السعر",
  ].join("\n");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-brand" className={labelClass}>ماركة الشاشة</label>
            <select id="calc-brand" value={brand} onChange={(e) => setBrand(e.target.value)} className={fieldClass}>
              {BRAND_NAMES.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="calc-size" className={labelClass}>مقاس الشاشة</label>
            <select id="calc-size" value={size} onChange={(e) => setSize(Number(e.target.value))} className={fieldClass}>
              {SIZE_PRICES.map((r) => <option key={r.size} value={r.size}>{r.size} بوصة</option>)}
            </select>
          </div>
        </div>
        <fieldset>
          <legend className={labelClass}>إيه اللي بيحصل في الشاشة؟</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {FAULTS.map((f) => (
              <label
                key={f.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/40 has-checked:border-sky-400 has-checked:bg-sky-500/15 has-checked:text-white"
              >
                <input
                  type="radio"
                  name="calc-fault"
                  value={f.id}
                  checked={f.id === faultId}
                  onChange={() => setFaultId(f.id)}
                  className="h-4 w-4 shrink-0 accent-sky-400"
                />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-emerald-400/25 bg-slate-950/85 p-6">
        <div aria-live="polite" className="space-y-3">
          <p className="text-sm font-bold text-emerald-300">
            {SERVICE_LABEL[fault.service]} · {brand} {size} بوصة
          </p>
          <p className="text-3xl font-extrabold text-white sm:text-4xl">
            {range ? `${formatRange(range)} جنيه` : "السعر بعد الفحص"}
          </p>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {range || fault.service === "inspect"
              ? fault.note
              : "المقاس ده مالوش سعر ثابت، وبيتحدد حسب موديل الشاشة ورقم القطعة."}
          </p>
        </div>
        <div className="space-y-3">
          <a
            href={whatsappLink(message)}
            title="ابعت التقدير على واتساب"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles.whatsapp} w-full`}
          >
            ابعت التفاصيل واطلب فني
          </a>
          <p className="text-xs leading-relaxed text-slate-400">
            السعر استرشادي ومش عرض سعر نهائي. الموديل ورقم القطعة هما اللي بيحددوا مكانك جوه المدى.
          </p>
        </div>
      </div>
    </div>
  );
}
