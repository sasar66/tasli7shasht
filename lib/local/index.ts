import { getArea } from "@/lib/areas";
import type { Area } from "@/lib/areas/types";
import cameras from "./cameras";
import dish from "./dish";
import faults from "./faults";
import iptv from "./iptv";
import type { LocalContent } from "./types";

export type LocalServiceKey = "dish" | "cameras" | "iptv" | "faults";

interface LocalService {
  /** route prefix: `${base}/<area>` */
  base: string;
  /** page name before the area, e.g. "فني دش" */
  name: string;
  /** page the visitor goes back to */
  parent: { name: string; path: string };
  badge: string;
  whatsappLabel: string;
  tableBadge: string;
  steps: { title: string; text: string }[];
  pages: LocalContent[];
}

export const LOCAL_SERVICES: Record<LocalServiceKey, LocalService> = {
  dish: {
    base: "/dish-installation",
    name: "فني دش",
    parent: { name: "تركيب دش", path: "/dish-installation" },
    badge: "تركيب وصيانة دش",
    whatsappLabel: "ابعت صورة الطبق",
    tableBadge: "دليل سريع",
    steps: [
      { title: "ابعت المشكلة", text: "صورة الطبق أو رسالة الرسيفر، ورقم الدور، وعدد الشاشات." },
      { title: "قياس وتكلفة", text: "بنقيس عند الطبق والرسيفر، ونقولك السبب والتكلفة قبل الشغل." },
      { title: "تنفيذ وتجربة", text: "تثبيت وضبط وترتيب قنوات، وتجربة كل شاشة قدامك." },
    ],
    pages: dish,
  },
  cameras: {
    base: "/cameras-installation",
    name: "تركيب وصيانة كاميرات مراقبة",
    parent: { name: "تركيب كاميرات", path: "/cameras-installation" },
    badge: "كاميرات مراقبة",
    whatsappLabel: "اطلب معاينة على واتساب",
    tableBadge: "خطط صح",
    steps: [
      { title: "صور المكان", text: "ابعت المداخل والزوايا المهمة، وقول محتاج تراقب إيه بالظبط." },
      { title: "معاينة وعرض", text: "توزيع واضح للكاميرات والسلك والتخزين، والسعر قبل التنفيذ." },
      { title: "تشغيل وتسليم", text: "تجربة ليل ونهار، وضبط الموبايل، والباسورد بيفضل معاك." },
    ],
    pages: cameras,
  },
  iptv: {
    base: "/iptv-subscriptions",
    name: "اشتراكات IPTV",
    parent: { name: "اشتراكات IPTV", path: "/iptv-subscriptions" },
    badge: "تفعيل وتجديد IPTV",
    whatsappLabel: "اسأل عن الاشتراك",
    tableBadge: "قبل ما تشترك",
    steps: [
      { title: "ابعت جهازك", text: "موديل الشاشة أو الـ TV Box ونتيجة اختبار سرعة النت." },
      { title: "اعرف التفاصيل", text: "المدة والسعر وعدد الأجهزة والمحتوى المتاح قبل الدفع." },
      { title: "تفعيل وتجربة", text: "نساعدك في التطبيق والدخول، وتتأكد إن التشغيل ثابت عندك." },
    ],
    pages: iptv,
  },
  faults: {
    base: "/tv-faults",
    name: "أعطال وصيانة الشاشات",
    parent: { name: "تصليح شاشات", path: "/tv-repair" },
    badge: "أعطال الشاشات",
    whatsappLabel: "ابعت فيديو العطل",
    tableBadge: "تشخيص سريع",
    steps: [
      { title: "صور العطل", text: "فيديو قصير مع الماركة والموديل والمقاس، من غير ما تفتح الشاشة." },
      { title: "فحص وتكلفة", text: "نحدد السبب ونقولك التكلفة، والقرار ليك قبل أي تصليح." },
      { title: "تصليح وتجربة", text: "تجربة الصورة والصوت والمداخل، والضمان حسب الشروط المنشورة." },
    ],
    pages: faults,
  },
};

export const LOCAL_SERVICE_KEYS = Object.keys(LOCAL_SERVICES) as LocalServiceKey[];

/** Branch as people say it, shown in titles ("فرع الحجاز"). */
const BRANCH_NAMES: Record<string, string> = {
  heliopolis: "فرع الحجاز",
  "new-nozha": "فرع طه حسين",
  sheraton: "فرع الرشيدي",
  "nasr-city": "فرع مكرم عبيد",
  gardenia: "فرع جاردينيا سيتي",
  "first-settlement": "فرع البنفسج",
  "fifth-settlement": "فرع ووتر واي",
  rehab: "فرع الرحاب 2",
  obour: "فرع الحي التاسع",
  shorouk: "فرع دار مصر",
  madinaty: "فرع مجموعة 103",
  dokki: "فرع محيي الدين أبو العز",
  mohandessin: "فرع شارع شهاب",
  mokattam: "فرع شارع 9",
  maadi: "فرع أحمد زكي",
};

export interface LocalPage {
  key: LocalServiceKey;
  service: LocalService;
  area: Area;
  content: LocalContent;
  path: string;
  /** "فني دش مصر الجديدة" */
  name: string;
  branch: string;
  image: { src: string; alt: string };
}

export function getLocalPage(key: LocalServiceKey, slug: string): LocalPage | undefined {
  const service = LOCAL_SERVICES[key];
  const content = service.pages.find((p) => p.area === slug);
  const area = getArea(slug);
  if (!content || !area) return undefined;
  const name = `${service.name} ${area.name}`;
  return {
    key,
    service,
    area,
    content,
    path: `${service.base}/${slug}`,
    name,
    branch: BRANCH_NAMES[slug],
    image: { src: `/local/${key}-${slug}.webp`, alt: `${name} - ${BRANCH_NAMES[slug]}` },
  };
}

export function localPages(key: LocalServiceKey): LocalPage[] {
  return LOCAL_SERVICES[key].pages.map((p) => getLocalPage(key, p.area)!);
}

export const allLocalPages = (): LocalPage[] => LOCAL_SERVICE_KEYS.flatMap(localPages);

export const LOCAL_UPDATED_AT = "2026-12-30";
