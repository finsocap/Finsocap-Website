import { preview } from "./social.mjs";

export function catalogueCache(fetcher, clock = Date.now) {
  let snapshot,
    pending,
    until = 0;
  return async function load() {
    if (snapshot && clock() < until) return snapshot;
    pending ??= fetcher()
      .then((next) => {
        snapshot = next;
        until = clock() + 60000;
        return next;
      })
      .finally(() => {
        pending = null;
      });
    return pending;
  };
}
export async function getCatalogue(app) {
  const base = (process.env.VITE_API_BASE_URL || "https://finsocap.cloud/api").replace(/\/+$/, "");
  const res = await fetch(base + "/public/services", {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(9000),
  });
  if (!res.ok) throw Error("Public catalogue unavailable");
  return app.normalize(await res.json());
}
export async function respond(req, res, app, load, template, route) {
  const end = (status, type, body, cache = false) => {
    res.statusCode = status;
    res.setHeader("Content-Type", type);
    res.setHeader("Cache-Control", cache ? "public, max-age=0, must-revalidate" : "no-store");
    if (cache) res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=60");
    if (status >= 400 && status !== 503) res.setHeader("X-Robots-Tag", "noindex");
    res.end(req.method === "HEAD" ? undefined : body);
  };
  const text = "text/plain; charset=utf-8",
    html = "text/html; charset=utf-8";
  if (!["GET", "HEAD"].includes(req.method)) return end(405, text, "Method not allowed");
  const url = new URL(req.url, "http://localhost");
  let path;
  try {
    path = decodeURIComponent(route ?? url.pathname);
  } catch {
    return end(400, text, "Invalid URL");
  }
  const key =
    path
      .toLowerCase()
      .replace(/\/{2,}/g, "/")
      .replace(/\/+$/, "")
      .replace(/\/index\.html$/, "") || "/";
  const redirect = (target) => {
    res.setHeader("Location", target.startsWith("https://") ? target : app.origin + target);
    return end(301, text, "Moved permanently");
  };
  if (app.withheldImages.includes(key)) return end(410, text, "Gone");
  if (app.gone.includes(key) && !key.startsWith("/services/"))
    return end(410, html, await app.render(app.missing(path), [], template));
  const staticPage = app.inventory([]).get(key);
  let list;
  try {
    list = await load();
  } catch {
    if (!staticPage || key === "/services") {
      res.setHeader("Retry-After", "60");
      return end(503, text, "Service information is temporarily unavailable. Please retry shortly.");
    }
    list = [];
  }
  const all = app.inventory(list);
  const p = all.get(key);
  const share =
    key.startsWith("/share/") && key.endsWith(".png")
      ? all.get(key === "/share/home.png" ? "/" : key.slice(6, -4))
      : null;
  const xml = key.startsWith("/sitemap") ? app.sitemaps(all).get(key) : undefined;
  if (!p && !xml && !share) {
    const replacement = app.moved(key, list);
    if (replacement) return redirect(replacement);
    try {
      const cmsBase = (process.env.VITE_CMS_BASE_URL || "https://crm.finsocap.com/cms/v1/public").replace(/\/+$/, "");
      let cmsRes = await fetch(`${cmsBase}/page?path=${encodeURIComponent(key)}`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(4000),
      });
      if (!cmsRes.ok && key.startsWith("/blogs/")) {
        cmsRes = await fetch(`${cmsBase}/page?path=${encodeURIComponent(key.slice(6))}`, {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(4000),
        });
      }
      if (cmsRes.ok) {
        const cms = await cmsRes.json();
        if (cms?.redirect?.destination) {
          res.setHeader("Location", cms.redirect.destination);
          return end(cms.redirect.status || 301, text, "Moved permanently");
        }
        if (cms?.document) {
          const h = cms.head || {};
          const docData = cms.document.data || {};
          const rawTitle = h.title || cms.document.title || "Finsocap";
          const rawDesc = h.description || docData.summary || "";
          const rawCanonical = h.canonical || app.origin + key;
          const rawImg =
            docData.featuredImage ||
            (cms.document.sections || []).find((s) => s.component === "image")?.props?.url ||
            `${app.origin}/images/Finsocap_logo.png`;
          const title = app.escapeHtml(rawTitle);
          const desc = app.escapeHtml(rawDesc);
          const canonical = app.escapeHtml(rawCanonical);
          const img = app.escapeHtml(rawImg);
          const imgAlt = app.escapeHtml(docData.featuredAlt || rawTitle);
          const robots = app.escapeHtml(h.robots || "index,follow");
          const cmsPage = {
            ...app.missing(path),
            kind: "blogs",
            title: rawTitle,
            description: rawDesc,
            canonical: rawCanonical,
            indexable: !robots.includes("noindex"),
          };
          let rendered = await app.render(cmsPage, list, template);
          rendered = rendered.replace(/<meta[^>]+property="og:[^"]+"[^>]*>/gi, "");
          rendered = rendered.replace(/<meta[^>]+name="twitter:[^"]+"[^>]*>/gi, "");
          const ogTags = [
            `<meta name="robots" content="${robots}" data-seo="cms" />`,
            `<link rel="canonical" href="${canonical}" data-seo="cms" />`,
            desc ? `<meta name="description" content="${desc}" data-seo="cms" />` : "",
            `<meta property="og:type" content="${cms.route?.kind === "post" ? "article" : "website"}" data-seo="cms" />`,
            `<meta property="og:site_name" content="Finsocap" data-seo="cms" />`,
            `<meta property="og:title" content="${title}" data-seo="cms" />`,
            desc ? `<meta property="og:description" content="${desc}" data-seo="cms" />` : "",
            `<meta property="og:url" content="${canonical}" data-seo="cms" />`,
            `<meta property="og:image" content="${img}" data-seo="cms" />`,
            `<meta property="og:image:alt" content="${imgAlt}" data-seo="cms" />`,
            `<meta name="twitter:card" content="summary_large_image" data-seo="cms" />`,
            `<meta name="twitter:title" content="${title}" data-seo="cms" />`,
            desc ? `<meta name="twitter:description" content="${desc}" data-seo="cms" />` : "",
            `<meta name="twitter:image" content="${img}" data-seo="cms" />`,
            cms.document.seo?.graph_patch?.["@type"]
              ? `<script type="application/ld+json" data-seo="cms">${JSON.stringify(cms.document.seo.graph_patch).replace(/</g, "\\u003c")}</script>`
              : "",
            `<title>${title}</title>`,
          ].filter(Boolean).join("\n");
          rendered = rendered.replace("</head>", `${ogTags}\n</head>`);
          return end(200, html, rendered, true);
        }
      }
    } catch {
      // CMS unavailable or no live release yet; fall through to 404/410
    }
    return end(app.gone.includes(key) ? 410 : 404, html, await app.render(app.missing(path), [], template));
  }
  if (path !== key || req.headers.host === "finsocap.com" || req.headers["x-forwarded-proto"] === "http")
    return redirect(key);
  if (xml) return end(200, "application/xml; charset=utf-8", xml, true);
  if (share) return end(200, "image/png", preview(share.title, app.escapeHtml), true);
  if (!p.indexable) res.setHeader("X-Robots-Tag", "noindex, follow");
  return end(200, html, await app.render(p, list, template), list.length > 0);
}
