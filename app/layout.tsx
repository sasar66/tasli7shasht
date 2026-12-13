import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { SITE_DOMAIN, SITE_NAME, getCanonicalUrl } from "../lib/site";
import "./globals.css";
import LayoutShell from "../components/LayoutShell";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const HOME_TITLE = "صيانة وتصليح شاشات التلفزيون وتركيب دش وكاميرات و IPTV";
const HOME_DESCRIPTION =
  "خدمات صيانة وتصليح شاشات LED و LCD و Smart وتركيب دش وضبط إشارة وتركيب كاميرات مراقبة وتفعيل اشتراكات IPTV بوضوح واحترافية وتواصل مباشر عبر واتساب.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: getCanonicalUrl("/"),
    siteName: SITE_NAME,
    locale: "ar_EG",
    type: "website",
    images: ["/hero-side.webp"],
  },
  verification: {
    google: "WxdjAtp9QqCIuaFXgHaWXP1oPeJaHK4bdt6dwYKvh9M",
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="min-h-screen bg-slate-950 font-sans text-white antialiased">
        <Suspense
          fallback={<div className="min-h-screen bg-slate-950">{children}</div>}
        >
          <LayoutShell>{children}</LayoutShell>
        </Suspense>
      </body>
    </html>
  );
}