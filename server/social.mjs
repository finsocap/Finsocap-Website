import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
let logo, font;
export function preview(title, escape) {
  logo ??= readFileSync("build/server/logo.png").toString("base64");
  font ??= readFileSync("build/server/inter.ttf");
  const lines = [""];
  for (const word of title.replace(/\s*\| Finsocap$/, "").match(/\S{1,29}/g) || []) {
    if ((lines.at(-1) + " " + word).length > 30 && lines.at(-1)) lines.push("");
    lines[lines.length - 1] = (lines.at(-1) + " " + word).trim();
  }
  const size = lines.length <= 3 ? 58 : 46;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
 <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#070b1a"/><stop offset="1" stop-color="#193983"/></linearGradient></defs>
 <rect width="1200" height="630" fill="url(#bg)"/>
 <g stroke="#14b8a6" fill="none" opacity=".3" stroke-width="3"><circle cx="1200" cy="30" r="320"/><circle cx="1200" cy="30" r="270"/><circle cx="1200" cy="30" r="220"/></g>
 <image x="72" y="58" width="290" height="72" xlink:href="data:image/png;base64,${logo}"/>
 <g font-family="Inter" fill="white" font-weight="700" font-size="${size}">${lines
   .slice(0, 5)
   .map((l, i) => `<text x="72" y="${226 + i * (size + 11)}">${escape(l)}</text>`)
   .join("")}
 <rect x="72" y="511" width="72" height="6" fill="#14b8a6"/><text x="72" y="573" font-size="28" fill="#bcf8ef">www.finsocap.com</text></g></svg>`;
  return new Resvg(svg, { font: { loadSystemFonts: false, fontBuffers: [font] } }).render().asPng();
}
