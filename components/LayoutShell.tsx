"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import BackgroundVideo from "./BackgroundVideo";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  // لوحة تحكم Sanity: شاشة كاملة بدون Navbar أو Footer أو واتساب وبألوان واضحة
  if (isStudio) {
    return (
      <div dir="ltr" className="h-screen w-screen overflow-hidden bg-white text-slate-900">
        {children}
      </div>
    );
  }

  // باقي صفحات الموقع: نفس التصميم الأصلي بالكامل
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
      >
        تخطي إلى المحتوى
      </a>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_#0c4a6e_0%,_#020617_60%)]"
      >
        <BackgroundVideo src="/hero-bg.mp4" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/85" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>

      <FloatingWhatsApp />
    </>
  );
}