import { PublicService } from "../services/api";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoryPath(category: string): string {
  return `/services/${slugify(category || "general")}`;
}

export function getServicePath(category: string, name: string): string {
  return `/services/${slugify(category || "general")}/${slugify(name)}`;
}

export function buildServiceSeo(service: PublicService) {
  const path = getServicePath(service.category, service.name);
  const canonical = `https://www.finsocap.com${path}`;
  const title = `${service.name} | ${service.category} | Finsocap`;
  const description = service.description
    ? `${service.description.slice(0, 125).trim()} Apply via Finsocap Partner Network.`
    : `Apply for ${service.name} under ${service.category} with Finsocap. Check required documents, turnaround time (${service.processingTime || "3 - 7 Days"}), and expert filing support.`;

  return {
    path,
    canonical,
    title,
    description,
    h1: service.name,
  };
}

