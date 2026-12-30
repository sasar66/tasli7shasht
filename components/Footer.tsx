import Image from "next/image";
import Link from "next/link";
import {
  LEGAL_LINKS,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
  SITE_NAME,
  SITE_TAGLINE,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../lib/site";

const AGENCY_URL = "https://uniquee-ws.com";

const linkClass = "text-slate-300 transition hover:text-sky-300";

const IMPORTANT_LINKS = [
  ...NAV_LINKS,
  { title: "أسعار تصليح الشاشات", href: "/prices" },
  { title: "حاسبة الأسعار", href: "/prices/calculator" },
  { title: "تصليح شاشات في المنزل", href: "/home-repair" },
  { title: "موسوعة موديلات الشاشات", href: "/tv-models" },
  ...(NAV_LINKS.some((item) => (item.href as string) === "/blog")
    ? []
    : [{ title: "المدونة", href: "/blog" }]),
  ...LEGAL_LINKS,
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" title={`${SITE_NAME} — الصفحة الرئيسية`} className="flex items-center gap-3">
              <Image
                src="/logo.webp"
                alt={SITE_NAME}
                title={SITE_NAME}
                width={56}
                height={56}
                unoptimized
                className="h-14 w-14 rounded-xl border border-white/10 bg-slate-100 object-contain p-1"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold text-white">{SITE_NAME}</span>
                <span className="text-xs text-slate-300">{SITE_TAGLINE}</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              خدمات متكاملة في تصليح شاشات التلفزيون، تركيب الدش وضبط الإشارة،
              تركيب كاميرات المراقبة، واشتراكات IPTV بأسلوب واضح وتواصل مباشر.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">خدماتنا</h2>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {SERVICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} title={item.title} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">روابط مهمة</h2>
            <ul className="space-y-2.5 text-sm sm:text-base">
              {IMPORTANT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} title={item.title} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">تواصل معنا</h2>
            <p className="text-sm text-slate-300">
              يسعدنا استقبال استفساراتكم وحجز المواعيد عبر الهاتف أو واتساب:
            </p>
            <div className="space-y-3">
              <a
                href={whatsappLink()}
                title="تواصل معنا عبر واتساب"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <span>واتساب</span>
                <span dir="ltr">{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={PHONE_HREF}
                title="اتصل بنا"
                className="flex items-center justify-between rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-sm font-bold text-sky-300 transition hover:bg-sky-500/20"
              >
                <span>اتصال هاتفي</span>
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-slate-300">
            شكرًا لزيارتكم موقعنا وثقتكم في خدماتنا — نسعد دائمًا بخدمتكم.
          </p>
          <p className="text-xs text-slate-400 sm:text-sm">
            © جميع الحقوق محفوظة — تصميم وتطوير{" "}
            <a
              href={AGENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="تصميم وتطوير الموقع — uniquee-ws.com"
              className="font-bold text-sky-400 underline-offset-4 transition hover:text-sky-300 hover:underline"
            >
              uniquee-ws.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}