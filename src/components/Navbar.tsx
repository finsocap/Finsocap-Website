import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Smartphone, ArrowRight, FileText, LogIn } from "lucide-react";
import { fetchPublicServices, PublicService } from "../services/api";
import { useAppModal } from "../context/AppModalContext";

export default function Navbar() {
  const { openDownloadModal } = useAppModal();
  const location = useLocation();
  const [services, setServices] = useState<PublicService[]>([]);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetchPublicServices().then(setServices);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const groupedCategories = Array.from(
    services.reduce((map, s) => {
      const cat = s.category || "Compliance";
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(s);
      return map;
    }, new Map<string, PublicService[]>())
  ).slice(0, 4);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/images/Finsocap_logo.png" alt="FinSoCap" className="h-9 w-auto object-contain" />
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
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors py-2 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[660px] z-50">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5">
                  {groupedCategories.length > 0 ? (
                    <div className="grid grid-cols-2 gap-5">
                      {groupedCategories.map(([cat, items]) => (
                        <div key={cat} className="space-y-2">
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                            {cat}
                          </h4>
                          <ul className="space-y-1.5">
                            {items.slice(0, 3).map((srv) => (
                              <li key={srv.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMegaOpen(false);
                                    openDownloadModal(srv.name);
                                  }}
                                  className="w-full text-left flex items-start gap-2 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                  <FileText className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                                  <div>
                                    <p className="text-xs font-bold text-slate-900 line-clamp-1">
                                      {srv.name}
                                    </p>
                                    {srv.description && (
                                      <p className="text-[11px] text-slate-500 line-clamp-1">
                                        {srv.description}
                                      </p>
                                    )}
                                  </div>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 space-y-1">
                      <p className="text-sm font-bold text-slate-800">
                        100+ Tax, Legal &amp; Licence Services
                      </p>
                      <p className="text-xs text-slate-500">
                        GST, ITR, FSSAI, Company Registration &amp; more.
                      </p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">
                      Live catalog powered by FinSoCap
                    </span>
                    <Link
                      to="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      Explore All Services
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a href="/#calculator" className="hover:text-blue-600 transition-colors">
            Earning Calculator
          </a>
          <Link to="/contact" className="hover:text-blue-600 transition-colors">
            Contact Us
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="https://partners.finsocap.com/login"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-all"
          >
            <LogIn className="w-4 h-4 text-[#4F46E5]" />
            <span>Partner Login</span>
          </a>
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
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
            <Link to="/" className="py-1.5 hover:text-blue-600">
              Home
            </Link>
            <Link to="/about" className="py-1.5 hover:text-blue-600">
              About Us
            </Link>
            <Link to="/services" className="py-1.5 hover:text-blue-600">
              Services
            </Link>
            <a href="/#calculator" className="py-1.5 hover:text-blue-600">
              Earning Calculator
            </a>
            <Link to="/contact" className="py-1.5 hover:text-blue-600">
              Contact Us
            </Link>
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="https://partners.finsocap.com/login"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-bold"
            >
              <LogIn className="w-4 h-4 text-[#4F46E5]" />
              <span>Partner Login</span>
            </a>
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
