import type { PublicService } from "../services/api";
import { articles, type Article } from "../content/articles";
export const origin = "https://www.finsocap.com";
export const pages: Record<string, [string, string, string]> = {
  "/": [
    "HomePage",
    "Finsocap | Financial, Tax & Legal Services in India",
    "Access 100+ financial, tax and legal services across India. Get help with GST, ITR, business registration and compliance, or become a Finsocap Partner.",
  ],
  "/services": [
    "ServicesPage",
    "Financial, Tax & Legal Services Online | Finsocap",
    "Explore 100+ financial, taxation, legal and business compliance services. Find reliable solutions for individuals, entrepreneurs and businesses.",
  ],
  "/become-a-partner": [
    "BecomePartnerPage",
    "Become a Finsocap Partner | Grow Your Business",
    "Grow your business with Finsocap. Offer financial, tax and legal services to your customers and earn upfront commissions as a service partner.",
  ],
  "/partner-login": [
    "PartnerLoginPage",
    "Partner Login | Finsocap Partner Dashboard",
    "Access your Finsocap Partner Dashboard, manage customers, submit service requests, track applications and monitor your business performance.",
  ],
  "/about": [
    "AboutPage",
    "About Finsocap | Financial & Business Service Platform",
    "Discover how Finsocap makes financial, tax and legal services accessible to individuals, businesses and local service partners across India.",
  ],
  "/blogs": [
    "BlogsPage",
    "Finance, Tax & Business Blogs | Finsocap",
    "Stay informed with expert insights, practical guides and updates on taxation, finance, business registration and regulatory compliance in India.",
  ],
  "/contact": [
    "ContactPage",
    "Contact Finsocap | Customer & Partner Support",
    "Connect with Finsocap for financial service assistance, business enquiries, partnership opportunities and dedicated customer support across India.",
  ],
  "/delete-account": [
    "DeleteAccountPage",
    "Delete Your Finsocap Account | Account Deletion",
    "Learn how to request deletion of your Finsocap account, how to contact support and which records may be retained.",
  ],
  "/privacy-policy": [
    "PrivacyPolicyPage",
    "Privacy Policy | Finsocap",
    "Learn how Finsocap collects, uses, stores and protects personal information across its website and services.",
  ],
  "/terms-and-conditions": [
    "TermsConditionsPage",
    "Terms and Conditions | Finsocap",
    "Read the terms and conditions governing the use of Finsocap's website, services and partner platform.",
  ],
};
export const topics: Record<string, [string, string]> = {
  12: [
    "GST Registration & Return Filing",
    "Compare GST registration by business type, return filing by invoice volume, reconciliation and notice support.",
  ],
  13: [
    "Income Tax Return Filing",
    "Browse ITR filing options for salaried individuals, proprietors and other taxpayers, plus return corrections and notice responses.",
  ],
  14: [
    "Digital Signature Certificates",
    "Compare Class 3 signature and combo certificates by validity, applicant type and token requirements.",
  ],
  15: [
    "Business Registration & Licences",
    "Explore company formation, partnership and employer registrations, food business licences and related updates.",
  ],
  16: [
    "Accounting & Bookkeeping",
    "Compare monthly and yearly bookkeeping packages by turnover, or request balance sheet and profit and loss account preparation.",
  ],
  17: [
    "Import Export Code Services",
    "Choose an IEC application for a company, partnership or proprietorship, or request an amendment to an existing code.",
  ],
  18: [
    "Intellectual Property Services",
    "Explore trademark filing for individuals. Prepare brand details and check the scope of the filing before requesting a quote.",
  ],
  19: [
    "TDS, Tax Payments & Company Compliance",
    "Find quarterly TDS returns, advance tax assistance, director KYC, DIN surrender and company closure services.",
  ],
  20: [
    "Web Design & Local Marketing",
    "Compare website packages, print design, local business listings and advertising account setup.",
  ],
  21: [
    "Marketplace Seller Onboarding",
    "Choose a marketplace for your shop or food outlet and review what to prepare for seller onboarding.",
  ],
  22: [
    "ISO Certification Support",
    "Compare support for quality, workplace safety, business continuity and food safety management systems.",
  ],
};
export interface Page {
  path: string;
  component: string;
  title: string;
  description: string;
  indexable: boolean;
  kind: "pages" | "services" | "categories" | "blogs" | "error";
  service?: PublicService;
  category?: string;
  article?: Article;
  modified?: string;
  items?: PublicService[];
}
export function inventory(list: PublicService[]) {
  const all = new Map<string, Page>();
  const add = (p: Page) => {
    if (all.has(p.path)) throw Error("Page collision");
    all.set(p.path, p);
  };
  for (const [path, [component, title, description]] of Object.entries(pages))
    add({ path, component, title, description, indexable: true, kind: "pages" });
  for (const s of list) {
    if (!all.has(s.categoryPath)) {
      const [label, intro] = topics[s.categoryId] ?? [
        s.category,
        "Explore " +
          s.category +
          " with Finsocap. Compare service scope, documents and pricing before sending an enquiry.",
      ];
      const items = list.filter((i) => i.categoryPath === s.categoryPath);
      add({
        path: s.categoryPath,
        component: "ServicesPage",
        title: label + " in India | Finsocap",
        description: intro,
        category: s.category,
        indexable: items.some((i) => i.indexable),
        kind: "categories",
        items,
      });
    }
    const fee = s.startingClientPrice ? " from ₹" + s.startingClientPrice.toLocaleString("en-IN") : "";
    const description =
      s.name +
      (s.references.some((link) => link.includes("udyamregistration.gov.in"))
        ? " — see the free official Udyam portal"
        : fee) +
      ". " +
      (s.requiredDocuments.length ? "Check what to prepare and " : "Ask about the requirements and ") +
      "request assistance from Finsocap.";
    add({
      path: s.path,
      component: "ServiceDetailPage",
      title: s.seoTitle || s.name + (s.name.length < 42 ? " in India" : "") + " | Finsocap",
      description: s.seoDescription || description,
      service: s,
      indexable: s.indexable,
      kind: "services",
      modified: s.modified,
    });
    if (s.hi)
      add({
        path: "/hi" + s.path,
        component: "HindiPage",
        title: s.hi.title,
        description: s.hi.description,
        service: s,
        indexable: s.indexable,
        kind: "services",
        modified: s.modified,
      });
  }
  if (articles.length)
    add({
      path: "/resources",
      component: "ResourcePage",
      title: "Service Guides | Finsocap",
      description: "Read reviewed Finsocap guides, explore related services and find official resources.",
      indexable: true,
      kind: "blogs",
    });
  for (const a of articles)
    add({
      path: "/resources/" + a.slug,
      component: "ResourcePage",
      title: a.title + " | Finsocap",
      description: a.summary,
      article: a,
      modified: a.modified,
      indexable: true,
      kind: "blogs",
    });
  // Distinct service IDs may share a display name or an editor override.
  const titles = new Set(),
    descriptions = new Set();
  for (const page of all.values()) {
    if (titles.has(page.title)) page.title += " · " + (page.service?.id || page.path);
    if (descriptions.has(page.description))
      page.description +=
        " " + (page.service?.category || "Finsocap") + " reference " + (page.service?.id || page.path) + ".";
    titles.add(page.title);
    descriptions.add(page.description);
  }
  return all;
}
export function missing(path: string): Page {
  return {
    path,
    component: "NotFoundPage",
    title: "Page Not Found | Finsocap",
    description: "Find a Finsocap service or contact our support team.",
    indexable: false,
    kind: "error",
  };
}
export const socialPath = (p: Page) =>
  p.service?.social || "/share" + (p.path === "/" ? "/home" : p.path) + ".png";
export const json = (obj: unknown) => JSON.stringify(obj).replace(/</g, "\\u003c");
export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function graph(p: Page, list: PublicService[]) {
  const canonical = origin + p.path,
    s = p.service,
    a = p.article;
  const org = { "@id": origin + "/#organization" },
    site = { "@id": origin + "/#website" };
  const lang = p.path.startsWith("/hi/") ? "hi-IN" : "en-IN";
  const crumbs = [
    ["Home", "/"],
    ["Services", "/services"],
  ];
  if (s) crumbs.push([s.category, s.categoryPath], [lang === "hi-IN" ? s.hi!.name : s.name, p.path]);
  else if (p.category) crumbs.push([p.category, p.path]);
  const type =
    p.path === "/about"
      ? "AboutPage"
      : p.path === "/contact"
        ? "ContactPage"
        : p.items || p.path === "/services" || p.path === "/resources" || p.path === "/blogs"
          ? "CollectionPage"
          : "WebPage";
  const items = p.items || (p.path === "/services" ? list : undefined);
  const graph: object[] = [
    {
      ...org,
      "@type": ["Organization", "ProfessionalService"],
      name: "Finsocap",
      url: origin + "/",
      description:
        "Financial, tax and business compliance services for individuals, businesses and partners in India.",
      logo: { "@type": "ImageObject", url: origin + "/images/Finsocap_logo.png", width: 2160, height: 546 },
      areaServed: "India",
      email: "info@finsocap.com",
      telephone: "+919873207632",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+919873207632",
        email: "info@finsocap.com",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "717/F-2, Anmol Apartments, Radha Krishna Marg",
        addressLocality: "Ghaziabad",
        addressRegion: "UP",
        postalCode: "201005",
        addressCountry: "IN",
      },
    },
    { ...site, "@type": "WebSite", name: "Finsocap", url: origin + "/", publisher: org },
    {
      "@type": type,
      "@id": canonical + "#page",
      url: canonical,
      name: p.title,
      description: p.description,
      inLanguage: lang,
      isPartOf: site,
      primaryImageOfPage: { "@type": "ImageObject", url: origin + socialPath(p) },
      dateModified: p.modified,
      mainEntity: s || a || items ? { "@id": canonical + "#main" } : undefined,
      breadcrumb: s || p.category ? { "@id": canonical + "#breadcrumb" } : undefined,
    },
  ];
  if (s || p.category)
    graph.push({
      "@type": "BreadcrumbList",
      "@id": canonical + "#breadcrumb",
      itemListElement: crumbs.map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: origin + path,
      })),
    });
  if (s)
    graph.push({
      "@type": "Service",
      "@id": canonical + "#main",
      name: lang === "hi-IN" ? s.hi!.name : s.name,
      serviceType: s.category,
      provider: org,
      areaServed: "India",
      url: canonical,
      description: lang === "hi-IN" ? s.hi!.overview : s.description,
      image: origin + (s.image || socialPath(p)),
      ...(s.startingClientPrice
        ? {
            offers: {
              "@type": "Offer",
              price: s.startingClientPrice,
              priceCurrency: "INR",
              url: canonical,
            },
          }
        : {}),
    });
  if (items)
    graph.push({
      "@type": "ItemList",
      "@id": canonical + "#main",
      itemListElement: items.map((i, j) => ({
        "@type": "ListItem",
        position: j + 1,
        name: i.name,
        url: origin + i.path,
      })),
    });
  if (a)
    graph.push({
      "@type": "Article",
      "@id": canonical + "#main",
      headline: a.title,
      author: { "@type": "Person", name: a.author },
      publisher: org,
      datePublished: a.published,
      dateModified: a.modified,
      image: origin + a.image,
      url: canonical,
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
export function head(p: Page, list: PublicService[]) {
  const canonical = origin + p.path,
    img = origin + socialPath(p),
    alt = p.title.replace(" | Finsocap", "") + " — Finsocap";
  let html = "<title data-seo>" + escapeHtml(p.title) + "</title>";
  const meta = (name: string, val: string) =>
    "<meta data-seo " +
    (name.startsWith("og:") ? "property" : "name") +
    '="' +
    name +
    '" content="' +
    escapeHtml(val) +
    '">';
  html +=
    meta("description", p.description) +
    meta("robots", p.indexable ? "index, follow, max-image-preview:large" : "noindex, follow");
  if (p.kind === "error") return html;
  html += '<link data-seo rel="canonical" href="' + escapeHtml(canonical) + '">';
  if (p.service?.hi)
    for (const [lang, path] of [
      ["en-IN", p.service.path],
      ["hi-IN", "/hi" + p.service.path],
      ["x-default", p.service.path],
    ])
      html += '<link data-seo rel="alternate" hreflang="' + lang + '" href="' + origin + path + '">';
  for (const [name, val] of Object.entries({
    "og:type": p.article ? "article" : "website",
    "og:site_name": "Finsocap",
    "og:title": p.title,
    "og:description": p.description,
    "og:url": canonical,
    "og:image": img,
    "og:image:alt": alt,
    "og:locale": p.path.startsWith("/hi/") ? "hi_IN" : "en_IN",
    "twitter:card": "summary_large_image",
    "twitter:title": p.title,
    "twitter:description": p.description,
    "twitter:image": img,
    "twitter:image:alt": alt,
  }))
    html += meta(name, val);
  if (!p.service?.social)
    html +=
      meta("og:image:width", "1200") + meta("og:image:height", "630") + meta("og:image:type", "image/png");
  return html + '<script data-seo type="application/ld+json">' + json(graph(p, list)) + "</script>";
}
