import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  ShieldCheck,
  Smartphone,
  User,
} from "lucide-react";
import { fetchPublicServices, PublicService } from "../services/api";
import { buildServiceSeo, slugify } from "../utils/seo";
import { useAppModal } from "../context/AppModalContext";
import { trackEvent, trackPageView } from "../utils/analytics";
import RequiredDocumentsCard from "../components/service-detail/RequiredDocumentsCard";
import ServiceProcessTimeline from "../components/service-detail/ServiceProcessTimeline";
import RelatedServicesSection from "../components/service-detail/RelatedServicesSection";
import ServiceSeo from "../components/seo/ServiceSeo";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Submit Your Request",
    desc: "Share your basic details and service requirements.",
  },
  {
    step: "02",
    title: "Connect With Our Expert",
    desc: "Our team contacts you and confirms the requirements.",
  },
  {
    step: "03",
    title: "Share Documents & Confirm Fees",
    desc: "Complete the required documentation and confirm charges.",
  },
  {
    step: "04",
    title: "Get Your Service Completed",
    desc: "Our experts process your request and share the result.",
  },
];

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams<{
    categorySlug: string;
    serviceSlug: string;
  }>();
  const { openDownloadModal } = useAppModal();
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(true);

  // Direct Client Form State
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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
    trackEvent("service_request_form_view", {
      service_id: String(service.id),
      service_category: service.category,
    });
  }, [service]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!service) return;
    setError("");

    const cleanMobile = mobile.replace(/\D/g, "");
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!city.trim()) {
      setError("Please enter your city.");
      return;
    }
    if (!consent) {
      setError("Please agree to be contacted regarding this service request.");
      return;
    }

    setSending(true);
    const refId = `FSC-${Date.now().toString().slice(-6)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          phone: `+91 ${cleanMobile}`,
          email: email.trim(),
          companyName: city.trim(),
          message: message.trim(),
          serviceName: `${service.name} (Ref: ${refId})`,
          source: "WEBSITE_DIRECT_CLIENT",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Unable to submit request. Please try again.");
      }

      setSubmittedRef(refId);
      trackEvent("service_request_submit", {
        service_id: String(service.id),
        service_category: service.category,
      });
      trackEvent("generate_lead", {
        form_name: "direct_client_service_request",
        service_category: service.category,
      });
    } catch (err: any) {
      setError(err?.message || "Unable to submit request. Please try again.");
      trackEvent("service_request_error", {
        service_id: String(service.id),
        service_category: service.category,
      });
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="h-80 rounded-3xl bg-white border border-slate-200 animate-pulse" />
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
      <ServiceSeo service={service} />
      {/* 2-Column Hero */}
      <section className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (55% -> 7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <nav className="flex flex-wrap items-center gap-2 text-xs text-blue-200" aria-label="Breadcrumb">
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

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-teal-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                {service.category}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {service.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {service.description ||
                  `Request ${service.name} directly with FinSoCap. Our compliance experts verify your requirements and handle end-to-end execution.`}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-teal-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#14B8A6]" />
                  <span>Estimated Turnaround: {service.processingTime || "3 - 7 Days"}</span>
                </div>
                {(service.startingClientPrice || service.price || 0) > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white">
                    <span className="text-teal-300 font-semibold">Starting at</span>
                    <span>₹{(service.startingClientPrice || service.price || 0).toLocaleString("en-IN")}</span>
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-white">100% Digital</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">No physical office visit needed</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-[#14B8A6]">CA / CS Desk</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Verified specialist execution</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-white">Direct Support</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">No partner account required</p>
                </div>
              </div>
            </div>

            {/* Right Column (45% -> 5 cols): Direct Client Service Request Form */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-[20px] p-6 sm:p-7 shadow-2xl border border-slate-200/80">
                {submittedRef ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900">
                      Request Submitted Successfully!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Thank you for choosing FinSoCap. Our team will contact you shortly regarding
                      your service request.
                    </p>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-left text-xs space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Request ID</span>
                        <span className="font-bold text-slate-900">{submittedRef}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500 shrink-0">Selected Service</span>
                        <span className="font-bold text-slate-900 text-right">{service.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Date</span>
                        <span className="font-bold text-slate-900">
                          {new Date().toLocaleDateString("en-IN")}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <Link
                        to="/services"
                        className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold text-center"
                      >
                        Explore More Services
                      </Link>
                      <Link
                        to="/"
                        className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold text-center"
                      >
                        Back to Home
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-lg font-black text-slate-900 leading-tight">
                          Request as a Client
                        </h2>
                        <p className="text-xs text-slate-500">No partner account needed.</p>
                      </div>
                    </div>

                    {/* Read-only Selected Service */}
                    <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-blue-50/90 border border-blue-200/80">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {service.name}
                        </span>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full h-11 px-3.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <div className="flex items-center h-11 rounded-[10px] border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#0d9488]">
                        <span className="px-3 h-full flex items-center bg-slate-50 border-r border-slate-200 text-xs font-bold text-slate-600">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                          placeholder="Enter your mobile number"
                          className="flex-1 min-w-0 h-full px-3 text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="w-full h-11 px-3.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Enter your city"
                          className="w-full h-11 px-3.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        rows={2}
                        maxLength={500}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your requirements"
                        className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                      />
                    </div>

                    <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 rounded border-slate-300 accent-[#0d9488]"
                      />
                      <span>
                        I agree to be contacted by Finsocap regarding this service request.{" "}
                        <Link to="/privacy-policy" className="text-blue-600 underline">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>

                    {error && (
                      <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full h-12 rounded-xl bg-[#10B981] hover:bg-emerald-500 disabled:opacity-60 text-[#070B1A] text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>{sending ? "Submitting..." : "Submit Service Request"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                      <Lock className="w-3 h-3" />
                      <span>Your information is kept private.</span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Below-Hero Section: Required Documents + How It Works + Related Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <RequiredDocumentsCard requiredDocuments={service.requiredDocuments} />
          <ServiceProcessTimeline />
        </div>

        <RelatedServicesSection category={service.category} services={relatedServices} />
      </section>
    </div>
  );
}
