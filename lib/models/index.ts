import lg from "./lg";
import samsung from "./samsung";
import toshiba from "./toshiba";
import tornado from "./tornado";

/**
 * TV model encyclopedia (/tv-models). Only list models seen on the maker's
 * Egyptian site or a large retailer (see `sources` in each file), and never
 * attribute a fault to one model without evidence: faults are described by
 * backlight technology instead.
 */
export interface ModelBrand {
  slug: string;
  name: string;
  latin: string;
  cardText: string;
  image: { src: string; alt: string };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  quickAnswer: string;
  /** a real model number split into its parts */
  decode: { code: string; intro: string; parts: { part: string; meaning: string }[]; note: string };
  /** generation lookup, when the letters tell the year */
  years?: { title: string; intro: string; rows: { code: string; meaning: string }[] };
  groups: { title: string; intro: string; rows: { series: string; sizes: string; tech: string; light: string }[] }[];
  /** faults to expect by panel/backlight type */
  faults: { title: string; text: string }[];
  sections: { heading: string; paragraphs: string[]; links?: { href: string; label: string }[] }[];
  faqs: { question: string; answer: string }[];
  source: string;
}

export const MODELS_CHECKED_AT = "2026-12-30";

export const MODEL_BRANDS: ModelBrand[] = [samsung, lg, toshiba, tornado];

export function getModelBrand(slug: string): ModelBrand | undefined {
  return MODEL_BRANDS.find((m) => m.slug === slug);
}
