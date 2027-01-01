import type { PublicService } from "../services/api";
export const redirects: Record<string, string> = {
  "/terms": "/terms-and-conditions",
  "/terms-conditions": "/terms-and-conditions",
  "/terms-of-use": "/terms-and-conditions",
  "/how-it-works": "/#how-it-works",
  "/faqs": "/#frequently-asked-questions",
  "/partner": "/become-a-partner",
  "/franchise": "/become-a-partner",
  "/franchise-partner": "/become-a-partner",
  "/blog": "/blogs",
  "/login": "https://partners.finsocap.com/login",
};
export const categoriesMoved: Record<string, string> = {
  "/tax/gst": "12",
  "/tax/itr": "13",
  "/tax/accounting": "16",
  "/services/business-registration": "15",
};
export const withheldImages = [6, 7, 8, 9].map((n) => "/images/showcase/screen-" + n + ".jpeg");
export const gone = [
  "/emi-calculator",
  "/sip-calculator",
  "/calculators",
  "/insurance",
  "/term-life-insurance",
  "/loans",
  "/investments",
  "/mutual-funds",
  "/elss",
  "/tax-saving-mutual-funds",
  "/services/loan-services",
  ...["health", "life", "car", "bike", "travel", "business"].map((s) => "/insurance/" + s),
  ...["personal", "home", "business", "property"].map((s) => "/loans/" + s),
  ...["mutual-funds", "sip", "elss", "retirement"].map((s) => "/investments/" + s),
];
export const review = [
  "/disclaimer",
  "/disclaimers",
  "/tax/compliance",
  "/commission-policy",
  "/refund-policy",
  "/service-associate",
  "/services/tax-consultancy",
  "/services/compliance-documentation",
  ...[
    "direct-vs-regular-mutual-funds-compounding",
    "health-insurance-super-top-up-1cr-guide",
    "home-loan-balance-transfer-save-interest",
    "msme-business-loan-government-schemes",
    "tax-planning-old-vs-new-regime-guide",
  ].map((s) => "/blog/" + s),
];
export function moved(path: string, list: PublicService[]) {
  const replacement = categoriesMoved[path];
  if (replacement) return list.find((s) => s.categoryId === replacement)?.categoryPath;
  if (Object.prototype.hasOwnProperty.call(redirects, path)) return redirects[path];
  const id = path.match(/^\/services\/[a-z0-9-]+\/[a-z0-9-]+-s([a-z0-9-]+)$/)?.[1];
  return list.find((s) => s.aliases.includes(path) || s.id.toLowerCase() === id)?.path;
}
