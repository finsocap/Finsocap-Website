import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { fetchPublicServices, PublicService } from "../services/api";
import { buildServiceSeo, getServicePath, slugify } from "../utils/seo";
import { useAppModal } from "../context/AppModalContext";
import { trackPageView } from "../utils/analytics";

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams<{
    categorySlug: string;
    serviceSlug: string;
  }>();
  const { openDownloadModal } = useAppModal();
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(true);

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

  const service = useMemo(() => {
    return services.find(
      (s) =>
        slugify(s.name) === serviceSlug &&
        (!categorySlug || slugify(s.category || "general") === categorySlug)
    );
  }, [services, categorySlug, serviceSlug]);

  const relatedServices = useMemo(() => {
    if (!service) return [];
    return services
      .filter((s) => s.category === service.category && s.id !== service.id)
      .slice(0, 3);
  }, [services, service]);

  useEffect(() => {
    if (!service) return;
    const seo = buildServiceSeo(service);
    document.title = seo.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", seo.description);

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) robotsEl.setAttribute("content", "index, follow");

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", seo.canonical);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", seo.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", seo.canonical);

    trackPageView(seo.path, seo.title);
  }, [service]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="h-64 rounded-3xl bg-white border border-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-black text-slate-900">Service Not Found</h1>
        <p className="text-sm text-slate-600">
          This service may have been updated or moved. Browse all live services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] text-white py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-blue-200" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">{service.name}</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {service.category}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {service.name}
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {service.description ||
              `End-to-end ${service.name} filing, document verification, and certificate delivery through the FinSoCap Partner Network.`}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => openDownloadModal(service.name)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-sm font-extrabold transition-colors cursor-pointer"
            >
              Apply Now via Partner App
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-100">
              <Clock className="w-4 h-4 text-teal-300" />
              Estimated Turnaround: {service.processingTime || "3 - 7 Days"}
            </span>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
            <h2 className="text-lg font-black text-slate-900">Required Documents</h2>
            {service.requiredDocuments && service.requiredDocuments.length > 0 ? (
              <ul className="space-y-2.5">
                {service.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <FileText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600">
                Standard KYC (PAN, Aadhaar) and basic business details—complete checklist available
                inside the FinSoCap Partner App.
              </p>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
            <h2 className="text-lg font-black text-slate-900">How FinSoCap Executes This</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Partner collects client fee &amp; retains commission upfront.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Upload client KYC &amp; documents securely in the Partner App.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>FinSoCap&apos;s CA/CS backend desk handles filing &amp; delivers certificates.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-slate-900">
              Related {service.category} Services
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={getServicePath(rel.category, rel.name)}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-blue-400 transition-colors space-y-2"
                >
                  <p className="text-sm font-black text-slate-900">{rel.name}</p>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {rel.description || "Expert compliance filing via FinSoCap."}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

