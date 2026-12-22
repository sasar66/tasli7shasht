/**
 * Service areas. Each area gets:
 *  - a card in /areas and in the home-page slider
 *  - its own page at /areas/<slug> (long-form, local SEO content, 1500+ words)
 *
 * To add an area: create lib/areas/<slug>.ts and register it in index.ts.
 * Content must be written for that area specifically (streets, landmarks,
 * building types, what local competitors miss) — never copy another area's
 * text with the name swapped.
 *
 * Do not add claims we can't back up (prices, years of experience, customer
 * counts, warranty durations). Warranty wording points to /warranty-terms.
 */

export interface AreaSection {
  heading: string;
  paragraphs: string[];
  bullets?: { title: string; text: string }[];
  /** internal links shown under the section, e.g. to brand pages */
  links?: { href: string; label: string }[];
}

export interface AreaBranch {
  /** full street address shown on the page and in the schema */
  address: string;
  /** text sent to Google Maps for the embedded map */
  mapQuery: string;
}

export interface Area {
  slug: string;
  /** short name, e.g. "عين شمس" */
  name: string;
  /** one-line card text for /areas and the slider */
  cardText: string;
  /** hero image (also used for the card, social sharing and schema) */
  image?: { src: string; alt: string };
  /** governorate for the schema address; defaults to القاهرة */
  region?: "القاهرة" | "الجيزة" | "القليوبية";
  /** physical branches customers can come to */
  branches: AreaBranch[];
  /** slugs of neighbouring areas, linked at the bottom of the page */
  nearby?: string[];
  /** streets, sub-districts and landmarks we cover inside/around the area */
  coverage: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroIntro: string[];
  sections: AreaSection[];
  /** "what you usually find" vs "what we do" — about the market, no competitor names */
  comparison: { topic: string; market: string; us: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
  /** ISO date the page content was last reviewed */
  updatedAt: string;
}
