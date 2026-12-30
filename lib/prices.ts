/**
 * Indicative prices (EGP) for Cairo, by screen size.
 *
 * Source: the price tables the owner published on the blog
 * (/blog/tv-led-replacement-prices-cairo and /blog/tv-panel-replacement-prices-cairo).
 * If a price changes, update it here AND in those two articles, otherwise the
 * site shows two different prices. Never add a number the owner didn't give us.
 */
export type PriceRange = readonly [min: number, max: number];

export interface SizePrice {
  size: number;
  /** null = no published range, priced per model after inspection */
  led: PriceRange | null;
  panel: PriceRange | null;
}

export const PRICES_YEAR = 2027;
/** ISO date the prices were last reviewed */
export const PRICES_UPDATED_AT = "2026-12-30";

export const LED_PRICES_URL = "/prices/led-replacement";
export const PANEL_PRICES_URL = "/prices/panel-replacement";

export const SIZE_PRICES: SizePrice[] = [
  { size: 32, led: [700, 1000], panel: [2000, 4000] },
  { size: 39, led: [850, 1200], panel: [3000, 5000] },
  { size: 40, led: [900, 1300], panel: [3500, 5500] },
  { size: 42, led: [950, 1400], panel: [4000, 6000] },
  { size: 43, led: [1000, 1500], panel: [4000, 7000] },
  { size: 48, led: [1400, 1800], panel: [5000, 8000] },
  { size: 49, led: [1500, 2000], panel: [5500, 9000] },
  { size: 50, led: [1600, 2200], panel: [6000, 10000] },
  { size: 55, led: [1800, 2800], panel: [7000, 13000] },
  { size: 58, led: [2000, 3000], panel: [8000, 14000] },
  { size: 60, led: [2200, 3200], panel: [9000, 16000] },
  { size: 65, led: [2500, 3800], panel: [10000, 20000] },
  { size: 70, led: [3000, 4500], panel: [13000, 25000] },
  { size: 75, led: [3500, 5500], panel: [15000, 30000] },
  { size: 77, led: null, panel: null },
  { size: 85, led: [4500, 8000], panel: null },
];

const number = new Intl.NumberFormat("en-US");

export function formatRange(range: PriceRange | null): string {
  if (!range) return "حسب الموديل";
  return `${number.format(range[0])} – ${number.format(range[1])}`;
}

/** e.g. priceText("led", 43) -> "من 1,000 لـ 1,500 جنيه" */
export function priceText(kind: "led" | "panel", size: number): string {
  const range = SIZE_PRICES.find((r) => r.size === size)?.[kind];
  if (!range) return "سعر بيتحدد حسب الموديل";
  return `من ${number.format(range[0])} لـ ${number.format(range[1])} جنيه`;
}
