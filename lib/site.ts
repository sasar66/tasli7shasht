export const SITE_DOMAIN =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tasli7shasht.com";

export const SITE_NAME = "تصليح شاشات";
export const SITE_TAGLINE = "صيانة • دش • كاميرات • IPTV";

/**
 * Canonical URL for a path. Next.js redirects "/about/" to "/about" by default
 * (trailingSlash is off), so canonicals must not end with a slash or search
 * engines would be pointed at a redirect.
 */
export function getCanonicalUrl(path: string = "/"): string {
  const cleanDomain = SITE_DOMAIN.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanPath === "/") return `${cleanDomain}/`;
  return `${cleanDomain}${cleanPath.replace(/\/+$/, "")}`;
}

/* ---------- Contact ---------- */

export const WHATSAPP_NUMBER = "201028974974";
export const WHATSAPP_DISPLAY = "01028974974";
export const HOME_TITLE = "صيانة وتصليح شاشات التلفزيون وتركيب دش وكاميرات و IPTV";
export const HOME_DESCRIPTION =
  "خدمات صيانة وتصليح شاشات LED و LCD و Smart وتركيب دش وضبط إشارة وتركيب كاميرات مراقبة وتفعيل اشتراكات IPTV بوضوح واحترافية وتواصل مباشر عبر واتساب.";

export const PHONE_DISPLAY = "01024856600";
export const PHONE_HREF = "tel:+201024856600";

export const DEFAULT_WHATSAPP_MESSAGE =
  "مرحبًا، أرغب في الاستفسار عن خدماتكم.";

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ---------- Services ---------- */

export const SERVICES = [
  {
    title: "تصليح شاشات",
    tag: "صيانة وفحص",
    href: "/tv-repair",
    description:
      "فحص دقيق ومعالجة أعطال الصورة، الإضاءة الخلفية، كارت الباور، والصوت لمختلف أنواع الشاشات الحديثة والقديمة.",
  },
  {
    title: "تركيب دش",
    tag: "إشارة وبرمجة",
    href: "/dish-installation",
    description:
      "تركيب أطباق الدش وتثبيتها بإحكام، ضبط الإشارة وتقليل التقطيع، وبرمجة الرسيفرات وتنظيم القنوات.",
  },
  {
    title: "تركيب كاميرات",
    tag: "حماية ومراقبة",
    href: "/cameras-installation",
    description:
      "تجهيز وتركيب كاميرات المراقبة الداخلية والخارجية للمنازل والمحلات والشركات مع ضبط زوايا الرؤية والمتابعة.",
  },
  {
    title: "اشتراكات IPTV",
    tag: "بث مستقر",
    href: "/iptv-subscriptions",
    description:
      "توفير وتفعيل وتجديد اشتراكات IPTV على الشاشات الذكية والأجهزة المتوافقة باستقرار وسهولة.",
  },
] as const;

export const NAV_LINKS = [
  { title: "الرئيسية", href: "/" },
  { title: "المناطق", href: "/areas" },
  { title: "أنواع الشاشات", href: "/tv-brands" },
  { title: "من نحن", href: "/about" },
  { title: "تواصل معنا", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { title: "سياسة الخصوصية", href: "/privacy-policy" },
  { title: "شروط الضمان والاستخدام", href: "/warranty-terms" },
] as const;
