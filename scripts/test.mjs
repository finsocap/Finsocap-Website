import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { load } from "cheerio";
import { XMLValidator } from "fast-xml-parser";
import sharp from "sharp";
import * as app from "../build/server/entry-server.js";
import { catalogueCache, respond, getCatalogue } from "../server/site.mjs";
import nodemailer from "nodemailer";
import contact from "../build/server/contact.js";
const fixture = process.env.CATALOGUE_FIXTURE;
const services = fixture ? app.normalize(JSON.parse(await readFile(fixture))) : await getCatalogue(app);
const template = await readFile("build/server/template.html", "utf8");
const all = app.inventory(services),
  tests = [],
  reports = [],
  media = new Set(),
  links = new Map(),
  external = new Set(),
  anchors = new Map();
const { origin } = app;
async function get(path, load = async () => services, headers = {}) {
  const result = {
    headers: {},
    setHeader(k, v) {
      this.headers[k] = v;
    },
    end(body) {
      this.body = body;
    },
  };
  await respond({ method: "GET", url: path, headers }, result, app, load, template);
  return result;
}
const titles = new Set(),
  descs = new Set();
function check($, url) {
  assert.equal($("title").length, 1, url);
  assert.equal($("h1").length, 1, url);
  assert.equal($("meta[name=description]").length, 1, url);
  assert.equal($("link[rel=canonical]").length, 1, url);
  assert.equal($("link[rel=canonical]").attr("href"), url);
  assert.equal($('meta[property="og:url"]').attr("content"), url);
  assert.equal($('meta[name="twitter:card"]').attr("content"), "summary_large_image");
  assert($('meta[property="og:image:alt"]').attr("content"));
  assert.equal($("meta[name=robots]").length, 1);
  assert($("html").attr("lang"));
  const title = $("title").text(),
    description = $("meta[name=description]").attr("content");
  assert(title && !titles.has(title), title);
  titles.add(title);
  assert(description && !descs.has(description), description);
  descs.add(description);
  const graph = JSON.parse($('script[type="application/ld+json"]').text());
  assert.equal(graph["@context"], "https://schema.org");
  const h1 = $("h1").text().trim();
  assert(h1);
  let level = 0;
  $("h1,h2,h3,h4,h5,h6").each((_, el) => {
    const n = Number(el.name[1]);
    assert(n <= level + 1, url + " heading " + level + " to " + n);
    level = n;
  });
  $("img").each((_, el) => {
    for (const a of ["alt", "width", "height", "src"]) assert($(el).attr(a) != null, url + " " + a);
  });
  return { title, description, h1, graph, preview: $('meta[property="og:image"]').attr("content") };
}
for (const p of all.values()) {
  const res = await get(p.path);
  assert.equal(res.statusCode, 200, p.path);
  const $ = load(res.body);
  const { graph, ...info } = check($, origin + p.path);
  assert.equal($("meta[name=robots]").attr("content").startsWith("index,"), p.indexable);
  assert($("main").text().trim().length > 60, p.path);
  assert(!/partnerProfit|sopsJson|studyMaterialFiles|trainingVideoTutorials/.test(res.body));
  const nodes = graph["@graph"];
  assert(nodes.some((n) => n["@id"] === origin + "/#organization"));
  if (p.service) {
    assert(nodes.some((n) => n["@type"] === "Service" && n.url === origin + p.path));
    assert(nodes.some((n) => n["@type"] === "BreadcrumbList"));
    if (!p.path.startsWith("/hi/")) {
      assert.equal(info.h1, p.service.name);
      assert.equal($("#request form").length, 1);
      assert($('main a[href="https://partners.finsocap.com/register"]').length);
    }
  }
  const refs = [];
  $("a[href]").each((_, a) => {
    const url = new URL($(a).attr("href"), origin + p.path);
    if (url.origin === origin) {
      assert(all.has(url.pathname), p.path + " > " + url.pathname);
      refs.push(url.pathname + url.hash);
    } else if (url.protocol === "https:") external.add(url.href);
  });
  links.set(p.path, refs);
  anchors.set(
    p.path,
    new Set(
      $("[id]")
        .map((_, e) => $(e).attr("id"))
        .get(),
    ),
  );
  $("img,source").each((_, el) => {
    if ($(el).attr("src")) media.add($(el).attr("src"));
    for (const s of ($(el).attr("srcset") || "").split(",")) if (s.trim()) media.add(s.trim().split(" ")[0]);
  });
  const preview = await get(new URL(info.preview).pathname);
  if (info.preview.includes("/share/")) {
    assert.equal(preview.headers["Content-Type"], "image/png");
    const { width, height } = await sharp(preview.body).metadata();
    assert.equal(width, 1200);
    assert.equal(height, 630);
  }
  reports.push({
    ...info,
    path: p.path,
    kind: p.kind,
    indexable: p.indexable,
    status: res.statusCode,
    bytes: Buffer.byteLength(res.body),
    types: nodes.map((n) => n["@type"]),
  });
}
const queue = ["/"],
  seen = new Set();
for (const path of queue) {
  if (seen.has(path)) continue;
  seen.add(path);
  for (const ref of links.get(path)) {
    const [to, hash] = ref.split("#");
    if (hash) assert(anchors.get(to).has(hash), ref);
    if (!seen.has(to)) queue.push(to);
  }
}
assert.equal(seen.size, all.size);
for (const path of app.withheldImages) {
  assert.equal((await get(path)).statusCode, 410);
  await assert.rejects(readFile("build/client" + path));
}
for (const path of media) assert((await readFile("build/client" + path)).length > 0);
tests.push(
  "Initial HTML, headings, metadata, JSON-LD, responsive images, social dimensions, links, fragments and reachability",
);
const maps = app.sitemaps(all);
const canonical = new Set();
for (const [url, body] of maps) {
  const res = await get(url);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body, body);
  assert.match(res.headers["Content-Type"], /xml/);
  assert.equal(XMLValidator.validate(body), true);
  for (const [, loc] of body.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    assert(loc.startsWith(origin + "/"));
    const path = loc.slice(origin.length);
    if (url === "/sitemap.xml") assert(maps.has(path));
    else {
      assert(all.get(path)?.indexable, loc);
      if (url !== "/sitemap-images.xml") {
        assert(!canonical.has(loc));
        canonical.add(loc);
      }
    }
  }
}
assert.equal(canonical.size, [...all.values()].filter((p) => p.indexable).length);
assert((await readFile("build/client/robots.txt", "utf8")).includes(origin + "/sitemap.xml"));
tests.push("Sitemap index, XML syntax, coverage, exclusion, host and robots");
for (const path of [
  ...Object.keys(app.redirects),
  ...Object.keys(app.categoriesMoved),
  "/index.html",
  "/ABOUT/",
  "/services/index.html",
]) {
  const r = await get(path);
  assert.equal(r.statusCode, 301, path);
  const url = new URL(r.headers.Location);
  if (url.origin === origin) {
    assert.equal((await get(url.pathname)).statusCode, 200, url.pathname);
    if (url.hash) assert(anchors.get(url.pathname).has(url.hash.slice(1)));
  }
}
for (const path of app.gone)
  for (const variant of [path, path.toUpperCase() + "/"]) {
    if (!all.has(path)) assert.equal((await get(variant)).statusCode, 410, variant);
  }
for (const path of [
  ...app.review,
  "/no-such-route",
  "/dashboard",
  "/api/unknown",
  "/services/unknown/nope",
  "/hi/services/fake",
]) {
  if (!all.has(path)) {
    const r = await get(path);
    assert.equal(r.statusCode, 404, path);
    assert(r.body.includes("noindex"));
    assert(!r.body.includes('rel="canonical"'));
  }
}
assert.equal(
  (await get("/contact", undefined, { host: "finsocap.com" })).headers.Location,
  origin + "/contact",
);
assert.equal((await get("/contact", undefined, { "x-forwarded-proto": "http" })).statusCode, 301);
assert.equal(
  load((await get("/about?utm_source=test")).body)("link[rel=canonical]").attr("href"),
  origin + "/about",
);
tests.push("Redirect destinations, 404, 410, case, trailing slash, apex, HTTP and campaign variants");
const record = {
  id: 100000,
  name: "Test & Verify",
  category: "Test",
  categoryId: 500,
  active: true,
  startingClientPrice: 500,
  requiredDocuments: ["Form A", "Form B", "Login password"],
  publicUpdatedAt: "2025-10-10",
};
const items = app.normalize([
  record,
  { ...record, id: 100001 },
  { ...record, id: 100002, active: false },
  { ...record, id: 100003, status: "Draft" },
]);
assert.equal(items.length, 2);
assert.notEqual(items[0].path, items[1].path);
assert.equal(items[0].requiredDocuments.length, 2);
const path = items[0].path,
  initial = await get(path, async () => items);
assert.equal(initial.statusCode, 200);
assert((await get("/sitemap-services.xml", async () => items)).body.includes("2025-10-10"));
const revised = app.normalize([{ ...record, name: "New Name", startingClientPrice: 990 }]);
const rename = await get(path, async () => revised);
assert.equal(rename.statusCode, 301);
assert.equal(rename.headers.Location, origin + revised[0].path);
const update = await get(revised[0].path, async () => revised);
assert(update.body.includes("₹990"));
assert.equal((await get(path, async () => app.normalize([{ ...record, active: false }]))).statusCode, 404);
assert.equal(
  (
    await get(path, async () => {
      throw Error();
    })
  ).statusCode,
  503,
);
assert.throws(() => app.normalize({ success: false, data: [record] }));
assert.throws(() => app.normalize({ data: [], total: 4 }));
const draft = app.normalize([{ ...record, seo: { indexing: "noindex" } }]);
assert(!app.sitemaps(app.inventory(draft)).has("/sitemap-services.xml"));
const unsafe = app.normalize([
  {
    ...record,
    name: "Check </script> <img onerror=alert(1)>",
    seo: {
      reviewStatus: "approved",
      lastReviewed: "2025-01-01",
      title: "Unsafe </title><script>bad</script>",
    },
  },
]);
assert(!(await get(unsafe[0].path, async () => unsafe)).body.includes("<script>bad"));
const hindi = {
  ...record,
  seo: {
    reviewStatus: "approved",
    lastReviewed: "2025-02-01",
    title: "Reviewed title",
    slug: "reviewed",
    hi: {
      approved: true,
      title: "शीर्षक",
      description: "विवरण",
      name: "सेवा",
      overview: "परीक्षण ".repeat(20),
      documents: ["दस्तावेज़"],
    },
  },
};
const translated = app.normalize([hindi]);
for (const path of [translated[0].path, "/hi" + translated[0].path]) {
  const $ = load((await get(path, async () => translated)).body);
  assert.equal($("link[hreflang]").length, 3);
  assert.equal($("link[rel=canonical]").attr("href"), origin + path);
}
assert.equal((await get(path, async () => translated)).statusCode, 301);
assert(!app.normalize([{ ...hindi, seo: { ...hindi.seo, reviewStatus: "pending" } }])[0].hi);
let t = 0,
  calls = 0;
const cached = catalogueCache(
  async () => {
    calls++;
    return items;
  },
  () => t,
);
await Promise.all([cached(), cached()]);
assert.equal(calls, 1);
t += 61000;
await cached();
assert.equal(calls, 2);
tests.push(
  "Publication, draft/inactive exclusion, duplicate names, price, lastmod, rename, removal, API failure, escaping, caching and deduplication",
);
const mails = [];
nodemailer.createTransport = () => ({ sendMail: async (m) => mails.push(m) });
process.env.SMTP_USER = "test@example.invalid";
process.env.SMTP_PASS = "mock";
async function post(body) {
  const response = {
    setHeader() {},
    status(n) {
      this.code = n;
      return this;
    },
    json(json) {
      return [this.code, json];
    },
  };
  return (await contact({ method: "POST", body }, response))[0];
}
const lead = {
  source: "WEBSITE_DIRECT_CLIENT",
  name: "<b>Sample</b>",
  phone: "+91 9988776655",
  email: "demo@example.invalid",
  city: "Test",
  consent: true,
  serviceId: "456",
  landing: path,
};
assert.equal(await post({ ...lead, phone: "1234" }), 400);
assert.equal(await post({ ...lead, consent: false }), 400);
assert.equal(await post({ ...lead, website: "spam" }), 400);
assert.equal(await post(lead), 200);
assert.equal(await post(lead), 429);
assert.equal(mails.length, 2);
assert(!mails[0].html.includes("<b>Sample</b>"));
assert.equal(await post({ source: "ACCOUNT_DELETION", identifier: "example@example.invalid" }), 200);
assert.equal(mails.length, 3);
tests.push(
  "Mock SMTP, consent, validation, escaping, honeypot, duplicate submission and account deletion request",
);
const dir = process.env.PARTNER_BUILD || "../Finsocap Partner Web/build/client";
const partner = [];
if (process.env.SKIP_PARTNER !== "1") {
  const base = "https://partners.finsocap.com";
  const xml = await readFile(dir + "/sitemap.xml", "utf8");
  assert.equal(XMLValidator.validate(xml), true);
  assert.equal([...xml.matchAll(/<loc>/g)].length, 2);
  assert((await readFile(dir + "/robots.txt", "utf8")).includes(base + "/sitemap.xml"));
  for (const path of ["/login", "/register"]) {
    const html = await readFile(dir + path + ".html", "utf8");
    const { graph, ...info } = check(load(html), base + path);
    assert(xml.includes("<loc>" + base + path + "</loc>"));
    assert.equal((await sharp(dir + new URL(info.preview).pathname).metadata()).width, 1200);
    partner.push({
      ...info,
      path,
      kind: "partner",
      indexable: true,
      status: "static",
      types: [graph["@type"]],
    });
  }
  const shell = load(await readFile(dir + "/index.html", "utf8"));
  assert.match(shell("meta[name=robots]").attr("content"), /noindex/);
  assert.equal(shell("#root").text(), "");
  tests.push("Partner raw HTML, metadata, public-only XML and private shell");
}
await writeFile(
  "build/validation.json",
  JSON.stringify(
    {
      time: new Date().toISOString(),
      services,
      reports,
      partner,
      tests,
      media: [...media],
      external: [...external],
      urls: canonical.size,
    },
    null,
    2,
  ),
);
console.log(
  reports.length,
  "main routes,",
  partner.length,
  "partner pages,",
  media.size,
  "image paths,",
  tests.length,
  "test groups passed",
);
