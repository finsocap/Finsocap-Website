import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Smartphone,
  ArrowRight,
  FileText,
  LogIn,
  Search,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { useServices } from "../services/api";
import { useAppModal } from "../context/AppModalContext";

export default function Navbar() {
  const { openDownloadModal } = useAppModal();
  const location = useLocation();
  const services = useServices();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaCategory, setMegaCategory] = useState("Popular Services");
  const [megaSearch, setMegaSearch] = useState("");

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const megaCategories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ["Popular Services", ...unique, "All Services"];
  }, [services]);

  const megaFilteredServices = useMemo(() => {
    const q = megaSearch.trim().toLowerCase();
    let list = services;
    if (q) {
      list = services.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          (s.description || "").toLowerCase().includes(q),
      );
    } else if (megaCategory !== "Popular Services" && megaCategory !== "All Services") {
      list = services.filter((s) => s.category === megaCategory);
    }
    return list.slice(0, 8);
  }, [services, megaCategory, megaSearch]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/images/Finsocap_logo.png"
            fetchPriority="high"
            width="2160"
            height="546"
            srcSet="/images/optimized/finsocap-180.webp 180w, /images/optimized/finsocap-360.webp 360w, /images/optimized/finsocap-540.webp 540w"
            sizes="150px"
            alt="Finsocap"
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <Link to="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition-colors">
            About Us
          </Link>

          <div
            className="flex items-center"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link to="/services">Services</Link>
            <button
              type="button"
              aria-label="Toggle service menu"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((v) => !v)}
              className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors py-2 cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(1200px,calc(100vw-2rem))] z-50">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex items-stretch min-h-[480px] max-h-[calc(100dvh-84px)]">
                  {/* Left Sidebar: Service Categories */}
                  <div className="w-[235px] bg-slate-50/80 border-r border-slate-100 p-4 flex flex-col justify-between shrink-0">
                    <div className="space-y-1">
                      <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                        Service Categories
                      </p>
                      <div className="space-y-0.5 max-h-[440px] overflow-y-auto pr-1">
                        {megaCategories.map((cat) => {
                          const isActive = megaCategory === cat && !megaSearch.trim();
                          return (
                            <button
                              key={cat}
                              type="button"
                              onMouseEnter={() => {
                                setMegaSearch("");
                                setMegaCategory(cat);
                              }}
                              onClick={() => {
                                setMegaSearch("");
                                setMegaCategory(cat);
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                isActive
                                  ? "bg-blue-50 text-blue-600 font-bold"
                                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                              }`}
                            >
                              <span className="flex items-center gap-2 truncate">
                                {cat === "Popular Services" ? (
                                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                                ) : cat === "All Services" ? (
                                  <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <FileText className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span className="truncate">{cat}</span>
                              </span>
                              {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Center Panel: Search + 2-Column Services Grid */}
                  <div className="flex-1 p-5 flex flex-col justify-between gap-4 min-w-0">
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={megaSearch}
                          onChange={(e) => setMegaSearch(e.target.value)}
                          aria-label="Search services"
                          placeholder="Search GST, ITR, FSSAI, DSC..."
                          className="w-full pl-10 pr-9 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-white border border-slate-200 text-[10px] font-bold text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2">
                          /
                        </span>
                      </div>

                      <p className="text-sm font-black text-slate-900">
                        {megaSearch.trim() ? `Results for "${megaSearch}"` : megaCategory}
                      </p>

                      {megaFilteredServices.length > 0 ? (
                        <div className="grid grid-cols-2 gap-2.5">
                          {megaFilteredServices.map((srv) => (
                            <Link
                              key={srv.id}
                              to={srv.path}
                              onClick={() => setMegaOpen(false)}
                              className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-xs font-bold text-slate-900 line-clamp-1">{srv.name}</p>
                                  {(srv.startingClientPrice || 0) > 0 && (
                                    <span className="text-[11px] font-extrabold text-blue-600 shrink-0">
                                      ₹{(srv.startingClientPrice || 0).toLocaleString("en-IN")}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 line-clamp-1">
                                  {srv.description || srv.category}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500 py-6 text-center">No matching services found.</p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Looking for something else?</span>
                      <Link
                        to="/services"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                      >
                        Explore all services
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Promo Banner Image */}
                  <div className="hidden xl:flex w-[250px] p-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        openDownloadModal();
                      }}
                      className="w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
                    >
                      <picture>
                        <source
                          type="image/avif"
                          srcSet="/images/optimized/partner-network-240.avif 240w, /images/optimized/partner-network-480.avif 480w, /images/optimized/partner-network-916.avif 916w"
                          sizes="240px"
                        />
                        <img
                          src="/images/mega-menu-promo.jpg"
                          alt="Download the Finsocap Partner App for Android"
                          width="916"
                          height="1717"
                          loading="lazy"
                          decoding="async"
                          srcSet="/images/optimized/partner-network-240.webp 240w, /images/optimized/partner-network-480.webp 480w, /images/optimized/partner-network-916.webp 916w"
                          sizes="240px"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </picture>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/blogs" className="hover:text-blue-600 transition-colors">
            Blogs
          </Link>
          <Link to="/contact" className="hover:text-blue-600 transition-colors">
            Contact Us
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white shadow-2xs overflow-hidden">
            <a
              href="https://partners.finsocap.com/login"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
            >
              <LogIn className="w-4 h-4 text-[#4F46E5]" />
              <span>Partner Login</span>
            </a>
            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <a
              href="https://partners.finsocap.com/register"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-3.5 py-2.5 hover:bg-blue-50 text-blue-600 text-sm font-semibold transition-colors"
            >
              Become a Partner
            </a>
          </div>
          <button
            type="button"
            onClick={() => openDownloadModal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#172554] via-[#1e3a8a] to-[#0d9488] hover:opacity-95 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-teal-200" />
            <span>Download Partner App</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 max-h-[calc(100dvh-64px)] overflow-y-auto flex flex-col gap-3">
          <div className="flex flex-col space-y-1.5 text-sm font-semibold text-slate-700">
            <Link to="/" className="py-1.5 hover:text-blue-600">
              Home
            </Link>
            <Link to="/about" className="py-1.5 hover:text-blue-600">
              About Us
            </Link>
            <Link to="/services" className="py-1.5 hover:text-blue-600">
              Services
            </Link>
            <Link to="/blogs" onClick={() => setMobileOpen(false)} className="py-1.5 hover:text-blue-600">
              Blogs
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-1.5 hover:text-blue-600">
              Contact Us
            </Link>
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://partners.finsocap.com/login"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-bold"
              >
                <LogIn className="w-4 h-4 text-[#4F46E5]" />
                <span>Partner Login</span>
              </a>
              <a
                href="https://partners.finsocap.com/register"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 text-xs font-bold"
              >
                Become a Partner
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDownloadModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Partner App</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
