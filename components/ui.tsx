import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../lib/site";
import { faqSchema } from "../lib/schema";
import JsonLd from "./JsonLd";

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}


const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition sm:text-base";

export const buttonStyles = {
  whatsapp: cx(BUTTON_BASE, "bg-emerald-500 text-slate-950 hover:bg-emerald-400"),
  primary: cx(BUTTON_BASE, "bg-sky-500 text-slate-950 hover:bg-sky-400"),
  phone: cx(
    BUTTON_BASE,
    "border border-sky-400/40 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20",
  ),
  ghost: cx(
    BUTTON_BASE,
    "border border-white/15 bg-slate-950/60 text-slate-200 hover:border-sky-400/40 hover:text-sky-300",
  ),
};

export function WhatsAppButton({
  message,
  children,
  className,
}: {
  message?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      title="تواصل معنا عبر واتساب"
      target="_blank"
      rel="noopener noreferrer"
      className={cx(buttonStyles.whatsapp, className)}
    >
      {children ?? "تواصل عبر واتساب"}
    </a>
  );
}

export function PhoneButton({ className }: { className?: string }) {
  return (
    <a href={PHONE_HREF} title={`اتصل بنا على ${PHONE_DISPLAY}`} className={cx(buttonStyles.phone, className)}>
      اتصال: <span dir="ltr">{PHONE_DISPLAY}</span>
    </a>
  );
}

/** WhatsApp + phone, the standard pair used across the site. */
export function ContactButtons({
  message,
  whatsappLabel,
  showNumber = false,
}: {
  message?: string;
  whatsappLabel?: string;
  showNumber?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <WhatsAppButton message={message}>
        {whatsappLabel ??
          (showNumber ? (
            <>
              واتساب: <span dir="ltr">{WHATSAPP_DISPLAY}</span>
            </>
          ) : (
            "تواصل عبر واتساب"
          ))}
      </WhatsAppButton>
      <PhoneButton />
    </div>
  );
}

export function Badge({
  children,
  tone = "sky",
}: {
  children: ReactNode;
  tone?: "sky" | "emerald";
}) {
  return (
    <span
      className={cx(
        "inline-block rounded-full border px-4 py-1.5 text-xs font-bold sm:text-sm",
        tone === "sky"
          ? "border-sky-400/30 bg-sky-500/15 text-sky-300"
          : "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  badge,
  title,
  description,
  tone,
  flush = false,
  className,
}: {
  badge?: string;
  title: string;
  description?: ReactNode;
  tone?: "sky" | "emerald";
  flush?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl space-y-3", !flush && "mb-8", className)}>
      {badge && <Badge tone={tone}>{badge}</Badge>}
      <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export function NumberBadge({ value }: { value: number }) {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sm font-extrabold text-sky-300">
      {String(value).padStart(2, "0")}
    </span>
  );
}

export function PageContainer({
  children,
  narrow = false,
}: {
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <main
      id="main"
      className={cx(
        "mx-auto space-y-10 px-4 py-12 md:space-y-14 md:py-16",
        narrow ? "max-w-4xl" : "max-w-6xl",
      )}
    >
      {children}
    </main>
  );
}
export function Panel({
  children,
  id,
  className,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cx(
        "rounded-3xl border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:p-10",
        className,
      )}
    >
      {children}
    </section>
  );
}
export const cardStyles =
  "rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-sky-400/40 sm:p-6";

export function InfoCard({
  title,
  children,
  index,
  className,
}: {
  title: string;
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <article className={cx(cardStyles, "space-y-3", className)}>
      {index !== undefined && <NumberBadge value={index} />}
      <h3 className="text-lg font-extrabold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
        {children}
      </p>
    </article>
  );
}

export function FramedImage({
  src,
  alt,
  eager = false,
  className = "h-64 sm:h-80",
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-2 shadow-xl">
      <div className={cx("relative w-full overflow-hidden rounded-xl", className)}>
        <Image
          src={src}
          alt={alt}
          title={alt}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}
export function PageHero({
  badge,
  title,
  children,
  actions,
  image,
}: {
  badge: string;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="grid items-center gap-10 pt-2 lg:grid-cols-12">
      <div className={cx("space-y-5", image ? "lg:col-span-7" : "lg:col-span-10")}>
        <Badge>{badge}</Badge>
        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <div className="space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
          {children}
        </div>
        {actions && <div className="pt-2">{actions}</div>}
      </div>

      {image && (
        <div className="lg:col-span-5">
          <FramedImage
            src={image.src}
            alt={image.alt}
            eager
            className="h-72 sm:h-96"
          />
        </div>
      )}
    </section>
  );
}

export function ReviewCard({
  quote,
  name,
  meta,
  className,
}: {
  quote: string;
  name: string;
  meta: string;
  className?: string;
}) {
  return (
    <figure
      className={cx(
        "flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/70 p-5 sm:p-6",
        className,
      )}
    >
      <blockquote className="text-sm leading-relaxed text-slate-200 sm:text-base">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 border-t border-white/10 pt-4">
        <div className="font-extrabold text-white">{name}</div>
        <div className="text-xs font-semibold text-sky-400 sm:text-sm">{meta}</div>
      </figcaption>
    </figure>
  );
}

export function FaqList({
  items,
  defaultOpenFirst = true,
}: {
  items: { question: string; answer: string }[];
  defaultOpenFirst?: boolean;
}) {
  return (
    <div className="space-y-3">
      <JsonLd data={faqSchema(items)} />
      {items.map((item, index) => (
        <details
          key={item.question}
          open={defaultOpenFirst && index === 0}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 open:border-sky-400/30"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-extrabold text-white transition hover:bg-slate-900/70 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300 transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
export function CtaPanel({
  badge = "تواصل مباشر وحجز سريع",
  title,
  children,
  message,
  extra,
}: {
  badge?: string;
  title: string;
  children: ReactNode;
  message?: string;
  extra?: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-emerald-400/25 bg-slate-950/85 p-6 shadow-2xl backdrop-blur-sm sm:p-10 md:p-12">
      <div className="max-w-3xl space-y-5">
        <Badge tone="emerald">{badge}</Badge>
        <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl sm:leading-tight">
          {title}
        </h2>
        <div className="text-base leading-relaxed text-slate-200 sm:text-lg">
          {children}
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <ContactButtons message={message} showNumber />
          {extra}
        </div>
      </div>
    </section>
  );
}

export function BackToServicesLink() {
  return (
    <Link href="/#services" title="كل خدمات الصيانة والتركيب" className={buttonStyles.ghost}>
      كل الخدمات
    </Link>
  );
}
