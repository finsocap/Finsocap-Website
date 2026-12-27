import { unlink, readFile, writeFile, mkdir, rename, copyFile } from "node:fs/promises";
import sharp from "sharp";
import woff from "wawoff2";
// Never ship original dashboard captures in the public directory.
for (const n of [6, 7, 8, 9])
  await unlink("build/client/images/showcase/screen-" + n + ".jpeg").catch((e) => {
    if (e.code !== "ENOENT") throw e;
  });
const out = "build/client/images/optimized";
await mkdir(out, { recursive: true });
await mkdir("build/server", { recursive: true });
await rename("build/client/index.html", "build/server/template.html");
await copyFile("public/images/white_logo.png", "build/server/logo.png");
const font = await readFile("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
await writeFile("build/server/inter.ttf", await woff.decompress(font));
const choices = [
  ["Finsocap_logo.png", "finsocap", [180, 360, 540]],
  ["white_logo.png", "finsocap-white", [180, 360, 540]],
  ["showcase/phone-frame.png", "phone-frame", [244, 487]],
  ["partner-app-banner.jpg", "partner-app", [480, 840, 1300]],
  ["mega-menu-promo.jpg", "partner-network", [240, 480, 916]],
  ...[1, 3, 4, 5].map((n) => ["showcase/screen-" + n + ".jpeg", "partner-screen-" + n, [240, 473]]),
];
for (const [src, name, widths] of choices) {
  for (const width of widths) {
    const photo = sharp("public/images/" + src).resize({ width });
    const file = out + "/" + name + "-" + width;
    await photo.webp({ quality: 87, lossless: name.startsWith("finsocap") }).toFile(file + ".webp");
    if (src.endsWith(".jpg")) await photo.avif({ quality: 62 }).toFile(file + ".avif");
  }
}

import { transformWithEsbuild } from "vite";
const { code } = await transformWithEsbuild(await readFile("api/contact.ts", "utf8"), "contact.ts", {
  loader: "ts",
  format: "esm",
});
await writeFile("build/server/contact.js", code);
