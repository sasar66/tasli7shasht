/**
 * Draws the illustrations in public/guides (1200x675 webp, also used as OG images).
 * Run: node scripts/illustrations.mjs
 */
import sharp from "sharp";

const W = 1200, H = 675;
const FONT = "font-family='Segoe UI, Tahoma, Arial' font-weight='700'";
const text = (x, y, s, size = 30, fill = "#e2e8f0", anchor = "middle") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${FONT}>${s}</text>`;

const page = (body, glow = "#0ea5e9") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
 <radialGradient id="bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#12294d"/><stop offset="1" stop-color="#020617"/></radialGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="${glow}" stop-opacity=".45"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f5"/><stop offset="1" stop-color="#fde9c4"/></linearGradient>
 <linearGradient id="bezel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient>
 <linearGradient id="fadeR"><stop offset="0" stop-color="#020617" stop-opacity=".84"/><stop offset="1" stop-color="#020617" stop-opacity="0"/></linearGradient>
 <radialGradient id="shade"><stop offset="0" stop-color="#020617" stop-opacity=".85"/><stop offset="1" stop-color="#020617" stop-opacity="0"/></radialGradient>
 <linearGradient id="green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#059669"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>${body}</svg>`;

const scene = (w, h) => `<rect width="${w}" height="${h}" fill="url(#sky)"/>
<circle cx="${w * .76}" cy="${h * .3}" r="${h * .11}" fill="#fff7d6"/>
<path d="M0 ${h * .72} L${w * .24} ${h * .36} L${w * .42} ${h * .62} L${w * .6} ${h * .42} L${w} ${h * .8} V${h} H0Z" fill="#5b8a72"/>
<path d="M${w * .24} ${h * .36} L${w * .17} ${h * .465} L${w * .235} ${h * .5} L${w * .305} ${h * .455}Z" fill="#fff"/>
<path d="M0 ${h * .84} Q${w * .3} ${h * .66} ${w * .6} ${h * .82} T${w} ${h * .78} V${h} H0Z" fill="#7fb069"/>`;

let n = 0;
const tv = (x, y, w, h, inner) => {
  const id = `c${n++}`;
  return `<g transform="translate(${x} ${y})"><rect x="-12" y="-12" width="${w + 24}" height="${h + 24}" rx="16" fill="url(#bezel)"/>
<path d="M${w * .28} ${h + 12} l-22 44 h20 l20 -44Z M${w * .72} ${h + 12} l22 44 h-20 l-20 -44Z" fill="#334155"/>
<clipPath id="${id}"><rect width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#${id})">${inner}</g>
<path d="M0 0 H${w * .5} L${w * .28} ${h} H0Z" fill="#fff" opacity=".05"/></g>`;
};

const pill = (cx, cy, s, color, w = 230) =>
  `<rect x="${cx - w / 2}" y="${cy - 28}" width="${w}" height="56" rx="28" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="2"/>${text(cx, cy + 10, s, 27, color)}`;

const speaker = (x, y, c) => `<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"><path d="M0 45 h30 l45 -40 v130 l-45 -40 h-30Z" fill="${c}" stroke="none"/><path d="M100 40 q22 30 0 60 M126 18 q42 52 0 104"/></g>`;
const wifi = (c) => `<g fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"><path d="M-68 -18 q68 -62 136 0 M-42 14 q42 -38 84 0"/></g><circle cy="46" r="13" fill="${c}"/>`;
const gear = (c) => `${Array.from({ length: 8 }, (_, i) => `<rect x="-12" y="-72" width="24" height="34" rx="6" fill="${c}" transform="rotate(${i * 45})"/>`).join("")}<circle r="50" fill="${c}"/><circle r="21" fill="#0f172a"/>`;
const dish = (c) => `<path d="M-58 -46 A74 74 0 0 0 46 58Z" fill="${c}"/><path d="M-6 6 L38 -38 M-14 40 L-30 74 H22" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="42" cy="-42" r="13" fill="${c}"/>`;
const wrench = (c) => `<g transform="rotate(40)"><rect x="-13" y="-30" width="26" height="110" rx="12" fill="${c}"/><path d="M-34 -72 a36 36 0 1 0 68 0 l-18 0 v30 h-32 v-30Z" fill="${c}"/></g>`;

const images = {
  "blue-screen": page(
    `<ellipse cx="310" cy="300" rx="380" ry="300" fill="url(#glow)"/>
${tv(80, 160, 460, 270, scene(460, 270) + `<rect width="460" height="270" fill="#1d3bff" opacity=".52"/><rect width="460" height="270" fill="#4c1dff" opacity=".12"/>`)}
${tv(660, 160, 460, 270, scene(460, 270))}
${pill(310, 560, "ليدات ضعيفة", "#60a5fa", 250)}${pill(890, 560, "ألوان طبيعية", "#34d399", 250)}`, "#2563eb"),

  "tv-layers": (() => {
    const L = [["البانل", "#38bdf8", "panel"], ["توزيع الضوء", "#cbd5e1", "film"], ["الليدات", "#fbbf24", "led"], ["الكروت", "#34d399", "board"]];
    const w = 210, h = 330, sk = 78;
    const face = (k) => {
      if (k === "panel") return scene(w, h);
      if (k === "film") return `<rect width="${w}" height="${h}" fill="#e2e8f0" opacity=".85"/><rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="#fff" opacity=".6"/>`;
      if (k === "led") return `<rect width="${w}" height="${h}" fill="#1e293b"/>` + [0, 1, 2, 3].map((r) => `<rect x="12" y="${38 + r * 74}" width="${w - 24}" height="20" rx="4" fill="#f1f5f9"/>` + [0, 1, 2, 3, 4].map((c) => `<circle cx="${32 + c * 36}" cy="${48 + r * 74}" r="17" fill="#fde68a" opacity=".35"/><circle cx="${32 + c * 36}" cy="${48 + r * 74}" r="7" fill="#fbbf24"/>`).join("")).join("");
      return `<rect width="${w}" height="${h}" fill="#334155"/><rect x="18" y="60" width="80" height="200" rx="4" fill="#047857"/><rect x="112" y="60" width="80" height="120" rx="4" fill="#0f766e"/><rect x="112" y="205" width="80" height="55" rx="4" fill="#166534"/>` +
        [[30, 80, 26, 40], [64, 84, 22, 22], [32, 150, 50, 30], [128, 80, 44, 44], [126, 222, 50, 18]].map(([x, y, a, b]) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="3" fill="#0f172a"/>`).join("") +
        [[42, 212], [70, 212], [42, 238], [70, 238]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#94a3b8"/>`).join("");
    };
    return page(`<ellipse cx="600" cy="320" rx="560" ry="280" fill="url(#glow)"/>` + L.map(([name, color, kind], i) => {
      const x = 925 - i * 275, y = 75;
      return `<g transform="matrix(1 ${(sk / w).toFixed(3)} 0 1 ${x} ${y})"><rect x="-5" y="-5" width="${w + 10}" height="${h + 10}" rx="6" fill="#0f172a" stroke="${color}" stroke-width="3"/>${face(kind)}</g>
<line x1="${x + w / 2}" y1="${y + h + 52}" x2="${x + w / 2}" y2="530" stroke="${color}" stroke-width="2" stroke-dasharray="5 6"/>${pill(x + w / 2, 570, name, color, 220)}`;
    }).join(""));
  })(),

  prices: page(
    `<ellipse cx="600" cy="320" rx="520" ry="300" fill="url(#glow)"/>
${[[90, 190, 118, "32", 90], [350, 270, 162, "43", 150], [690, 390, 232, "55", 220]].map(([x, w, h, s]) => {
      const y = 420 - h;
      return tv(x, y, w, h, `<rect width="${w}" height="${h}" fill="#0b2347"/><rect width="${w}" height="${h}" fill="url(#glow)"/>` + text(w / 2, h / 2 + h * .15, s + "″", h * .45, "#fff"));
    }).join("")}
<g>${[[185, 78], [485, 118], [885, 168]].map(([cx, w]) => `<rect x="${cx - w / 2}" y="540" width="${w}" height="14" rx="7" fill="url(#green)"/>`).join("")}</g>
${text(185, 610, "تكلفة أقل", 27, "#6ee7b7")}${text(485, 610, "تكلفة متوسطة", 27, "#6ee7b7")}${text(885, 610, "تكلفة أعلى", 27, "#6ee7b7")}`),

  calculator: page(
    `<ellipse cx="600" cy="330" rx="520" ry="300" fill="url(#glow)"/>
${tv(80, 170, 520, 300, `<rect width="520" height="300" fill="#0b1730"/>` + [["32″", 60], ["43″", 105], ["55″", 155], ["65″", 205]].map(([s, h], i) => `<rect x="${50 + i * 115}" y="${245 - h}" width="72" height="${h}" rx="8" fill="${i === 1 ? "url(#green)" : "#1e4976"}"/>` + text(86 + i * 115, 280, s, 23, i === 1 ? "#6ee7b7" : "#94a3b8")).join(""))}
<g transform="translate(760 80)"><rect width="330" height="500" rx="34" fill="#e2e8f0"/><rect x="8" y="8" width="314" height="484" rx="28" fill="#1e293b"/>
<rect x="34" y="36" width="262" height="96" rx="14" fill="#052e2b" stroke="#34d399" stroke-width="2"/>${text(165, 98, "؟ جنيه", 42, "#6ee7b7")}
${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${34 + c * 92}" y="${160 + r * 80}" width="78" height="64" rx="14" fill="${c === 2 && r === 3 ? "url(#green)" : c === 2 ? "#0ea5e9" : "#475569"}"/>`).join("")).join("")}
${["7", "8", "4", "5", "1", "2", "0", "."].map((d, i) => text(73 + (i % 2) * 92, 204 + Math.floor(i / 2) * 80, d, 32, "#f8fafc")).join("")}
${["÷", "×", "+", "="].map((d, i) => text(257, 204 + i * 80, d, 34, "#020617")).join("")}</g>`),

  "sound-no-picture": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(270, 110, 660, 380, `<rect width="660" height="380" fill="#05070d"/><g opacity=".1">${scene(660, 380)}</g><clipPath id="spot"><circle cx="430" cy="200" r="120"/></clipPath><g clip-path="url(#spot)" opacity=".5">${scene(660, 380)}</g><circle cx="430" cy="200" r="120" fill="none" stroke="#fde68a" stroke-width="3" opacity=".7"/>`)}
<path d="M985 560 L815 320 L620 370Z" fill="#fde68a" opacity=".16"/><g transform="translate(960 520) rotate(-35)"><rect x="-32" y="0" width="64" height="120" rx="12" fill="#e2e8f0"/><rect x="-24" y="10" width="48" height="98" rx="6" fill="#1e293b"/><circle cx="0" cy="-2" r="13" fill="#fde047"/></g>
${speaker(95, 300, "#34d399")}${pill(180, 560, "الصوت شغال", "#34d399", 230)}`),

  "dim-backlight": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(250, 90, 700, 400, scene(700, 400) + `<rect width="350" height="400" fill="#020617" opacity=".84"/><rect x="350" width="60" height="400" fill="url(#fadeR)"/>`)}
${pill(420, 590, "ليدات واقفة", "#f87171", 250)}${pill(780, 590, "إضاءة سليمة", "#34d399", 250)}`, "#f59e0b"),

  "logo-then-off": page(
    `${[["1", "اللوجو ظهر", "#38bdf8"], ["2", "الشاشة سودا", "#f87171"], ["3", "بتعيد من الأول", "#fbbf24"]].map(([, s, c], i) => {
      const x = 860 - i * 380;
      const inner = i === 1 ? `<rect width="290" height="180" fill="#05070d"/>` : i === 0 ? `<rect width="290" height="180" fill="#0b2347"/><circle cx="145" cy="90" r="40" fill="none" stroke="#38bdf8" stroke-width="10"/><path d="M130 68 L172 90 L130 112Z" fill="#38bdf8"/>`
        : `<rect width="290" height="180" fill="#0f172a"/><path d="M185 90 a40 40 0 1 1 -14 -30" fill="none" stroke="#fbbf24" stroke-width="10" stroke-linecap="round"/><path d="M158 60 h26 v-26Z" fill="#fbbf24"/>`;
      return `<ellipse cx="${x + 145}" cy="300" rx="210" ry="180" fill="url(#glow)"/>` + tv(x, 210, 290, 180, inner) + pill(x + 145, 510, s, c, 260) + (i < 2 ? `<path d="M${x - 26} 300 h-38 m14 -14 l-14 14 l14 14" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : "");
    }).join("")}`),

  "dark-spots": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(250, 90, 700, 400, scene(700, 400) + `<circle cx="170" cy="150" r="110" fill="url(#shade)"/><path d="M470 210 q40 -50 90 -20 q60 10 40 60 q10 50 -50 45 q-60 20 -80 -25 q-30 -30 0 -60Z" fill="#020617"/>${[[330, 90], [390, 300], [90, 330]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="#fff" opacity=".45"/><circle cx="${x}" cy="${y}" r="13" fill="#fff"/>`).join("")}`)}
${pill(420, 590, "ضل ناعم: ليدات", "#fbbf24", 280)}${pill(790, 590, "حبر حاد: بانل", "#f87171", 280)}`),

  "lines-on-screen": page(
    `<ellipse cx="310" cy="300" rx="380" ry="300" fill="url(#glow)"/><ellipse cx="890" cy="300" rx="380" ry="300" fill="url(#glow)"/>
${tv(660, 160, 460, 270, scene(460, 270) + [[90, "#22c55e", 4], [98, "#ec4899", 3], [230, "#fff", 3], [330, "#0ea5e9", 5], [338, "#facc15", 3]].map(([x, c, w]) => `<rect x="${x}" width="${w}" height="270" fill="${c}"/>`).join(""))}
${tv(80, 160, 460, 270, scene(460, 270) + [[60, "#fff", 3], [120, "#ec4899", 4], [128, "#22c55e", 3], [200, "#020617", 6], [212, "#0ea5e9", 4]].map(([y, c, h]) => `<rect y="${y}" width="460" height="${h}" fill="${c}"/>`).join(""))}
${pill(890, 560, "خطوط بالطول", "#38bdf8", 260)}${pill(310, 560, "خطوط بالعرض", "#f472b6", 260)}`),

  "no-power": page(
    `<ellipse cx="500" cy="300" rx="480" ry="300" fill="url(#glow)"/>
${tv(110, 110, 640, 370, `<rect width="640" height="370" fill="#05070d"/>`)}
<circle cx="430" cy="487" r="6" fill="#64748b"/>
<g transform="translate(860 190)"><rect width="220" height="220" rx="30" fill="#e2e8f0"/><rect x="14" y="14" width="192" height="192" rx="24" fill="#cbd5e1"/><circle cx="110" cy="110" r="64" fill="#f1f5f9" stroke="#94a3b8" stroke-width="5"/><circle cx="86" cy="110" r="11" fill="#334155"/><circle cx="134" cy="110" r="11" fill="#334155"/></g>
<path d="M750 420 C800 560 900 560 970 520" fill="none" stroke="#475569" stroke-width="12" stroke-linecap="round"/><g transform="translate(985 505) rotate(-25)"><rect x="-8" y="-34" width="70" height="60" rx="14" fill="#64748b"/><rect x="62" y="-24" width="30" height="9" rx="4" fill="#e2e8f0"/><rect x="62" y="8" width="30" height="9" rx="4" fill="#e2e8f0"/></g>
${pill(430, 600, "مفيش لمبة بيان", "#f87171", 290)}`, "#dc2626"),

  flickering: page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(250, 90, 700, 400, scene(700, 400) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect y="${i * 50}" width="700" height="${14 + (i % 3) * 8}" fill="${i % 2 ? "#fff" : "#020617"}" opacity="${i % 2 ? .28 : .5}"/>`).join("") + `<g transform="translate(26 170)" opacity=".75"><svg width="700" height="70" viewBox="0 170 700 70">${scene(700, 400)}</svg></g>`)}
<path d="M205 200 l-40 50 h34 l-40 56 M995 200 l40 50 h-34 l40 56" fill="none" stroke="#facc15" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
${pill(600, 595, "رعشة في النور ولا الصورة؟", "#facc15", 420)}`),

  "turns-off-by-itself": page(
    `<ellipse cx="420" cy="300" rx="480" ry="300" fill="url(#glow)"/>
${tv(90, 110, 640, 370, `<g opacity=".25">${scene(640, 370)}</g><rect width="640" height="370" fill="#05070d" opacity=".72"/><g transform="translate(320 185)" fill="none" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round"><path d="M-34 -36 a50 50 0 1 0 68 0"/><path d="M0 -66 v56"/></g>`)}
<g transform="translate(960 300)"><circle r="140" fill="#1e293b" stroke="#38bdf8" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<rect x="-4" y="-122" width="8" height="${i % 3 ? 14 : 24}" rx="4" fill="#94a3b8" transform="rotate(${i * 30})"/>`).join("")}<path d="M0 0 V-84" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L58 34" stroke="#fbbf24" stroke-width="10" stroke-linecap="round"/><circle r="12" fill="#fff"/></g>
${pill(960, 540, "احسب الوقت", "#38bdf8", 250)}`),

  "hdmi-no-signal": page(
    `<ellipse cx="600" cy="280" rx="560" ry="300" fill="url(#glow)"/>
${tv(270, 80, 660, 370, `<rect width="660" height="370" fill="#0b2347"/><rect x="150" y="130" width="360" height="110" rx="18" fill="#020617" opacity=".75"/>${text(330, 200, "لا توجد إشارة", 44, "#fff")}`)}
<path d="M120 570 H470" stroke="#475569" stroke-width="16" stroke-linecap="round"/><g transform="translate(470 532)"><rect width="90" height="76" rx="12" fill="#64748b"/><path d="M90 14 h54 v34 l-14 16 h-40Z" fill="#cbd5e1"/></g>
<g transform="translate(700 532)"><rect width="250" height="76" rx="14" fill="#1e293b" stroke="#475569" stroke-width="4"/><path d="M40 20 h74 v22 l-12 14 h-50 l-12 -14Z" fill="#020617" stroke="#38bdf8" stroke-width="3"/>${text(185, 50, "HDMI", 30, "#38bdf8")}</g>`),

  "broken-screen": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(250, 90, 700, 400, scene(700, 400) + `<rect x="452" width="5" height="400" fill="#22c55e"/><rect x="470" width="4" height="400" fill="#ec4899"/><path d="M400 150 q60 -30 90 30 q50 40 0 80 q-40 60 -100 20 q-70 -30 -40 -80Z" fill="#020617" opacity=".9"/>${Array.from({ length: 13 }, (_, i) => { const a = i * 27.7 * Math.PI / 180, r = 190 + (i * 67) % 160, c = Math.cos(a), s = Math.sin(a), k = i % 2 ? 14 : -14; return `<path d="M430 210 L${(430 + c * r * .5 - s * k).toFixed(0)} ${(210 + s * r * .5 + c * k).toFixed(0)} L${(430 + c * r).toFixed(0)} ${(210 + s * r).toFixed(0)}" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>`; }).join("")}<path d="M430 160 L474 184 L482 226 L446 258 L396 250 L380 206Z M430 110 L516 160 L532 236 L456 306 L356 290 L326 196Z" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`)}
${pill(600, 595, "البانل المكسور بيتغير", "#f87171", 380)}`, "#dc2626"),

  "sound-wifi-software": page(
    `<ellipse cx="600" cy="320" rx="560" ry="300" fill="url(#glow)"/>
${[["الصوت", "#34d399", `<g transform="translate(-52 -50) scale(.72)">${speaker(0, 0, "#34d399")}</g>`], ["الواي فاي", "#38bdf8", wifi("#38bdf8")], ["السوفت وير", "#fbbf24", gear("#fbbf24")], ["الرسيفر الداخلي", "#f472b6", dish("#f472b6")]].map(([s, c, icon], i) => {
      const x = 1020 - i * 280;
      return `<rect x="${x - 120}" y="170" width="240" height="240" rx="36" fill="#0f172a" stroke="${c}" stroke-width="4"/><g transform="translate(${x} 290)">${icon}</g>${pill(x, 480, s, c, 250)}`;
    }).join("")}`),

  "backlight-repair": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
<rect x="170" y="90" width="860" height="400" rx="18" fill="#1e293b" stroke="#475569" stroke-width="8"/>
${[0, 1, 2, 3].map((r) => `<rect x="${r === 2 ? 235 : 210}" y="${130 + r * 92}" width="780" height="36" rx="6" fill="#f1f5f9"/>` + Array.from({ length: 8 }, (_, c) => { const x = (r === 2 ? 285 : 260) + c * 97, y = 148 + r * 92, off = r === 2 && c === 3; return (off ? "" : `<circle cx="${x}" cy="${y}" r="38" fill="#fde68a" opacity=".3"/>`) + `<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#94a3b8" stroke-width="2"/><circle cx="${x}" cy="${y}" r="9" fill="${off ? "#ef4444" : "#fbbf24"}"/>`; }).join("")).join("")}
<circle cx="576" cy="332" r="36" fill="none" stroke="#ef4444" stroke-width="6"/>
${pill(600, 575, "ليد تالف في الطقم", "#f87171", 330)}`, "#f59e0b"),

  "backlight-vs-panel": page(
    `<ellipse cx="310" cy="300" rx="380" ry="300" fill="url(#glow)"/><ellipse cx="890" cy="300" rx="380" ry="300" fill="url(#glow)"/>
${tv(660, 160, 460, 270, scene(460, 270) + `<rect width="460" height="270" fill="#020617" opacity=".3"/><circle cx="150" cy="130" r="150" fill="url(#shade)"/>`)}
${tv(80, 160, 460, 270, scene(460, 270) + `<rect x="300" width="5" height="270" fill="#22c55e"/><rect x="316" width="3" height="270" fill="#ec4899"/><path d="M90 70 q50 -30 80 15 q50 30 0 65 q-50 40 -85 0 q-40 -40 5 -80Z" fill="#020617"/>`)}
<circle cx="600" cy="295" r="42" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>${text(600, 306, "VS", 30, "#fff")}
${pill(890, 560, "عطل باك لايت", "#fbbf24", 260)}${pill(310, 560, "عطل بانل", "#f87171", 260)}`),

  "repair-or-replace": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
<path d="M600 120 V520 M480 530 H720" stroke="#94a3b8" stroke-width="16" stroke-linecap="round"/><path d="M260 190 L940 150" stroke="#cbd5e1" stroke-width="14" stroke-linecap="round"/><circle cx="600" cy="170" r="22" fill="#fbbf24"/>
<path d="M270 190 L170 400 M270 190 L370 400 M930 150 L830 350 M930 150 L1030 350" stroke="#64748b" stroke-width="5"/>
<path d="M140 400 H400 q-20 60 -130 60 t-130 -60Z M800 350 H1060 q-20 60 -130 60 t-130 -60Z" fill="#334155"/>
<g transform="translate(270 340)">${wrench("#34d399")}</g>${tv(860, 238, 140, 82, scene(140, 82))}
${pill(270, 570, "تصلّح", "#34d399", 200)}${pill(930, 570, "تشتري جديدة", "#38bdf8", 250)}`),

  "tv-care": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(300, 100, 600, 340, scene(600, 340) + `<path d="M90 300 Q240 130 470 190" fill="none" stroke="#fff" stroke-width="80" opacity=".2" stroke-linecap="round"/><g transform="translate(470 190) rotate(18)"><rect x="-75" y="-55" width="150" height="110" rx="20" fill="#38bdf8"/><path d="M-60 -20 H60 M-60 8 H60 M-60 34 H60" stroke="#7dd3fc" stroke-width="5"/></g>`)}
<g transform="translate(1040 270)"><path d="M0 -95 L80 -62 V10 Q75 75 0 108 Q-75 75 -80 10 V-62Z" fill="#052e2b" stroke="#34d399" stroke-width="8"/><path d="M-34 4 L-8 32 L40 -28" fill="none" stroke="#34d399" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(155 270)"><circle r="80" fill="#1e293b" stroke="#fbbf24" stroke-width="8"/><path d="M12 -52 L-28 12 H0 L-12 52 L30 -12 H2Z" fill="#fbbf24"/></g>
${pill(1040, 560, "حماية", "#34d399", 200)}${pill(600, 560, "تنضيف", "#38bdf8", 200)}${pill(155, 560, "كهربا", "#fbbf24", 200)}`),

  "led-prices": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${[["32″", 4, "#6ee7b7"], ["43″", 6, "#38bdf8"], ["55″", 8, "#fbbf24"], ["65″", 10, "#f472b6"]].map(([s, k, c], i) => { const y = 120 + i * 112, w = k * 78; return `${text(1080, y + 38, s, 46, c)}<rect x="${1000 - w}" y="${y}" width="${w}" height="50" rx="10" fill="#f1f5f9"/>` + Array.from({ length: k }, (_, j) => `<circle cx="${961 - j * 78}" cy="${y + 25}" r="33" fill="#fde68a" opacity=".3"/><circle cx="${961 - j * 78}" cy="${y + 25}" r="13" fill="#fbbf24"/>`).join(""); }).join("")}
${text(600, 620, "كل ما المقاس يكبر الطقم بيكبر", 34, "#e2e8f0")}`, "#f59e0b"),

  "panel-prices": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${tv(110, 150, 500, 290, `<rect width="500" height="290" fill="#1e293b"/>` + [0, 1, 2].map((r) => `<rect x="30" y="${50 + r * 82}" width="440" height="24" rx="5" fill="#f1f5f9"/>` + Array.from({ length: 7 }, (_, c) => `<circle cx="${70 + c * 60}" cy="${62 + r * 82}" r="9" fill="#fbbf24"/>`).join("")).join(""))}
<g transform="matrix(1 -.1 0 1 650 200)"><rect x="-6" y="-6" width="442" height="272" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><svg width="430" height="260">${scene(430, 260)}</svg>${[70, 170, 270, 350].map((x) => `<rect x="${x}" y="266" width="36" height="34" fill="#f59e0b"/>`).join("")}</g>
<path d="M560 520 h110 m-26 -24 l26 24 l-26 24" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
${pill(870, 560, "البانل الجديد", "#38bdf8", 260)}${pill(360, 560, "جسم الشاشة", "#94a3b8", 260)}`),

  "home-repair": page(
    `<ellipse cx="600" cy="320" rx="560" ry="300" fill="url(#glow)"/>
<path d="M600 60 L1010 300 H940 V570 H260 V300 H190Z" fill="#0f172a" stroke="#38bdf8" stroke-width="8" stroke-linejoin="round"/>
${tv(440, 270, 320, 185, scene(320, 185))}<rect x="400" y="512" width="400" height="16" rx="8" fill="#64748b"/>
<g transform="translate(870 420)">${wrench("#34d399")}</g>
<g transform="translate(300 430)"><rect width="110" height="82" rx="12" fill="#dc2626"/><path d="M34 0 v-20 h42 v20" fill="none" stroke="#94a3b8" stroke-width="9"/><rect y="34" width="110" height="9" fill="#7f1d1d"/><rect x="44" y="28" width="22" height="22" rx="4" fill="#fbbf24"/></g>
${pill(600, 625, "الفحص والتصليح قدامك", "#34d399", 400)}`),

  "tv-models": page(
    `<ellipse cx="600" cy="300" rx="560" ry="300" fill="url(#glow)"/>
${["Samsung", "LG", "Toshiba", "Tornado"].map((s, i) => { const x = 90 + i * 265; return tv(x, 170, 225, 135, scene(225, 135)) + pill(x + 112, 420, s, ["#38bdf8", "#f472b6", "#fbbf24", "#34d399"][i], 215); }).join("")}
<rect x="330" y="500" width="540" height="90" rx="16" fill="#f1f5f9"/>${text(600, 560, "MODEL  43 · 55 · 65", 36, "#0f172a")}`),

  ...Object.fromEntries([
    ["samsung", "Samsung", [["U", "LED"], ["A", "المنطقة"], ["43", "المقاس"], ["F6000F", "السلسلة"], ["UXEG", "مصر"]]],
    ["lg", "LG", [["OLED", "النوع"], ["55", "المقاس"], ["B", "السلسلة"], ["6", "الجيل"], ["6LA", "السوق"]]],
    ["toshiba", "Toshiba", [["55", "المقاس"], ["C", "الفئة"], ["350", "السلسلة"], ["RP", "السوق"]]],
    ["tornado", "Tornado", [["55", "المقاس"], ["Q", "QLED 4K"], ["A", "السلسلة"], ["3400", "الموديل"], ["E", "النسخة"]]],
  ].map(([slug, brand, parts]) => {
    const colors = ["#38bdf8", "#f472b6", "#fbbf24", "#34d399", "#a78bfa"];
    const ws = parts.map(([p, m]) => Math.max(p.length * 44 + 40, m.length * 19 + 34));
    let x = 600 - (ws.reduce((a, b) => a + b, 0) + (ws.length - 1) * 16) / 2;
    const cells = parts.map(([p, m], i) => { const cx = x + ws[i] / 2, c = colors[i], out = `<rect x="${x}" y="250" width="${ws[i]}" height="120" rx="18" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="4"/>${text(cx, 334, p, 62, "#fff")}<path d="M${cx} 380 v42" stroke="${c}" stroke-width="5"/>${text(cx, 466, m, 32, c)}`; x += ws[i] + 16; return out; }).join("");
    return [`models-${slug}`, page(`<ellipse cx="600" cy="320" rx="600" ry="300" fill="url(#glow)"/><rect x="60" y="80" width="1080" height="500" rx="30" fill="#0f172a" fill-opacity=".8" stroke="#475569" stroke-width="4"/>${text(600, 175, brand, 60, "#fff")}${cells}${Array.from({ length: 46 }, (_, i) => `<rect x="${430 + i * 7.5}" y="510" width="${1 + (i * 7) % 5}" height="42" fill="#94a3b8"/>`).join("")}`)];
  })),
  // one image per area page in /home-repair/<slug>
  ...Object.fromEntries([
    ["heliopolis", "مصر الجديدة", "#fbbf24", "bolt"], ["new-nozha", "النزهة الجديدة", "#38bdf8", "wifi"],
    ["sheraton", "شيراتون", "#a78bfa", "plane"], ["nasr-city", "مدينة نصر", "#34d399", "tower"],
    ["gardenia", "جاردينيا", "#f472b6", "tools"], ["first-settlement", "التجمع الأول", "#34d399", "house"],
    ["fifth-settlement", "التجمع الخامس", "#38bdf8", "shield"], ["rehab", "الرحاب", "#f87171", "ball"],
    ["obour", "العبور", "#fb923c", "sun"], ["shorouk", "الشروق", "#facc15", "sunrise"],
    ["madinaty", "مدينتي", "#34d399", "box"], ["dokki", "الدقي", "#a78bfa", "clock"],
    ["mohandessin", "المهندسين", "#fb923c", "cup"], ["mokattam", "المقطم", "#38bdf8", "storm"],
  ].map(([slug, name, c, icon], i) => {
    const st = `fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"`;
    const cloud = `<path d="M-60 20 a34 34 0 0 1 8 -66 a46 46 0 0 1 86 -8 a36 36 0 0 1 22 74Z" fill="${c}"/>`;
    const rays = (a, b) => Array.from({ length: b }, (_, k) => `<path d="M0 -58 V-80" ${st} transform="rotate(${a + k * 45})"/>`).join("");
    const icons = {
      bolt: `<path d="M16 -78 L-44 16 H0 L-16 78 L46 -18 H4Z" fill="${c}"/>`, wifi: wifi(c), tools: wrench(c),
      plane: `<path d="M0 -84 q16 14 14 46 l66 42 v20 l-66 -20 l-4 40 l22 18 v14 l-32 -10 l-32 10 v-14 l22 -18 l-4 -40 l-66 20 v-20 l66 -42 q-2 -32 14 -46Z" fill="${c}"/>`,
      tower: [[-70, -20, 42], [-22, -78, 46], [30, -46, 42]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${76 - y}" rx="4" fill="${c}"/>` + [0, 1, 2].map((r) => `<rect x="${x + 9}" y="${y + 14 + r * 24}" width="${w - 18}" height="9" fill="#0f172a"/>`).join("")).join(""),
      house: `<path d="M0 -76 L82 -6 H58 V70 H-58 V-6 H-82Z" fill="${c}"/><rect x="-16" y="20" width="32" height="50" fill="#0f172a"/>`,
      shield: `<path d="M0 -80 L66 -54 V6 Q62 58 0 84 Q-62 58 -66 6 V-54Z" ${st}/><path d="M-28 2 L-6 26 L32 -22" ${st}/>`,
      ball: `<circle r="62" fill="#fff"/><path d="M0 -26 L25 -8 L15 21 H-15 L-25 -8Z M0 -62 V-26 M25 -8 L59 -19 M15 21 L36 50 M-15 21 L-36 50 M-25 -8 L-59 -19" fill="#0f172a" stroke="#0f172a" stroke-width="6"/>`,
      sun: `<circle r="40" fill="${c}"/>${rays(0, 8)}`,
      sunrise: `<path d="M-40 30 a40 40 0 0 1 80 0Z" fill="${c}"/><g transform="translate(0 30)">${rays(-90, 5)}</g><path d="M-84 52 H84" ${st}/>`,
      box: `<path d="M-66 -34 L0 -66 L66 -34 V40 L0 74 L-66 40Z M-66 -34 L0 -2 L66 -34 M0 -2 V74" ${st}/>`,
      clock: `<circle r="66" ${st}/><path d="M0 -36 V0 L26 18" ${st}/>`,
      cup: `<path d="M-56 -26 H36 V30 a34 34 0 0 1 -34 34 H-22 a34 34 0 0 1 -34 -34Z" fill="${c}"/><path d="M38 -10 h14 a20 20 0 0 1 0 42 h-14 M-30 -46 q-12 -16 0 -32 M8 -46 q-12 -16 0 -32" ${st}/>`,
      storm: `${cloud}<path d="M8 26 L-20 60 H4 L-8 88" fill="none" stroke="#facc15" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>`,
    };
    const flip = i % 2, tx = flip ? 560 : 90, ix = flip ? 290 : 910;
    return [`home-${slug}`, page(`<ellipse cx="${tx + 275}" cy="290" rx="430" ry="290" fill="url(#glow)"/>
${tv(tx, 110, 550, 315, scene(550, 315))}
<circle cx="${ix}" cy="235" r="135" fill="#0f172a" stroke="${c}" stroke-width="6"/><g transform="translate(${ix} 235)">${icons[icon]}</g>
<path d="M${ix} 400 a34 34 0 0 1 34 34 q0 24 -34 60 q-34 -36 -34 -60 a34 34 0 0 1 34 -34Z" fill="${c}"/><circle cx="${ix}" cy="434" r="13" fill="#0f172a"/>
${text(ix, 565, name, 56, "#fff")}${pill(tx + 275, 548, "تصليح في البيت", c, 280)}`, c)];
  })),
};

await Promise.all(
  Object.entries(images).map(async ([name, svg]) => {
    const info = await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(`public/guides/${name}.webp`);
    console.log(name, `${Math.round(info.size / 1024)}KB`);
  }),
);
