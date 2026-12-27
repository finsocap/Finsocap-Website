declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    finsocapAnalyticsConsent?: boolean;
  }
}
const ID = "G-N7LEYNS5P4";
export function setAnalyticsConsent(value: boolean) {
  try {
    localStorage.setItem("finsocap-analytics", value ? "yes" : "no");
  } catch {}
  window.finsocapAnalyticsConsent = value;
  Object.assign(window, { ["ga-disable-" + ID]: !value });
  window.dispatchEvent(new Event("finsocap:consent"));
}
if (typeof window !== "undefined" && window.finsocapAnalyticsConsent === undefined) {
  try {
    window.finsocapAnalyticsConsent = localStorage.getItem("finsocap-analytics") === "yes";
  } catch {}
}
const allowed = () => location.hostname === "www.finsocap.com" && window.finsocapAnalyticsConsent === true;
let page_path = "",
  page_title = "";
export function trackPageView(path: string, title: string) {
  page_path = path;
  page_title = title;
  if (!allowed()) return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", ID, {
      send_page_view: false,
      page_location: location.origin + path,
      page_referrer: "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const tag = document.createElement("script");
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    tag.async = true;
    document.head.append(tag);
  }
  trackEvent("page_view");
}
if (typeof window !== "undefined")
  window.addEventListener("finsocap:consent", () => {
    if (page_path && allowed()) trackPageView(page_path, page_title);
  });
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (!allowed() || !page_path) return;
  const safe = Object.fromEntries(
    Object.entries(params).filter(([k]) =>
      ["service_id", "service_category", "form_name", "platform", "placement", "source"].includes(k),
    ),
  );
  window.gtag?.("event", name, {
    ...safe,
    page_path,
    page_title,
    page_location: location.origin + page_path,
    page_referrer: "",
  });
}
export function attribution() {
  if (!allowed()) return {};
  let ref = "";
  try {
    ref = new URL(document.referrer).hostname;
  } catch {}
  const channel = /^(www\.)?(google\.(com|co\.in)|bing\.com|duckduckgo\.com)$/.test(ref)
    ? "search"
    : ref === location.hostname
      ? "internal"
      : ref
        ? "referral"
        : "direct";
  const params = new URLSearchParams(location.search);
  const campaign = ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => params.get(k))
    .filter((v) => v && /^[a-z][a-z_-]{0,40}$/i.test(v))
    .join("/");
  return { channel, campaign };
}
export function listenForConversions() {
  const handler = (e: MouseEvent) => {
    const link = (e.target as Element).closest("a");
    if (!link) return;
    const event =
      link.href === "https://partners.finsocap.com/register"
        ? "partner_registration_click"
        : link.protocol === "tel:"
          ? "phone_click"
          : link.hostname === "wa.me"
            ? "whatsapp_click"
            : link.pathname === "/contact" || link.protocol === "mailto:"
              ? "contact_click"
              : "";
    if (event) trackEvent(event);
  };
  document.addEventListener("click", handler);
  return () => document.removeEventListener("click", handler);
}
