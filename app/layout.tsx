import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const HOME_TITLE = "صيانة وتصليح شاشات التلفزيون وتركيب دش وكاميرات و IPTV";
const HOME_DESCRIPTION =
  "خدمات صيانة وتصليح شاشات LED و LCD و Smart وتركيب دش وضبط إشارة وتركيب كاميرات مراقبة وتفعيل اشتراكات IPTV بوضوح واحترافية وتواصل مباشر عبر واتساب.";

/*
 * Site-wide defaults only. No `alternates.canonical` here on purpose: a
 * canonical set in the root layout is inherited by every page that doesn't
 * set its own, which pointed all blog posts at the home page. Each page sets
 * its own canonical instead.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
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
        {children}
      </body>
    </html>
  );
}
