import type { Page } from "../seo/pages";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  LayoutGrid,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useServices } from "../services/api";
import { useAppModal } from "../context/AppModalContext";

export default function ServicesPage({ page }: { page: Page }) {
  const navigate = useNavigate();
  const { openDownloadModal } = useAppModal();
  const services = useServices();

  const [search, setSearch] = useState("");
  const activeCategory = page.category || "All";
  const categoryUrl = (name: string) =>
    services.find((s) => s.category === name)?.categoryPath || "/services";
  const pillsRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollPills = (dir: "left" | "right") => {
    pillsRef.current?.scrollBy({ left: dir === "left" ? -240 : 240, behavior: "smooth" });
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ["All", ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCat = activeCategory === "All" || s.category === activeCategory;
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.description || "").toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [services, activeCategory, search]);

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider uppercase text-blue-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <Link to="/">Home</Link> / <Link to="/services">Services</Link>{" "}
            {page.category && " / " + page.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {page.category ? page.title.split(" in India |")[0] : "Financial, Tax & Business Services"}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            {page.description} Choose a service to send a direct enquiry.
          </p>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-5">
        <div className="flex flex-col gap-3.5">
          {/* Top Row: Search + Category Dropdown */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search the service catalogue"
                placeholder="Search GST, ITR, FSSAI, Trademark, Private Limited..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2">
                /
              </span>
            </div>

            <div className="relative shrink-0">
              <LayoutGrid className="w-4 h-4 text-blue-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={activeCategory}
                onChange={(e) => navigate(categoryUrl(e.target.value))}
                aria-label="Filter by category"
                className="appearance-none w-full sm:w-auto pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All categories" : cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Bottom Row: Horizontal Scrollable Pills + Arrows */}
          <div className="flex items-center gap-2 min-w-0">
            <div
              ref={pillsRef}
              className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
              style={{ scrollbarWidth: "none" }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <Link
                    key={cat}
                    to={categoryUrl(cat)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {isActive && <Check className="w-3.5 h-3.5" />}
                    {cat}
                  </Link>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollPills("left")}
                aria-label="Scroll categories left"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollPills("right")}
                aria-label="Scroll categories right"
                className="w-8 h-8 rounded-full bg-white border border-blue-600 hover:bg-blue-50 flex items-center justify-center text-blue-600 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                      {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {service.processingTime || "Ask about timing"}
                    </span>
                  </div>
                  <h2 className="text-lg font-black text-slate-900 mb-2">{service.name}</h2>
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {service.description ||
                      "End-to-end expert filing, document verification, and certificate delivery via Finsocap Partner App."}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs text-slate-500 font-medium">
                    {(service.startingClientPrice || 0) > 0 ? (
                      <span className="text-sm font-black text-slate-900">
                        ₹{(service.startingClientPrice || 0).toLocaleString("en-IN")}
                      </span>
                    ) : (
                      <>
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {service.requiredDocuments && service.requiredDocuments.length > 0
                            ? `${service.requiredDocuments.length} Docs Required`
                            : "Digital KYC & Docs"}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={service.path}
                      aria-label={"Details for " + service.name}
                      className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                    >
                      Details
                    </Link>
                    <Link
                      to={service.path + "#request"}
                      aria-label={"Request " + service.name}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                    >
                      Apply Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
            <p className="text-slate-600 text-sm">
              No services matched your filter. Try clearing the search or download the Finsocap Partner App to
              view the full catalog.
            </p>
            <button
              type="button"
              onClick={() => openDownloadModal()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Partner App
            </button>
          </div>
        )}
        {/* Bottom App Promo Banner */}
        <div className="pt-6">
          <button
            type="button"
            onClick={() => openDownloadModal()}
            className="w-full rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 hover:shadow-2xl transition-shadow cursor-pointer group block"
          >
            <picture>
              <source
                type="image/avif"
                srcSet="/images/optimized/partner-app-480.avif 480w, /images/optimized/partner-app-840.avif 840w, /images/optimized/partner-app-1300.avif 1300w"
                sizes="(max-width: 1200px) 95vw, 1200px"
              />
              <img
                src="/images/partner-app-banner.jpg"
                alt="Download the Finsocap Partner App for Android"
                width="1300"
                height="350"
                loading="lazy"
                decoding="async"
                srcSet="/images/optimized/partner-app-480.webp 480w, /images/optimized/partner-app-840.webp 840w, /images/optimized/partner-app-1300.webp 1300w"
                sizes="(max-width: 1200px) 95vw, 1200px"
                className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
              />
            </picture>
          </button>
        </div>
      </section>
    </div>
  );
}
