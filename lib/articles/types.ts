import type { AreaSection } from "../areas/types";

/**
 * One topic page (fault, guide, price detail, home repair), rendered by
 * components/ArticlePage. To add one: create the file under lib/articles/<group>/
 * and register it in index.ts; route, sitemap, llms.txt and the links on
 * /tv-repair pick it up from there.
 *
 * No invented prices or warranty durations: prices come from lib/prices.ts.
 */
export interface ArticleSection extends AreaSection {
  image?: { src: string; alt: string };
}

export interface Article {
  /** site path, e.g. "/faults/blue-screen" */
  path: string;
  slug: string;
  /** short name for breadcrumbs and cards */
  name: string;
  cardText: string;
  badge?: string;
  image: { src: string; alt: string };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** 40-60 word direct answer, shown first (featured snippet / AI overview) */
  quickAnswer: string;
  /** main table; the default headings are "what you see / cause / fix" */
  diagnosis: { sign: string; cause: string; action: string }[];
  table?: { badge: string; title: string; columns: [string, string, string] };
  /** by default: steps the customer can do safely without opening the set */
  steps: { title: string; text: string }[];
  stepsIntro?: { badge: string; title: string; description: string };
  sections: ArticleSection[];
  /** which price column to show */
  price?: "led" | "panel" | "both";
  /** limits the price table to these sizes */
  sizes?: number[];
  priceTitle?: string;
  priceNote?: string;
  showBranches?: boolean;
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string; text: string }[];
  ctaTitle?: string;
  message?: string;
  updatedAt: string;
}
