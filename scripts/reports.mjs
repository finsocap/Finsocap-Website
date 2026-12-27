import { hindiQueries } from "./hindi.mjs";
import { readFile, writeFile, readdir, stat, mkdir } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import {
  origin,
  topics,
  redirects,
  categoriesMoved,
  moved,
  gone,
  review,
  withheldImages,
} from "../build/server/entry-server.js";
import sharp from "sharp";
import assert from "node:assert/strict";
const validation = JSON.parse(await readFile("build/validation.json"));
const { services, reports, partner, tests, urls } = validation;
const browser = JSON.parse(await readFile("build/browser.json"));
const portal = "https://partners.finsocap.com";
const pages = [...reports, ...partner].map((p) => ({
  ...p,
  url: (p.kind === "partner" ? portal : origin) + p.path,
}));
assert.equal(browser.errors.length, 0);
assert.equal(browser.checks, pages.length * 2);
const get = (p) => pages.find((r) => r.path === p);
const categories = reports.filter((r) => r.kind === "categories");
const publicUrls = pages.filter((r) => r.indexable);
const dir = "reports/";
await mkdir(dir, { recursive: true });
function cell(v) {
  const s = String(v ?? "");
  return '"' + (/^[=+\-@\t\r]/.test(s) ? "'" : "") + s.replaceAll('"', '""') + '"';
}
const write = (f, s) => writeFile(dir + f, s + "\n");
const csv = (f, headers, rows) =>
  write(
    f + ".csv",
    [headers, ...rows]
      .map((row) => {
        assert.equal(row.length, headers.length, f);
        return row.map(cell).join(",");
      })
      .join("\r\n"),
  );
const priority = ["78", "112", "141", "161"];
const dataset = process.env.CATALOGUE_FIXTURE
  ? JSON.parse(await readFile(process.env.CATALOGUE_FIXTURE))
  : await (
      await fetch((process.env.VITE_API_BASE_URL || "https://finsocap.cloud/api") + "/public/services")
    ).json();
const raw = Array.isArray(dataset) ? dataset : dataset.data;
const byId = (id) => raw.find((row) => String(row.id) === id);
assert(services.every((s) => byId(s.id)));
const apiFields = Object.keys(raw[0]).map((k) => [
  k,
  raw.filter((s) => s[k] != null && s[k] !== "" && (!Array.isArray(s[k]) || s[k].length)).length,
]);
await csv("API-FIELD-AUDIT", ["Public API field", "Populated rows"], apiFields);
await csv(
  "ALL-PUBLIC-URLS",
  ["URL", "Kind", "Local result", "Indexable", "Sitemap", "Search Console"],
  pages.map((p) => [
    p.url,
    p.kind,
    p.kind === "partner" ? "Prerendered, browser 200 via local interception" : p.status,
    p.indexable ? "Yes" : "No",
    p.indexable
      ? p.kind === "partner"
        ? portal + "/sitemap.xml"
        : origin + "/sitemap-" + p.kind + ".xml"
      : "Excluded",
    "Unverified",
  ]),
);
await csv(
  "PAGE-WISE-SEO-METADATA",
  ["URL", "SEO title", "Description", "H1", "Canonical", "Robots", "Social image", "JSON-LD types"],
  pages.map((p) => [
    p.url,
    p.title,
    p.description,
    p.h1,
    p.url,
    p.indexable ? "index, follow, max-image-preview:large" : "noindex, follow",
    p.preview,
    p.types.join(" | "),
  ]),
);
const fixed = ["/", "/about", "/services", "/contact", "/privacy-policy"];
const old = [...fixed, ...Object.keys(redirects), ...Object.keys(categoriesMoved), ...gone, ...review];
const variants = [];
for (const path of old) {
  const dest = moved(path, services);
  const status = fixed.includes(path)
    ? "KEEP"
    : dest
      ? "301 REDIRECT"
      : gone.includes(path)
        ? "410 GONE"
        : "REVIEW REQUIRED";
  const target = dest ? new URL(dest, origin).href : "";
  const evidence =
    path.startsWith("/tax/") || /^\/(insurance|loans|investments)\//.test(path)
      ? "Previous Next sitemap"
      : path.startsWith("/blog/")
        ? "Historical article slug in source, publication unconfirmed"
        : path === "/terms"
          ? "Current sitemap and alias"
          : "Historical route or prior Vercel config";
  for (const scheme of ["https", "http"])
    for (const host of ["www.finsocap.com", "finsocap.com"])
      for (const suffix of path === "/" ? [""] : ["", "/"]) {
        const url = scheme + "://" + host + path + suffix;
        const keep = status === "KEEP" && url !== origin + path;
        variants.push([
          url,
          path,
          keep ? "301 REDIRECT" : status,
          keep ? origin + path : target,
          keep || dest ? 301 : status === "KEEP" ? 200 : gone.includes(path) ? 410 : 404,
          evidence,
          url === origin + path ? "Base path" : "Generated variant",
          "Platform HTTPS or host normalization may precede app response",
        ]);
      }
}
for (const path of withheldImages)
  variants.push([
    origin + path,
    path,
    "410 GONE",
    "",
    410,
    "Account screenshot or stale pricing",
    "Image",
    "Purge old copies",
  ]);
for (const path of [
  "/",
  "/services",
  "/services/:serviceId/apply",
  "/customers",
  "/customers/:customerId",
  "/drafts",
  "/requests",
  "/requests/:requestId",
  "/payments/:paymentId",
  "/earnings",
  "/payouts",
  "/notifications",
  "/support",
  "/profile",
  "/status",
]) {
  variants.push([
    portal + path,
    path,
    "NOINDEX",
    "",
    "Protected shell",
    "Partner routing",
    "Private",
    "Authentication required",
  ]);
}
await csv(
  "LEGACY-URL-REDIRECT-MAP",
  ["From", "Family", "Decision", "Destination", "Application result", "Evidence", "Variant", "Hosting note"],
  variants,
);
const found = [
  "/insurance/life",
  "/insurance/life/",
  "/emi-calculator",
  "/insurance/business/",
  "/insurance/car/",
  "/insurance/health/",
  "/investments/retirement/",
  "/loans/home",
  "/loans/personal",
  "/loans/business",
];
await csv(
  "GOOGLE-REMOVAL-URLS",
  ["Exact URL", "Reason", "Action after deployment", "Submitted"],
  [...found, ...withheldImages].map((p) => [
    origin + p,
    withheldImages.includes(p) ? "Sensitive or stale screenshot" : "Obsolete search result",
    "Verify 410 and continued exposure. Exact URL only if urgent",
    "No",
  ]),
);
const specific = {
  78: [
    "GST registration for sole proprietorship",
    "proprietor GST number",
    "एकल स्वामित्व के लिए जीएसटी पंजीकरण",
    "proprietorship GST number kaise banwaye",
    "https://www.indiafilings.com/proprietorship/gst-registration-documents-for-sole-proprietorship",
    [
      "GST registration documents for sole proprietorship",
      "GST registration for rented shop proprietorship",
      "GST registration proprietor PAN",
      "GST registration sole proprietor address proof",
      "GST registration online for small shop owners",
      "how to get GSTIN as a sole trader",
      "GST registration Part A and Part B for proprietor",
      "GST registration for proprietor without own office",
      "GST application business address mismatch",
      "GST registration consent letter for shop",
      "GST registration for one person business",
      "GST documents for home based proprietorship",
      "GST registration sole proprietor name mismatch",
      "GST registration for owner operated business",
      "GST portal proprietor application support",
    ],
  ],
  112: [
    "ITR-1 filing for salaried employees",
    "Sahaj return filing",
    "वेतनभोगी के लिए आयकर रिटर्न",
    "salary ki ITR kaise file kare",
    "https://docs.cleartax.in/product-help-and-support/for-individuals/file-itr/file-itr-on-cleartax",
    [
      "ITR-1 filing online",
      "Form 16 for filing salary ITR",
      "salary tax filing with bank interest",
      "ITR-1 AIS mismatch",
      "salary return filing assistance",
      "ITR filing with two employers",
      "ITR-1 house property reporting",
      "Form 16 salary mismatch help",
      "what to check in Form 16 before filing",
      "ITR-1 return filing checklist",
      "ITR-1 Form 26AS review",
      "first time salaried return filing",
      "which assessment year for salary return",
      "how to review prefilled ITR-1",
      "how to verify a salaried return",
    ],
  ],
  141: [
    "private limited company registration",
    "Pvt Ltd incorporation",
    "प्राइवेट लिमिटेड कंपनी का पंजीकरण",
    "private limited company kaise register kare",
    "https://www.indiafilings.com/register-company-india",
    [
      "private limited company registration cost",
      "Pvt Ltd director documents",
      "company registration rented office proof",
      "Pvt Ltd registered office documents",
      "company name approval assistance",
      "SPICe+ company incorporation help",
      "Pvt Ltd registration digital signature cost",
      "private company name rejection next steps",
      "first time founder incorporation help",
      "company incorporation charges breakdown",
      "private company share capital planning",
      "name reservation for private company",
      "company activity description for registration",
      "founder documents for company incorporation",
      "incorporation support for Indian startups",
    ],
  ],
  161: [
    "trademark registration for individuals",
    "individual trademark application",
    "व्यक्ति के नाम पर ट्रेडमार्क पंजीकरण",
    "apne naam se trademark kaise le",
    "https://www.indiafilings.com/trademark-registration/fees",
    [
      "trademark registration fees for individuals",
      "trademark application individual applicant PAN",
      "trademark filing per class fee",
      "individual trademark filing cost breakdown",
      "brand name registration for individual",
      "register logo as an individual",
      "trademark classes for a small brand",
      "individual trademark application documents",
      "TM-A filing help for individuals",
      "personal brand trademark search",
      "prior use evidence individual trademark",
      "trademark filing professional charges",
      "trademark filing in one class",
      "multiple class application cost",
      "trademark representation logo format",
    ],
  ],
};
const research = [],
  opps = [],
  profiles = [],
  serviceRows = [],
  thin = [],
  local = [],
  hindi = [],
  conversion = [],
  commercial = [],
  missing = [];
const serviceHeaders = [
  "Service ID",
  "Service Name",
  "Category",
  "Public URL",
  "Primary Keyword",
  "Secondary Keywords",
  "Hindi Search Queries",
  "Search Intent",
  "SEO Title",
  "Meta Description",
  "H1",
  "Canonical URL",
  "Image SEO Status",
  "Structured Data Status",
  "Internal Linking Status",
  "Content Completeness",
  "Sitemap Status",
  "HTTP Status",
  "Indexability Status",
  "Google Indexing Status",
  "Organic Impressions",
  "Organic Clicks",
  "Customer Enquiries",
  "Improvement Priority",
  "Required Actions",
  "Hinglish",
  "Official references",
  "Public API label",
];
const gaps = (s) =>
  [
    !s.requiredDocuments.length && "Confirm safe checklist",
    !s.reviewed && "Record reviewer and date",
    !s.references.length && s.categoryId !== "20" && "Verify applicable authoritative sources",
    !s.steps.length && "Review service steps",
    !s.faq.length && "Add service-specific FAQs",
    !s.image && "Source an approved illustration if helpful",
    ["126", "127", "143"].includes(s.id) && "Review scope against Udyam warning before promotion",
    ["128", "129", "130", "131", "134", "135", "161"].includes(s.id) &&
      "Reconcile embedded government fee with current official schedule",
  ].filter(Boolean);
for (const s of services) {
  const p = get(s.path),
    url = origin + s.path;
  if (!p) {
    missing.push([s.id, url]);
    continue;
  }
  const rawName = byId(s.id).name;
  const [primary, secondary, hi, hing, source, extras = []] = specific[s.id] || [
    s.name,
    s.name + " assistance",
    hindiQueries[s.id] || s.name + " के लिए क्या चाहिए?",
    s.name + " ka process kya hai",
  ];
  const tier = source
    ? "P1"
    : !s.requiredDocuments.length || s.references.some((r) => r.includes("udyam"))
      ? "Review first"
      : "P2";
  const term = primary,
    visual = s.categoryId === "20";
  const intent = visual ? "Commercial, request a quote" : "Commercial, preparation, enquiry";
  const terms = new Set(
    s.name
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 2),
  );
  const similarity = (t) =>
    t.name
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => terms.has(w)).length;
  const related = services
    .filter((t) => t.categoryId === s.categoryId && t.id !== s.id && similarity(t) >= 2)
    .sort((a, b) => similarity(b) - similarity(a))[0];
  const phrases = {
    primary: term,
    secondary,
    branded: "Finsocap " + term,
    commercial: term + " cost in India",
    transactional: "request " + term + " online",
    informational: "what is included in " + term,
    local: term + " near me",
    question: "how long does " + term + " take",
    Hindi: hi,
    Hinglish: hing,
    documents: visual ? "what to send for " + term : term + " documents required",
    pricing: term + " service charges",
    eligibility: visual ? "who is " + term + " for" : term + " eligibility",
    application: visual ? term + " project brief" : term + " application steps",
    business: /individual|salary|salaried/i.test(term)
      ? term + " with professional help"
      : term + " for my business",
    problem: visual ? term + " revisions and handover" : "missing information for " + term,
    voice: "who can help me with " + term + " in India",
    related: related ? term + " vs " + related.name : term + " consultation and follow up",
    longtail: visual
      ? "what is included in a quote for " + term
      : "what should I prepare before requesting " + term,
  };
  const actions = gaps(s),
    incomplete = actions.join(" | ");
  const queries = new Set();
  for (const [group, q] of [
    ...Object.entries(phrases),
    ...extras.map((q, i) => [i === 0 ? "Observed topic" : "Suggested expansion", q]),
  ]) {
    if (!q || queries.has(q.toLowerCase())) continue;
    queries.add(q.toLowerCase());
    const observed = source && group === "Observed topic";
    opps.push([
      s.id,
      url,
      group,
      q,
      observed ? "Topic seen in public result" : "Suggested, demand unverified",
      observed ? source : "",
    ]);
  }
  if (source) research.push([s.id, extras[0], url, source, "Public topic only, demand unknown"]);
  profiles.push([
    url,
    primary,
    secondary,
    phrases.longtail,
    phrases.branded,
    phrases.informational,
    phrases.commercial,
    phrases.transactional,
    phrases.local,
    hi,
    hing,
    queries.size,
    "Suggested unless separately attributed",
  ]);
  const summary = [
    s.requiredDocuments.length + " checklist items",
    s.faq.length + " specific FAQs",
    s.references.length + " references",
    s.processingTime || "No timing",
    s.reviewed ? "Reviewed" : "Editorial review pending",
  ].join(" | ");
  serviceRows.push([
    s.id,
    s.name,
    s.category,
    url,
    primary,
    secondary,
    hi,
    intent,
    p.title,
    p.description,
    p.h1,
    url,
    s.image ? "Featured + preview" : "1200 × 630 branded preview, no API photo",
    "Service + BreadcrumbList passed local checks",
    "Directory and category checked",
    summary,
    p.indexable ? "Included" : "Excluded",
    p.status,
    p.indexable ? "Indexable" : "Noindex",
    "Unverified",
    "",
    "",
    "",
    tier,
    incomplete,
    hing,
    s.references.join(" | "),
    rawName,
  ]);
  if (actions.length) thin.push([s.id, url, tier, summary, incomplete]);
  local.push([
    s.id,
    url,
    phrases.local,
    "Research only. Confirm customer-facing coverage with Ghaziabad office. No city pages.",
  ]);
  hindi.push([s.id, url, hi, hing, "Draft questions only. Native and subject review required."]);
  conversion.push([
    s.id,
    url,
    "Service preselected, request form and phone link",
    s.requiredDocuments.length
      ? "Measure enquiry starts and successes by service ID"
      : "Supply safe checklist first",
    "Pending consented data",
  ]);
  if (
    /registration|filing|licence|license|formation|certificate|onboarding|renewal|certification|setup|set-up|bookkeeping|accounting|design/i.test(
      primary,
    )
  )
    commercial.push([s.id, url, primary, "Service action in name, no demand inference", tier]);
}
for (const p of pages.filter((p) => p.kind !== "services")) {
  const q = p.path === "/" ? "Finsocap" : p.title.split("|")[0].trim();
  profiles.push([
    p.url,
    q,
    p.h1,
    p.description,
    p.title,
    q + " information",
    p.kind === "categories" ? q + " prices" : "",
    p.kind === "categories" ? "request " + q : p.h1,
    p.path === "/contact" ? "Finsocap Ghaziabad" : "India",
    "",
    "",
    "",
    "Suggested",
  ]);
}
await csv(
  "KEYWORD-MAPPING",
  [
    "URL",
    "Primary",
    "Secondary",
    "Long tail or page brief",
    "Branded",
    "Informational",
    "Commercial",
    "Transactional or navigation",
    "Local research",
    "Hindi",
    "Hinglish",
    "Candidates",
    "Basis",
  ],
  profiles,
);
await csv("KEYWORD-OPPORTUNITIES", ["ID", "URL", "Intent", "Candidate", "Evidence", "Source"], opps);
await csv("RESEARCHED-TOPICS", ["ID", "Topic", "Owner URL", "Source", "Qualification"], research);
await csv("SERVICE-WISE-SEO-REPORT", serviceHeaders, serviceRows);
await csv("HIGH-COMMERCIAL-INTENT", ["ID", "URL", "Query", "Basis", "Priority"], commercial);
await csv("HIGH-DEMAND-OPPORTUNITIES", ["ID", "URL", "Measured demand", "Source"], []);
await csv("MISSING-SERVICE-LANDING-PAGES", ["ID", "Expected URL"], missing);
await csv("THIN-OR-INCOMPLETE-CONTENT", ["ID", "URL", "Priority", "Available", "Gap"], thin);
await csv("LOCAL-SEO-OPPORTUNITIES", ["ID", "URL", "Candidate", "Restriction"], local);
await csv("HINDI-CONTENT-OPPORTUNITIES", ["ID", "URL", "Hindi", "Hinglish", "Status"], hindi);
await csv("CONVERSION-OPPORTUNITIES", ["ID", "URL", "Current path", "Action", "Evidence"], conversion);
const buckets = new Map();
for (const [url, q] of profiles) {
  const key = q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  buckets.set(key, [...(buckets.get(key) || []), url]);
}
await csv(
  "DUPLICATE-KEYWORD-TARGETING",
  ["Primary normalized", "Competing URLs"],
  [...buckets].filter(([, v]) => v.length > 1).map(([q, v]) => [q, v.join(" | ")]),
);
const topicsToWrite = {
  12: [
    "Choosing GST registration by business structure",
    "Organise premises evidence for a rented shop",
    "Monthly, nil and QRMP filing packages compared",
  ],
  13: [
    "Reconciling salary records before ITR-1 filing",
    "Choosing the right return for the assessment year",
    "Correcting a return versus replying to a notice",
  ],
  14: [
    "Signature and combo certificates compared",
    "When an existing token can be reused",
    "Organisation signing and authorisation checklist",
  ],
  15: [
    "Private company quote breakdown for founders",
    "Choosing an FSSAI service by activity",
    "What the free official Udyam portal provides",
  ],
  16: [
    "Monthly versus annual bookkeeping deliverables",
    "Opening balances for a change of bookkeeper",
    "Reconcile invoice and bank records before handover",
  ],
  17: [
    "IEC records for partnerships and companies",
    "Amend an address without duplicating a record",
    "Resolve a bank and entity name mismatch",
  ],
  18: [
    "Define a trademark class before requesting a quote",
    "Prepare evidence for a prior-use claim",
    "Compare a word mark with a logo application",
  ],
  19: [
    "Prepare a quarterly TDS handover",
    "Questions to ask about director KYC changes",
    "Plan the information needed for a company closure",
  ],
  20: [
    "Who owns the domain after a website handover?",
    "Separate campaign spend from setup charges",
    "Audit duplicate local business listings",
  ],
  21: [
    "Prepare a product catalogue for online marketplaces",
    "Restaurant menus and outlet information",
    "Resolve duplicate seller profiles",
  ],
  22: [
    "Define audit scope by site and process",
    "Choose a management system by objective",
    "Separate consulting from independent certification",
  ],
};
const backlog = [];
for (const c of categories) {
  const group = services.filter((s) => s.categoryPath === c.path);
  const id = group[0].categoryId;
  const ideas = topicsToWrite[id] || [c.h1 + " preparation guide"];
  ideas.forEach((q, i) =>
    backlog.push([
      i === 0 && ["12", "13", "15", "18"].includes(id) ? "P1" : i === 0 ? "P2" : "P3",
      c.h1,
      q,
      origin + c.path,
      group.map((s) => s.id).join(" "),
      "Verify scope and primary sources, assign author and reviewer, link relevant services only. No auto-publication.",
    ]),
  );
}
await csv(
  "EDUCATIONAL-ARTICLE-OPPORTUNITIES",
  ["Priority", "Cluster", "Working title", "Hub", "Candidate IDs", "Publication gate"],
  backlog.sort((a, b) => a[0].localeCompare(b[0])),
);
const media = [];
for (const [base, root] of [
  [origin, "public"],
  [portal, "../Finsocap Partner Web/public"],
]) {
  const files = await readdir(root, { recursive: true });
  for (const file of files.filter((f) => /\.(?:png|jpe?g|svg|webp|ico)$/i.test(f)).sort()) {
    const path = "/" + file;
    const dim = await sharp(root + path)
      .metadata()
      .catch(() => ({}));
    const status = withheldImages.includes(path)
      ? "Withheld from build and sitemap"
      : /(white_logo|Finsocap_logo)\.png|screen-\d|phone-frame|mega-menu-promo|partner-app-banner/.test(file)
        ? "Responsive WebP plus intrinsic dimensions"
        : /login\.png|register\.png/.test(file)
          ? "Generated social preview"
          : file.includes(".webp")
            ? "Responsive derivative"
            : file.includes("icon")
              ? "Brand icon"
              : "Preserved original, no current public inline use";
    media.push([
      base + path,
      dim.width,
      dim.height,
      (await stat(root + path)).size,
      status,
      file.includes("phone-frame")
        ? "Decorative"
        : file.includes("logo")
          ? "Finsocap"
          : file.includes("screen")
            ? "App showcase"
            : file.includes("banner") || file.includes("promo")
              ? "App download"
              : "Brand asset",
    ]);
  }
}
for (const p of reports) media.push([p.preview, 1200, 630, "", "Generated and dimensions checked", p.title]);
for (const file of (await readdir("build/client/images/optimized")).sort()) {
  const path = "/images/optimized/" + file;
  const d = await sharp("build/client" + path).metadata();
  media.push([
    origin + path,
    d.width,
    d.height,
    (await stat("build/client" + path)).size,
    "Responsive derivative",
    "See original image",
  ]);
}
await csv(
  "IMAGE-SEO-REPORT",
  ["Image URL", "Width", "Height", "Bytes if static", "Treatment", "Context"],
  media,
);
const bundles = [];
for (const name of (await readdir("build/client/assets")).sort()) {
  const buf = await readFile("build/client/assets/" + name);
  bundles.push([name, buf.length, gzipSync(buf).length]);
}
await csv("BUNDLE-SIZES", ["File", "Bytes", "Local gzip bytes"], bundles);
await csv(
  "PERFORMANCE-LAB",
  ["Viewport", "Path", "TTFB ms", "Last observed LCP ms", "LCP element", "Observed CLS"],
  browser.lab.map((r) => [r.width, r.path, r.ttfb, r.lcp || "", r.element, r.cls]),
);
await csv(
  "ORGANIC-MEASUREMENTS",
  [
    "URL",
    "Window",
    "Google selected canonical",
    "Indexed",
    "Clicks",
    "Impressions",
    "CTR",
    "Average position",
    "Organic sessions",
    "Successful organic enquiries",
    "Organic conversion rate",
    "Partner registrations",
    "Source",
  ],
  pages.map((p) => [p.url, "", "", "", "", "", "", "", "", "", "", "", "Awaiting authorized imports"]),
);
console.log({
  pages: pages.length,
  eligible: publicUrls.length,
  raw: raw.length,
  services: services.length,
  categories: categories.length,
  urls,
  legacy: old.length,
  variants: variants.length,
  gone: gone.length,
  redirects: Object.keys(redirects).length + Object.keys(categoriesMoved).length,
  review: review.length,
  media: media.length,
  originals: media.filter((r) => r[4].startsWith("Responsive WebP")).length,
  keywords: opps.length,
  backlog: backlog.length,
  commercial: commercial.length,
});
