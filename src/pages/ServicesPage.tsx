import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Download,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";
import { fetchPublicServices, PublicService } from "../services/api";
import { useAppModal } from "../context/AppModalContext";

export default function ServicesPage() {
  const { openDownloadModal } = useAppModal();
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let mounted = true;
    fetchPublicServices().then((data) => {
      if (mounted) {
        setServices(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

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
            Live B2B2C Service Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            100+ Financial, Tax &amp; Compliance Services
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Browse all live services available on the FinSoCap Partner Android App. Tap &ldquo;Apply
            Now&rdquo; on any service to launch it in the app and start earning upfront margins.
          </p>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search GST, ITR, FSSAI, Trademark, Private Limited..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
              />
            ))}
          </div>
        ) : filteredServices.length > 0 ? (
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
                      {service.processingTime || "3 - 7 Days"}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-2">{service.name}</h3>
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                    {service.description ||
                      "End-to-end expert filing, document verification, and certificate delivery via FinSoCap Partner App."}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    {service.requiredDocuments && service.requiredDocuments.length > 0
                      ? `${service.requiredDocuments.length} Docs Required`
                      : "Digital KYC & Docs"}
                  </div>
                  <button
                    type="button"
                    onClick={() => openDownloadModal(service.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
            <p className="text-slate-600 text-sm">
              No services matched your filter. Try clearing the search or download the FinSoCap
              Partner App to view the full catalog.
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
      </section>
    </div>
  );
}
