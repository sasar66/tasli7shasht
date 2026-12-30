import type { Metadata } from "next";
import { getCanonicalUrl } from "../site";
import type { Article } from "./types";
import soundNoPicture from "./faults/sound-no-picture";
import blueScreen from "./faults/blue-screen";
import dimBacklight from "./faults/dim-backlight";
import logoThenOff from "./faults/logo-then-off";
import darkSpots from "./faults/dark-spots";
import linesOnScreen from "./faults/lines-on-screen";
import noPower from "./faults/no-power";
import flickering from "./faults/flickering";
import turnsOffByItself from "./faults/turns-off-by-itself";
import hdmiNoSignal from "./faults/hdmi-no-signal";
import brokenScreen from "./faults/broken-screen";
import soundWifiSoftware from "./faults/sound-wifi-software";
import backlightRepair from "./guides/backlight-repair";
import backlightVsPanel from "./guides/backlight-vs-panel";
import repairOrReplace from "./guides/repair-or-replace";
import tvCare from "./guides/tv-care";
import ledReplacement from "./prices/led-replacement";
import panelReplacement from "./prices/panel-replacement";
import homeRepair from "./home-repair";

export type { Article, ArticleSection } from "./types";

const GROUPS = {
  faults: [soundNoPicture, blueScreen, dimBacklight, logoThenOff, darkSpots, linesOnScreen, noPower, flickering, turnsOffByItself, hdmiNoSignal, brokenScreen, soundWifiSoftware],
  guides: [backlightRepair, backlightVsPanel, repairOrReplace, tvCare],
  prices: [ledReplacement, panelReplacement],
} satisfies Record<string, Article[]>;

export type ArticleGroup = keyof typeof GROUPS;

export const ARTICLES: Article[] = [...Object.values(GROUPS).flat(), homeRepair];

export function articlesIn(group: ArticleGroup): Article[] {
  return GROUPS[group];
}

export function getArticle(group: ArticleGroup, slug: string): Article | undefined {
  return articlesIn(group).find((a) => a.slug === slug);
}

export function articleMetadata(article: Article): Metadata {
  const url = getCanonicalUrl(article.path);
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url,
      type: "article",
      locale: "ar_EG",
      images: [article.image.src],
    },
  };
}
