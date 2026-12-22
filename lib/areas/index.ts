import type { Area } from "./types";
import ainShams from "./ain-shams";
import heliopolis from "./heliopolis";
import nasrCity from "./nasr-city";
import newNozha from "./new-nozha";
import sheraton from "./sheraton";
import gardenia from "./gardenia";
import firstSettlement from "./first-settlement";
import fifthSettlement from "./fifth-settlement";
import rehab from "./rehab";
import madinaty from "./madinaty";
import shorouk from "./shorouk";
import obour from "./obour";
import mostakbalCity from "./mostakbal-city";
import badrCity from "./badr-city";
import elSalam from "./el-salam";
import elMarg from "./el-marg";
import elKhosous from "./el-khosous";
import ezbetElNakhl from "./ezbet-el-nakhl";
import matariya from "./matariya";
import helmeyetElZaytoun from "./helmeyet-el-zaytoun";
import hadayekElKobba from "./hadayek-el-kobba";
import abbasiya from "./abbasiya";
import zawyaElHamra from "./zawya-el-hamra";
import sharabia from "./sharabia";
import shubraMasr from "./shubra-masr";
import shubraElKheima from "./shubra-el-kheima";
import mokattam from "./mokattam";
import maadi from "./maadi";
import dokki from "./dokki";
import mohandessin from "./mohandessin";
import imbaba from "./imbaba";
import warraq from "./warraq";
import bulaqElDakrour from "./bulaq-el-dakrour";

export type { Area, AreaBranch, AreaSection } from "./types";

/** Order = order on /areas and in the home-page slider. */
export const AREAS: Area[] = [
  ainShams,
  heliopolis,
  nasrCity,
  newNozha,
  sheraton,
  gardenia,
  firstSettlement,
  fifthSettlement,
  rehab,
  madinaty,
  shorouk,
  obour,
  mostakbalCity,
  badrCity,
  elSalam,
  elMarg,
  elKhosous,
  ezbetElNakhl,
  matariya,
  helmeyetElZaytoun,
  hadayekElKobba,
  abbasiya,
  zawyaElHamra,
  sharabia,
  shubraMasr,
  shubraElKheima,
  mokattam,
  maadi,
  dokki,
  mohandessin,
  imbaba,
  warraq,
  bulaqElDakrour,
];

export function getArea(slug: string): Area | undefined {
  return AREAS.find((area) => area.slug === slug);
}

/** Neighbouring areas that actually have a page (unknown slugs are skipped). */
export function getNearbyAreas(area: Area): Area[] {
  return (area.nearby ?? [])
    .map((slug) => getArea(slug))
    .filter((a): a is Area => Boolean(a));
}
