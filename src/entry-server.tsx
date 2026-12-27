import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App, { preload } from "./App";
import { head, json, inventory, missing, origin, socialPath, escapeHtml, type Page } from "./seo/pages";
import { gone, moved } from "./seo/migration";
import type { PublicService } from "./services/api";
export { normalize } from "./seo/catalogue";
export { inventory, head, origin, socialPath, escapeHtml, gone, moved };
export { redirects, categoriesMoved, review, withheldImages } from "./seo/migration";
export { topics } from "./seo/pages";
const base = "/images/";
export function images(p: Page) {
  const urls = [base + "Finsocap_logo.png", base + "white_logo.png", socialPath(p)];
  if (["/", "/contact", "/about", "/services"].includes(p.path) || p.category)
    urls.push(base + "partner-app-banner.jpg");
  if (p.path === "/") for (const n of [1, 3, 4, 5]) urls.push(base + "showcase/screen-" + n + ".jpeg");
  if (p.service?.image) urls.push(p.service.image);
  if (p.article) urls.push(p.article.image);
  return urls;
}
export function sitemaps(all: Map<string, Page>) {
  const pages = [...all.values()].filter((p) => p.indexable);
  const ns = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  const decl = '<?xml version="1.0" encoding="UTF-8"?>\n';
  const maps = new Map<string, string>();
  for (const type of ["pages", "categories", "services", "blogs", "images"]) {
    const selected = pages.filter((p) => p.kind === type || type === "images");
    if (!selected.length) continue;
    const urls = selected.map(
      (p) =>
        "<url><loc>" +
        escapeHtml(origin + p.path) +
        "</loc>" +
        (p.modified ? "<lastmod>" + p.modified + "</lastmod>" : "") +
        (type === "images"
          ? images(p)
              .map(
                (url) => "<image:image><image:loc>" + escapeHtml(origin + url) + "</image:loc></image:image>",
              )
              .join("")
          : "") +
        "</url>",
    );
    maps.set(
      "/sitemap-" + type + ".xml",
      decl +
        "<urlset " +
        ns +
        ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
        urls.join("\n") +
        "\n</urlset>",
    );
  }
  maps.set(
    "/sitemap.xml",
    decl +
      "<sitemapindex " +
      ns +
      ">" +
      [...maps.keys()].map((url) => "<sitemap><loc>" + origin + url + "</loc></sitemap>").join("") +
      "</sitemapindex>",
  );
  return maps;
}
export async function render(p: Page, list: PublicService[], template: string) {
  await preload(p.path, list);
  const html = renderToString(
    <StaticRouter location={p.path}>
      <App services={list} />
    </StaticRouter>,
  );
  const slots: Record<string, string> = { metadata: head(p, list), app: html, data: json(list) };
  return template
    .replace('lang="en-IN"', p.path.startsWith("/hi/") ? 'lang="hi-IN"' : 'lang="en-IN"')
    .replace(/<!--(metadata|app|data)-->/g, (_, key) => slots[key]);
}
export { missing };
