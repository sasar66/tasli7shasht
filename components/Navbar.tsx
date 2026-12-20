"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NAV_LINKS,
  SERVICES,
  SITE_NAME,
  SITE_TAGLINE,
  whatsappLink,
} from "../lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesActive = SERVICES.some((s) => isActive(pathname, s.href));

  const closeAllMenus = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!servicesOpen && !mobileMenuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (
        servicesOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen, mobileMenuOpen]);

  const desktopLink = (active: boolean) =>
    `rounded-lg px-3 py-2 text-base font-bold transition hover:text-sky-300 ${
      active ? "text-sky-300" : "text-slate-200"
    }`;

  const mobileLink = (active: boolean) =>
    `rounded-xl px-4 py-3 text-base font-bold transition hover:bg-slate-900 hover:text-sky-300 ${
      active ? "bg-slate-900 text-sky-300" : "text-slate-200"
    }`;

  const filteredLinks = NAV_LINKS.filter(
    (l) => (l.href as string) !== "/" && (l.href as string) !== "/blog"
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" title={`${SITE_NAME} — الصفحة الرئيسية`} onClick={closeAllMenus} className="flex items-center gap-3">
          <Image
            src="/logo.webp"
            alt={SITE_NAME}
            title={SITE_NAME}
            width={56}
            height={56}
            unoptimized
            loading="eager"
            className="h-12 w-12 rounded-xl border border-white/10 bg-slate-100 object-contain p-1 sm:h-14 sm:w-14"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold text-white sm:text-xl">
              {SITE_NAME}
            </span>
            <span className="hidden text-xs font-medium text-slate-400 sm:block">
              {SITE_TAGLINE}
            </span>
          </div>
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 lg:flex">
          <Link href="/" title="الرئيسية" onClick={closeAllMenus} className={desktopLink(pathname === "/")}>
            الرئيسية
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 ${desktopLink(servicesActive)}`}
            >
              خدماتنا
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`h-4 w-4 text-sky-400 transition ${servicesOpen ? "rotate-180" : ""}`}
              >
                <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
                {SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    title={service.title}
                    onClick={closeAllMenus}
                    className={`block rounded-xl px-4 py-2.5 text-base font-bold transition hover:bg-slate-800 hover:text-sky-300 ${
                      isActive(pathname, service.href) ? "text-sky-300" : "text-slate-200"
                    }`}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            title="المدونة"
            onClick={closeAllMenus}
            className={desktopLink(isActive(pathname, "/blog"))}
          >
            المدونة
          </Link>

          {filteredLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              title={link.title}
              onClick={closeAllMenus}
              className={desktopLink(isActive(pathname, link.href))}
            >
              {link.title}
            </Link>
          ))}

          <a
            href={whatsappLink()}
            title="تواصل معنا عبر واتساب"
            target="_blank"
            rel="noopener noreferrer"
            className="ms-3 rounded-xl bg-emerald-500 px-5 py-2.5 text-base font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            تواصل عبر واتساب
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-white transition hover:bg-slate-800 lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="القائمة الرئيسية"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-white/10 bg-slate-950 px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <Link href="/" title="الرئيسية" onClick={closeAllMenus} className={mobileLink(pathname === "/")}>
              الرئيسية
            </Link>

            <p className="px-4 pb-1 pt-3 text-xs font-bold text-slate-400">خدماتنا</p>
            {SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                title={service.title}
                onClick={closeAllMenus}
                className={mobileLink(isActive(pathname, service.href))}
              >
                {service.title}
              </Link>
            ))}

            <div className="my-2 border-t border-white/10" />

            <Link
              href="/blog"
              title="المدونة"
              onClick={closeAllMenus}
              className={mobileLink(isActive(pathname, "/blog"))}
            >
              المدونة
            </Link>

            {filteredLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                title={link.title}
                onClick={closeAllMenus}
                className={mobileLink(isActive(pathname, link.href))}
              >
                {link.title}
              </Link>
            ))}

            <a
              href={whatsappLink()}
              title="تواصل معنا عبر واتساب"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAllMenus}
              className="mt-3 rounded-xl bg-emerald-500 px-4 py-3.5 text-center text-base font-extrabold text-slate-950 transition hover:bg-emerald-400"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}