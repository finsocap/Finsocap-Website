// Centralized GA4 Analytics Utility (G-N7LEYNS5P4)
// Never sends PII (names, phones, emails, PAN, Aadhaar, tokens).

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA4_MEASUREMENT_ID = "G-N7LEYNS5P4";

function isProductionHost(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host !== "localhost" && host !== "127.0.0.1";
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (!isProductionHost() || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: `https://www.finsocap.com${pagePath}`,
  });
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (!isProductionHost() || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

