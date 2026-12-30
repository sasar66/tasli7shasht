/**
 * Draws public/local/<service>-<area>.webp (1200x675, also used as OG images).
 * Run: node scripts/local-illustrations.mjs
 */
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const FONT = "font-family='Segoe UI, Tahoma, Arial' font-weight='700'";
const label = (x, y, s, size, fill = "#f8fafc") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${FONT}>${s}</text>`;
const win = (x, y, cols, rows, dx = 38, dy = 46, c = "#fbbf24") =>
  Array.from({ length: cols * rows }, (_, i) => `<rect x="${x + (i % cols) * dx}" y="${y + Math.floor(i / cols) * dy}" width="20" height="26" rx="3" fill="${(i * 7) % 5 < 2 ? c : "#475569"}"/>`).join("");
const block = (x, y, w, h, fill = "#1e293b") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="#334155" stroke-width="3"/>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-70" width="18" height="70" fill="#78553a"/><circle cy="-110" r="52" fill="#15803d"/><circle cx="-34" cy="-80" r="36" fill="#166534"/><circle cx="34" cy="-82" r="38" fill="#22a35a"/></g>`;

/** Street scene per area, standing on y=560 between x=60 and x=600. */
const areas = {
  heliopolis: ["مصر الجديدة", block(120, 250, 420, 310, "#3b3247") + `<path d="M270 250 a60 72 0 0 1 120 0Z" fill="#b08968"/><rect x="325" y="140" width="10" height="42" fill="#b08968"/>` + [150, 250, 350, 450].map((x) => `<path d="M${x} 560 v-90 a32 40 0 0 1 64 0 v90Z" fill="#fbbf24" opacity=".75"/>`).join("") + win(160, 290, 9, 2, 40, 50)],
  "new-nozha": ["النزهة الجديدة", block(100, 260, 200, 300) + block(330, 320, 210, 240, "#24364f") + win(130, 290, 4, 5) + win(360, 350, 4, 4) + tree(565, 560, .7)],
  sheraton: ["شيراتون", block(110, 330, 190, 230) + block(330, 290, 190, 270, "#24364f") + win(140, 355, 4, 4) + win(360, 315, 4, 5) + `<g transform="translate(330 190) rotate(-14)" fill="#e2e8f0"><rect x="-120" y="-15" width="240" height="30" rx="15"/><path d="M-10 0 l-70 78 h34 l78 -78Z M-10 -4 l-46 -60 h26 l54 60Z M-112 -6 l-26 -50 h24 l36 50Z"/></g>`],
  "nasr-city": ["مدينة نصر", block(80, 200, 150, 360) + block(250, 130, 160, 430, "#24364f") + block(430, 240, 140, 320) + win(105, 225, 3, 7) + win(278, 155, 3, 8) + win(455, 265, 3, 6)],
  gardenia: ["جاردينيا سيتي", block(130, 290, 190, 270) + block(345, 290, 190, 270) + win(160, 320, 4, 5) + win(375, 320, 4, 5) + [80, 330, 570].map((x) => `<g transform="translate(${x} 520)"><rect x="-3" width="6" height="40" fill="#22a35a"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-15" rx="10" ry="17" fill="#f9a8d4" transform="rotate(${a})"/>`).join("")}<circle r="9" fill="#fbbf24"/></g>`).join("")],
  "first-settlement": ["التجمع الأول", `<path d="M110 360 L320 230 L530 360Z" fill="#9a5b45"/>` + block(140, 360, 360, 200, "#33415b") + `<rect x="285" y="450" width="70" height="110" fill="#b08968"/>` + win(175, 395, 2, 2, 50, 60) + win(395, 395, 2, 2, 50, 60) + tree(575, 560, .7) + tree(80, 560, .6)],
  "fifth-settlement": ["التجمع الخامس", `<path d="M110 560 V230 L300 170 V560Z" fill="#155e75" stroke="#38bdf8" stroke-width="3"/>` + block(320, 280, 230, 280, "#164e63") + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M110 ${270 + i * 50} L300 ${220 + i * 58}" stroke="#67e8f9" opacity=".5" stroke-width="3"/>`).join("") + win(350, 310, 5, 5, 38, 46, "#67e8f9")],
  rehab: ["الرحاب", block(90, 290, 460, 270) + win(125, 310, 11, 2, 38, 42) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${90 + i * 57.5} 420 h57.5 v38 a28 22 0 0 1 -57.5 0Z" fill="${i % 2 ? "#f8fafc" : "#e11d48"}"/>`).join("") + `<rect x="130" y="490" width="160" height="70" fill="#fde68a" opacity=".8"/><rect x="345" y="490" width="160" height="70" fill="#fde68a" opacity=".8"/>`],
  obour: ["العبور", `<path d="M80 340 L200 280 V340 L320 280 V340 L440 280 V340 L560 280 V560 H80Z" fill="#334155" stroke="#64748b" stroke-width="3"/><rect x="140" y="420" width="170" height="140" fill="#1e293b"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M140 ${436 + i * 22} h170" stroke="#64748b" stroke-width="4"/>`).join("") + `<g fill="#b08968"><rect x="370" y="490" width="70" height="70"/><rect x="446" y="490" width="70" height="70"/><rect x="408" y="416" width="70" height="70"/></g>`],
  shorouk: ["الشروق", `<circle cx="320" cy="350" r="130" fill="#fb923c"/><circle cx="320" cy="350" r="96" fill="#fbbf24"/>` + block(90, 330, 150, 230) + block(400, 300, 160, 260, "#24364f") + block(240, 420, 160, 140, "#33415b") + win(115, 355, 3, 4) + win(428, 325, 3, 5) + win(270, 445, 3, 2)],
  madinaty: ["مدينتي", [90, 260, 430].map((x, i) => block(x, 300, 140, 260, i % 2 ? "#24364f" : "#1e293b") + win(x + 24, 325, 3, 4)).join("") + tree(245, 560, .65) + tree(415, 560, .65) + tree(80, 560, .5) + tree(585, 560, .5)],
  dokki: ["الدقي", block(90, 180, 170, 380, "#33415b") + block(285, 270, 130, 290) + block(440, 210, 130, 350, "#24364f") + win(120, 210, 4, 7, 34) + win(310, 300, 3, 5, 34) + win(465, 240, 3, 6, 34) + `<rect x="60" y="540" width="530" height="20" fill="#0ea5e9" opacity=".6"/>`],
  mohandessin: ["المهندسين", block(90, 220, 200, 340) + win(122, 245, 4, 6) + block(310, 360, 240, 200, "#4a3428") + `<rect x="310" y="350" width="240" height="40" fill="#b45309"/><g transform="translate(430 465)"><path d="M-45 -30 h80 v35 a40 40 0 0 1 -80 0Z" fill="#f8fafc"/><path d="M35 -20 a22 20 0 0 1 0 40" fill="none" stroke="#f8fafc" stroke-width="10"/><path d="M-22 -45 q10 -14 0 -28 M8 -45 q10 -14 0 -28" fill="none" stroke="#e2e8f0" stroke-width="6"/></g>`],
  mokattam: ["المقطم", `<path d="M40 560 L150 380 H470 L620 560Z" fill="#8b6b4a"/><path d="M95 470 L150 380 H470 L540 465Z" fill="#a98459"/>` + block(190, 240, 100, 140) + block(310, 200, 110, 180, "#24364f") + win(212, 260, 2, 2) + win(334, 222, 2, 3) + `<g stroke="#bae6fd" stroke-width="8" stroke-linecap="round" fill="none"><path d="M70 190 h110 a26 26 0 1 0 -26 -26 M60 230 h80"/></g>`],
  maadi: ["المعادي", block(190, 330, 260, 230, "#3b3247") + `<path d="M170 330 L320 250 L470 330Z" fill="#9a5b45"/>` + win(225, 365, 5, 2, 44, 60) + tree(120, 560, 1.35) + tree(530, 560, 1.45)],
};

const tv = (inner) => `<g transform="translate(700 170)"><rect x="-12" y="-12" width="424" height="254" rx="16" fill="#475569"/><rect width="400" height="230" rx="6" fill="#0b2347"/>${inner}<path d="M150 242 h100 l20 40 h-140Z" fill="#475569"/></g>`;
const services = {
  dish: ["فني دش", "#38bdf8", `<g transform="translate(900 300)"><path d="M-20 110 L-60 215 H60 L20 110Z" fill="#64748b"/><g transform="rotate(-38)"><ellipse rx="70" ry="150" fill="#e2e8f0"/><ellipse cx="14" rx="52" ry="130" fill="#94a3b8"/><path d="M20 0 H165" stroke="#cbd5e1" stroke-width="12"/><circle cx="170" r="20" fill="#38bdf8"/></g><g fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"><path d="M172 -190 q42 8 50 50 M182 -232 q76 12 88 88"/></g></g>`],
  cameras: ["كاميرات مراقبة", "#34d399", `<g transform="translate(900 290)"><path d="M-40 -10 L-290 90 V240 Z" fill="#34d399" opacity=".16"/><rect x="150" y="-90" width="26" height="180" rx="8" fill="#64748b"/><path d="M150 0 H90 V-20" stroke="#64748b" stroke-width="22" fill="none"/><g transform="rotate(-16)"><rect x="-100" y="-85" width="240" height="105" rx="26" fill="#e2e8f0"/><rect x="-116" y="-98" width="270" height="30" rx="14" fill="#94a3b8"/><circle cx="-84" cy="-28" r="42" fill="#0f172a"/><circle cx="-84" cy="-28" r="23" fill="#0ea5e9"/><circle cx="-92" cy="-36" r="7" fill="#fff"/><circle cx="110" cy="-5" r="7" fill="#ef4444"/></g></g>`],
  iptv: ["&#x202B;اشتراكات IPTV&#x202C;", "#a78bfa", tv([0, 1, 2, 3, 4, 5].map((i) => `<rect x="${24 + (i % 3) * 122}" y="${24 + Math.floor(i / 3) * 96}" width="108" height="82" rx="10" fill="${["#7c3aed", "#0ea5e9", "#059669", "#f59e0b", "#e11d48", "#2563eb"][i]}"/><path d="M${68 + (i % 3) * 122} ${48 + Math.floor(i / 3) * 96} l28 17 l-28 17Z" fill="#fff"/>`).join("")) + `<g transform="translate(900 120)" fill="none" stroke="#a78bfa" stroke-width="12" stroke-linecap="round"><path d="M-62 -26 q62 -52 124 0 M-34 4 q34 -28 68 0"/></g>`],
  faults: ["أعطال الشاشات", "#fbbf24", tv(`<rect width="400" height="230" rx="6" fill="#020617"/>${[["#38bdf8", 90], ["#f472b6", 104], ["#4ade80", 270]].map(([c, x]) => `<rect x="${x}" width="6" height="230" fill="${c}"/>`).join("")}<path d="M200 50 l78 130 h-156Z" fill="#fbbf24"/><rect x="194" y="92" width="12" height="48" rx="5" fill="#020617"/><circle cx="200" cy="158" r="8" fill="#020617"/>`)],
};

const only = {
  iptv: ["heliopolis", "nasr-city", "fifth-settlement", "madinaty", "maadi"],
  faults: ["heliopolis", "nasr-city", "fifth-settlement", "mohandessin", "maadi"],
};

mkdirSync("public/local", { recursive: true });
for (const [key, [title, color, art]] of Object.entries(services)) {
  for (const slug of only[key] ?? Object.keys(areas)) {
    const [name, street] = areas[slug];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675"><defs>
<radialGradient id="bg" cx="60%" cy="35%" r="80%"><stop offset="0" stop-color="#15305a"/><stop offset="1" stop-color="#020617"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="${color}" stop-opacity=".4"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="675" fill="url(#bg)"/><ellipse cx="900" cy="290" rx="340" ry="280" fill="url(#glow)"/>
${street}<rect y="560" width="1200" height="115" fill="#0b1220"/><rect y="560" width="1200" height="4" fill="${color}" opacity=".7"/>${art}
${label(900, 634, title, 46, color)}${label(325, 634, name, 46)}</svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(`public/local/${key}-${slug}.webp`);
  }
}
