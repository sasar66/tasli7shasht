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
import heliopolis from "./home/heliopolis";
import newNozha from "./home/new-nozha";
import sheraton from "./home/sheraton";
import nasrCity from "./home/nasr-city";
import gardenia from "./home/gardenia";
import firstSettlement from "./home/first-settlement";
import fifthSettlement from "./home/fifth-settlement";
import rehab from "./home/rehab";
import obour from "./home/obour";
import shorouk from "./home/shorouk";
import madinaty from "./home/madinaty";
import dokki from "./home/dokki";
import mohandessin from "./home/mohandessin";
import mokattam from "./home/mokattam";

export type { Article, ArticleSection } from "./types";

const GROUPS = {
  faults: [soundNoPicture, blueScreen, dimBacklight, logoThenOff, darkSpots, linesOnScreen, noPower, flickering, turnsOffByItself, hdmiNoSignal, brokenScreen, soundWifiSoftware],
  guides: [backlightRepair, backlightVsPanel, repairOrReplace, tvCare],
  prices: [ledReplacement, panelReplacement],
  "home-repair": [heliopolis, newNozha, sheraton, nasrCity, gardenia, firstSettlement, fifthSettlement, rehab, obour, shorouk, madinaty, dokki, mohandessin, mokattam],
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
