import type { PublicService } from "../services/api";

const SITE_URL = "https://www.finsocap.com";
const SITE_NAME = "Finsocap";

export type SeoService = PublicService & {
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
};

export function slugify(text: string): string {
  return (text || "general")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoryPath(category: string): string {
  return `/services/${slugify(category)}`;
}

export function getServicePath(category: string, name: string): string {
  return `${getCategoryPath(category)}/${slugify(name)}`;
}

export function getCanonicalUrl(path: string): string {
  return `${SITE_URL}/${path.replace(/^\/+/, "")}`;
}

function cleanText(value?: string): string {
  return (value || "").replace(/\s+/g, " ").trim();
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const shortened = text.slice(0, maxLength - 3);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength - 3).trim()}...`;
}

export function buildServiceSeo(service: SeoService) {
  const path = getServicePath(service.category || "General", service.name);
  const canonical = getCanonicalUrl(path);
  const title =
    cleanText(service.seoTitle) || `${service.name} | ${service.category} | ${SITE_NAME}`;

  const rawDescription =
    cleanText(service.seoDescription) ||
    (cleanText(service.description)
      ? `${cleanText(service.description)} Apply online with Finsocap.`
      : `Apply for ${service.name} under ${service.category} with Finsocap. Get document guidance and expert filing support.`);

  const description = truncateText(rawDescription, 160);

  return {
    path,
    canonical,
    title,
    description,
    h1: service.name,
  };
}

export function buildServiceSchema(service: SeoService) {
  const seo = buildServiceSeo(service);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.category,
    description: seo.description,
    url: seo.canonical,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function buildBreadcrumbSchema(service: SeoService) {
  const categoryPath = getCategoryPath(service.category || "General");
  const servicePath = getServicePath(service.category || "General", service.name);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: getCanonicalUrl("/services"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.category,
        item: getCanonicalUrl(categoryPath),
      },
      {
        "@type": "ListItem",
        position: 4,
        name: service.name,
        item: getCanonicalUrl(servicePath),
      },
    ],
  };
}
