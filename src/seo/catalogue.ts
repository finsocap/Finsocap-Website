import type { PublicService } from "../services/api";
import paths from "../content/original-paths.json";
import { guidance, references, sourceKey } from "../content/guidance";

const original: Record<string, string> = Object.assign(Object.create(null), paths.services),
  categories: Record<string, string> = Object.assign(Object.create(null), paths.categories);
export const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const plain = (v: unknown) =>
  typeof v === "string"
    ? v
        .replace(/<[^>]*>/g, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&nbsp;/gi, " ")
        .replace(/\s+/g, " ")
        .trim()
    : "";
const texts = (v: unknown): string[] => (Array.isArray(v) ? v.map(plain).filter(Boolean) : []);
const documents = (v: unknown) =>
  texts(v)
    .filter((d) => !/(?:password|otp|log[ -]?in|credential|user\s*id|passcode|private key)/i.test(d))
    .map((d) => d.replace(/^[. •-]+/, ""));
const date = (v: unknown) =>
  typeof v === "string" && /^\d{4}-\d\d-\d\d/.test(v) && Date.parse(v) <= Date.now()
    ? v.slice(0, 10)
    : undefined;
const image = (v: unknown) =>
  typeof v === "string" && /^\/images\/[\w/-]+\.(?:png|jpe?g|webp|avif)$/i.test(v) ? v : undefined;
const cleanName = (s: string) =>
  s
    .replace(/\s*\+ Govt Fee.*|\s*\(Gov\. Fee.*|\s*\(Excluding Govt.*| Including Govt Fees\./gi, "")
    .replace(/Centeral/g, "Central")
    .replace("Reneual", "Renewal")
    .replace(/Upto/g, "Up to")
    .replace(/Gstr/g, "GSTR")
    .replace("Qrmp", "QRMP")
    .replace("1 Years", "1 Year")
    .replace("Restro", "Restaurant")
    .replace("Ssl ", "SSL ")
    .replace("Seo ", "SEO ")
    .replace("Gem ", "GeM ")
    .replace("Opc ", "OPC ")
    .replace("Dir-3", "DIR-3")
    .replace("Cmp-", "CMP-");
const priorityNames: Record<string, string> = {
  82: "Annual GST Return Filing (GSTR-9/9A)",
  83: "GST Composition to Regular Scheme Change",
  84: "E-Commerce GST Return Filing (GSTR-8)",
  85: "Final GST Return Filing (GSTR-10)",
  86: "GST Registration for Partnership Firms",
  87: "GST Registration for Companies",
  92: "Nil GST Return under QRMP",
  93: "QRMP GST Filing for 25 Invoices",
  94: "QRMP GST Filing for 50 Invoices",
  95: "QRMP GST Filing for 75 Invoices",
  96: "QRMP GST Filing up to 100 Invoices",
  107: "GST Notice Response",
  109: "GST Composition Statement Filing (CMP-08)",
  110: "GST Registration Surrender",
  111: "Revocation of GST Registration Cancellation",
  117: "Income Tax Notice Response",
  118: "Income Tax Return Correction",
  128: "Central FSSAI Licence for Traders and Restaurants",
  129: "Central FSSAI Licence for Manufacturers",
  130: "State FSSAI Licence for Manufacturers",
  131: "State FSSAI Licence for Traders and Restaurants",
  132: "Basic FSSAI Registration for Manufacturers",
  133: "Basic FSSAI Registration for Traders",
  134: "Central FSSAI Licence Renewal",
  135: "State FSSAI Licence Renewal",
  136: "Basic FSSAI Registration Renewal",
  139: "LLP Formation",
  147: "One Person Company Registration",
  162: "Quarterly TDS Return for Individuals",
  163: "Quarterly TDS Return for Organisations",
  165: "Letter of Undertaking (LUT) Filing",
  168: "Company Closure",
  171: "SSL Certificate for Websites",
  173: "Visiting Card Design",
  174: "One-Page Brochure Design",
  175: "Pamphlet Design",
  80: "Monthly Nil GST Return for Regular Taxpayers",
  81: "Nil GST Return for the Composition Scheme",
  88: "Monthly GST Filing up to 25 Invoices",
  89: "Monthly GST Filing up to 50 Invoices",
  90: "Monthly GST Filing up to 75 Invoices",
  91: "Monthly GST Filing up to 100 Invoices in Excel",
  113: "ITR-2 Filing for Capital Gains and Property Income",
  114: "ITR-3 Filing for Proprietors",
  115: "ITR-4 Return Filing",
  116: "ITR-5 Return Filing",
  122: "Individual Class 3 DSC with Token (2 Years)",
  123: "Organisation Class 3 DSC with Token (2 Years)",
  150: "Balance Sheet and P&L without CA Signature",
  151: "Monthly GST Bookkeeping up to ₹50 Lakh Turnover",
  152: "Monthly GST Bookkeeping up to ₹20 Lakh Turnover",
  153: "Monthly GST Bookkeeping up to ₹1 Crore Turnover",
  154: "Annual GST Accounting up to ₹1 Crore Turnover",
  155: "Annual GST Accounting up to ₹50 Lakh Turnover",
  156: "Annual GST Accounting up to ₹20 Lakh Turnover",
  169: "One-Page Business Website with Domain and Hosting",
  170: "20-Page E-Commerce Website with Domain and Hosting",
  187: "ISO 9001 Quality Management Certification",
  188: "ISO 45001 Workplace Health and Safety Certification",
  189: "ISO 22301 Business Continuity Certification",
  190: "ISO 22000 Food Safety Management Certification",
  78: "GST Registration for Sole Proprietors",
  112: "ITR-1 Filing for Salaried Individuals",
  141: "Private Limited Company Registration",
  161: "Trademark Registration for Individuals",
};
export function normalize(payload: any): PublicService[] {
  const rows = Array.isArray(payload) ? payload : payload?.data;
  if (
    payload?.success === false ||
    !Array.isArray(rows) ||
    !rows.length ||
    payload?.hasNext ||
    payload?.total > rows.length ||
    payload?.totalElements > rows.length
  )
    throw Error("Incomplete public catalogue");
  const ids = new Set(),
    slugs = new Set(),
    cats = new Map();
  const services: PublicService[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") throw Error("Invalid service record");
    if (
      (row.active !== undefined && row.active !== true) ||
      row.published === false ||
      row.deletedAt ||
      (row.status && !/^(active|published)$/i.test(row.status))
    )
      continue;
    const id = String(row.id ?? ""),
      rawName = plain(row.name || row.serviceName),
      category = plain(row.category || row.categoryName);
    if (!/^[a-z0-9-]+$/i.test(id) || !category || !rawName || ids.has(id))
      throw Error("Incomplete or duplicate public record");
    ids.add(id);
    const catId = String(row.categoryId ?? slugify(category));
    if (!/^[a-z0-9-]+$/i.test(catId)) throw Error("Invalid category ID");
    const cat = categories[catId] || slugify(category) || "category-" + slugify(catId);
    if (cats.has(cat) && cats.get(cat) !== category) throw Error("Ambiguous category");
    cats.set(cat, category);
    const categoryPath = "/services/" + cat;
    const seo = row.seo || {},
      approved = seo.reviewStatus === "approved" && date(seo.lastReviewed);
    const custom = approved ? seo : {};
    const pinned = original[id];
    const baseline = pinned
      ? "/services/" + pinned
      : categoryPath + "/" + (slugify(rawName) || "service") + "-s" + id.toLowerCase();
    const customPath =
      typeof custom.slug === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(custom.slug)
        ? categoryPath + "/" + custom.slug
        : undefined;
    const path = customPath || baseline;
    if (slugs.has(path)) throw Error("Duplicate public path");
    slugs.add(path);
    const matches = pinned?.split("/")[1] === slugify(rawName);
    const name = plain(custom.displayName) || (matches && priorityNames[id]) || cleanName(rawName);
    const requiredDocuments = documents(row.requiredDocuments);
    const startingClientPrice =
      Number(row.startingClientPrice ?? row.price) > 0
        ? Number(row.startingClientPrice ?? row.price)
        : undefined;
    const processingTime = plain(row.processingTime || row.time);
    // Do not republish unreviewed regulatory prose, portal instructions or government fees.
    const overview =
      plain(custom.overview) ||
      (approved && plain(row.overviewHtml || row.description || row.subtitle)) ||
      (matches && guidance(id, name));
    const description =
      overview ||
      [
        "Ask about " + name + " in " + category + ".",
        requiredDocuments.length
          ? "Discuss the checklist, including " + requiredDocuments.slice(0, 2).join(" and ") + "."
          : "",
        "Confirm the scope and price with Finsocap before you proceed.",
      ]
        .filter(Boolean)
        .join(" ");
    const refs = approved
      ? texts(row.officialGovernmentPortalLinks).filter((url) =>
          /^https:\/\/[\w.-]+\.(gov|nic)\.in\//i.test(url),
        )
      : [];
    if (matches && sourceKey[id]) refs.push(references[sourceKey[id]]);
    const hi = custom.hi;
    const faq =
      approved && Array.isArray(row.faqs)
        ? row.faqs
            .map((q: any) => ({ question: plain(q?.question), answer: plain(q?.answer) }))
            .filter((q: any) => q.question && q.answer)
        : [];
    if (matches && ["78", "86", "87"].includes(id))
      faq.push({
        question: "What happens after I start a GST registration?",
        answer:
          "The GST portal separates registration into two parts. Start with the PAN and contact details in Part A. After verification, complete the business and premises details in Part B. Enter any one-time codes yourself on the official portal.",
      });
    if (matches && id === "112")
      faq.push({
        question: "What should I check against Form 16?",
        answer:
          "Compare the salary and tax figures with the records in your income tax account, including the Annual Information Statement (AIS). Flag differences before filing and confirm that ITR-1 applies to the assessment year.",
      });
    if (matches && id === "141")
      faq.push({
        question: "What should a company formation quote cover?",
        answer:
          "Ask for separate amounts for preparation, digital signatures and official charges. Confirm which tasks after incorporation are included and who will handle a proposed name change.",
      });
    if (matches && id === "161")
      faq.push({
        question: "Does one quote cover every trademark class?",
        answer:
          "Ask which goods and services the filing will cover. Check the mark, class count and filing method against the official IP India schedule before accepting a quote.",
      });
    services.push({
      id,
      categoryId: catId,
      category,
      categoryPath,
      name,
      path,
      description,
      startingClientPrice,
      processingTime,
      requiredDocuments,
      indexable:
        seo.indexing !== "noindex" &&
        Boolean((overview || "").length >= 70 || (requiredDocuments.length >= 2 && startingClientPrice)),
      seoTitle: plain(custom.title) || undefined,
      seoDescription: plain(custom.description) || undefined,
      steps: approved ? texts(row.workflowSteps) : [],
      benefits: approved ? texts(row.keyFeatures) : [],
      eligibility: approved ? plain(row.eligibilityCriteria) : undefined,
      references: [...new Set(refs)],
      faq,
      modified: date(row.publicUpdatedAt),
      reviewed: date(custom.lastReviewed),
      related: texts(custom.relatedIds?.map?.(String)),
      image: plain(custom.imageAlt) ? image(custom.image) : undefined,
      alt: plain(custom.imageAlt),
      social: image(custom.socialImage),
      aliases: [
        ...texts(seo.previousPaths).filter((p) => /^\/services\/[a-z0-9-]+\/[a-z0-9-]+$/.test(p)),
        ...(customPath && customPath !== baseline ? [baseline] : []),
      ],
      hi:
        hi?.approved &&
        plain(hi.name) &&
        plain(hi.overview).length >= 100 &&
        plain(hi.title) &&
        plain(hi.description) &&
        documents(hi.documents).length
          ? {
              name: plain(hi.name),
              overview: plain(hi.overview),
              documents: documents(hi.documents),
              title: plain(hi.title),
              description: plain(hi.description),
            }
          : undefined,
    });
  }
  return services;
}
