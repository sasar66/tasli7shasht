/** One "service in area" page. Prose is written per area; titles and links are derived. */
export interface LocalContent {
  /** Area slug from lib/areas. */
  area: string;
  description: string;
  answer: string;
  table: { title: string; columns: string[]; rows: string[][] };
  sections: { heading: string; paragraphs: string[] }[];
  /** [question, answer] pairs. */
  faqs: string[][];
}
