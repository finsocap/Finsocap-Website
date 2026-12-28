import { useEffect, useMemo, Suspense, lazy, type ComponentType } from "react";
import { useLocation } from "react-router-dom";
import { AppModalProvider } from "./context/AppModalContext";
import { Catalogue, type PublicService } from "./services/api";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomAppDock from "./components/BottomAppDock";
import DownloadAppModal from "./components/DownloadAppModal";
import { inventory, missing, head, type Page } from "./seo/pages";
import { trackPageView, trackEvent, listenForConversions } from "./utils/analytics";

type View = ComponentType<{ page: Page }>;
const modules = import.meta.glob<{ default: View }>("./pages/*.tsx");
const views = new Map<string, View>();
export async function preload(path: string, services: PublicService[]) {
  const component = inventory(services).get(path)?.component || "NotFoundPage";
  const loaded = await modules["./pages/" + component + ".tsx"]();
  views.set(component, loaded.default);
}

export default function App({ services }: { services: PublicService[] }) {
  const { pathname, hash } = useLocation();
  const pages = useMemo(() => inventory(services), [services]);
  const matched = pages.get(pathname);
  const page =
    matched ||
    (pathname === "/blogs" || pathname.startsWith("/blogs/")
      ? {
          ...missing(pathname),
          kind: "page" as const,
          status: 200,
          title: "Financial, Tax & Compliance Blogs | Finsocap",
          description: "Practical guides on GST, ITR, business registrations, and partner growth across India.",
          robots: "index,follow",
          component: "BlogsPage",
        }
      : { ...missing(pathname), component: "CmsPage" });
  if (!views.has(page.component))
    views.set(page.component, lazy(modules["./pages/" + page.component + ".tsx"]));
  const View = views.get(page.component)!;
  useEffect(() => {
    // On a long-lived tab, resolve the next page against a fresh server snapshot.
    const opened = Date.now();
    const refresh = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      const link = (event.target as Element).closest("a");
      if (!link || link.target || link.origin !== location.origin || link.pathname === location.pathname)
        return;
      if (services.length && Date.now() - opened < 120000 && pages.has(link.pathname)) return;
      event.preventDefault();
      location.assign(link.href);
    };
    document.addEventListener("click", refresh, true);
    return () => document.removeEventListener("click", refresh, true);
  }, [services, pages]);
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.documentElement.lang = pathname.startsWith("/hi/") ? "hi-IN" : "en-IN";
    const template = document.createElement("template");
    template.innerHTML = head(page, services);
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    document.head.append(template.content);
    if (page.kind === "error") return;
    trackPageView(pathname, page.title);
    if (page.service)
      trackEvent("service_page_view", {
        service_id: page.service.id,
        service_category: page.service.category,
      });
    if (page.category) trackEvent("service_category_view", { service_category: page.category });
    return listenForConversions();
  }, [pathname, services]);
  return (
    <Catalogue.Provider value={services}>
      <AppModalProvider>
        <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
          <a className="sr-only focus:not-sr-only" href="#main">
            Skip to content
          </a>
          <Navbar />
          <main className="flex-1" id="main">
            <Suspense fallback={<p role="status">Loading…</p>}>
              <View key={pathname} page={page} />
            </Suspense>
          </main>
          <Footer />
          <DownloadAppModal />
          <BottomAppDock />
        </div>
      </AppModalProvider>
    </Catalogue.Provider>
  );
}
