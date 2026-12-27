import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useServices } from "../services/api";
import type { Page } from "../seo/pages";
import { articles } from "../content/articles";
import { trackEvent, attribution } from "../utils/analytics";
import { ArrowRight, CheckCircle2, Clock, FileText, Lock, ShieldCheck, User } from "lucide-react";
import RequiredDocumentsCard from "../components/service-detail/RequiredDocumentsCard";
import ServiceProcessTimeline from "../components/service-detail/ServiceProcessTimeline";
import RelatedServicesSection from "../components/service-detail/RelatedServicesSection";

export default function ServiceDetailPage({ page }: { page: Page }) {
  const service = page.service!;
  const services = useServices();
  const words = service.name
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  const score = (s: typeof service) =>
    service.related.includes(s.id) ? 100 : words.filter((w) => s.name.toLowerCase().includes(w)).length;
  const relatedServices = services
    .filter((s) => s.id !== service.id && (s.category === service.category || service.related.includes(s.id)))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  const started = useRef(false);
  const [state, setState] = useState("");
  const [website, setWebsite] = useState("");
  const event = (name: string) =>
    trackEvent(name, { service_id: service.id, service_category: service.category });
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || submittedRef || website) return;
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

    event("enquiry_form_submit");
    setSending(true);
    const refId = `FSC-${crypto.randomUUID().slice(0, 12)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          phone: `+91 ${cleanMobile}`,
          email: email.trim(),
          city: city.trim(),
          state: state.trim(),
          consent,
          website,
          serviceId: service.id,
          landing: service.path,
          ...attribution(),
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
      event("enquiry_form_success");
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

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] min-h-screen">
      {/* 2-Column Hero */}
      <section className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (55% -> 7 cols) */}
            <div className="min-w-0 break-words lg:col-span-7 space-y-5">
              <nav
                className="flex flex-wrap items-center gap-2 text-xs text-blue-200"
                aria-label="Breadcrumb"
              >
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
                <span>/</span>
                <Link to="/services" className="hover:text-white">
                  Services
                </Link>
                <span>/</span>
                <Link to={service.categoryPath}>{service.category}</Link> /{" "}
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
                  `Request ${service.name} directly with Finsocap. Our compliance experts verify your requirements and handle end-to-end execution.`}
              </p>

              {service.references.some((link) => link.includes("udyamregistration.gov.in")) && (
                <p className="text-teal-100">
                  Udyam registration is free on the{" "}
                  <a className="underline" href="https://www.udyamregistration.gov.in/Important.aspx">
                    official government portal
                  </a>
                  . Only use official channels for registration. Any Finsocap price shown is a private service
                  listing.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-teal-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#14B8A6]" />
                  <span>Estimated Turnaround: {service.processingTime || "Confirm with the team"}</span>
                </div>
                {(service.startingClientPrice || 0) > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white">
                    <span className="text-teal-300 font-semibold">Starting at</span>
                    <span>₹{(service.startingClientPrice || 0).toLocaleString("en-IN")}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
                <a
                  href="#request"
                  onClick={() => event("request_service_click")}
                  className="bg-emerald-400 text-slate-950 px-4 py-3 rounded-xl"
                >
                  Request This Service
                </a>
                <a href="https://partners.finsocap.com/register" className="underline">
                  Become a Partner
                </a>
                <Link to="/contact" className="underline">
                  Talk to Our Team
                </Link>
                {service.hi && <Link to={"/hi" + service.path}>हिन्दी</Link>}
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                Confirm the total price and any government charges separately before payment. Timing is an
                estimate. Finsocap is a private service provider and cannot guarantee approval.
              </p>
              <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-white">Online enquiry</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Send a request from home</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-[#14B8A6]">Service checklist</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Confirm what to prepare</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-extrabold text-white">Direct Support</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">No partner account required</p>
                </div>
              </div>
            </div>

            {/* Right Column (45% -> 5 cols): Direct Client Service Request Form */}
            <div id="request" className="min-w-0 lg:col-span-5 scroll-mt-20">
              <div className="bg-white text-slate-900 rounded-[20px] p-6 sm:p-7 shadow-2xl border border-slate-200/80">
                {submittedRef ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900">Request Submitted Successfully!</h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Thank you for choosing Finsocap. Our team will contact you shortly regarding your
                      service request.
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
                  <form
                    method="post"
                    onFocus={() => {
                      if (!started.current) {
                        started.current = true;
                        event("enquiry_form_start");
                      }
                    }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-lg font-black text-slate-900 leading-tight">
                          Request This Service
                        </h2>
                        <p className="text-xs text-slate-500">No partner account needed.</p>
                      </div>
                    </div>

                    <input
                      type="text"
                      name="website"
                      hidden
                      tabIndex={-1}
                      aria-hidden="true"
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                    <noscript>
                      Enable JavaScript to submit or call <a href="tel:+919873207632">+91 98732 07632</a>.
                    </noscript>
                    <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-blue-50/90 border border-blue-200/80">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="text-xs font-bold text-slate-900 break-words">{service.name}</span>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    </div>

                    <div>
                      <label htmlFor="field-fullName" className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        id="field-fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full h-11 px-3.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                      />
                    </div>

                    <div>
                      <label htmlFor="field-mobile" className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <div className="flex items-center h-11 rounded-[10px] border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#0d9488]">
                        <span className="px-3 h-full flex items-center bg-slate-50 border-r border-slate-200 text-xs font-bold text-slate-600">
                          +91
                        </span>
                        <input
                          id="field-mobile"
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="field-email" className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          id="field-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="w-full h-11 px-3.5 rounded-[10px] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
                        />
                      </div>
                      <div>
                        <label htmlFor="field-city" className="block text-xs font-bold text-slate-700 mb-1">
                          City *
                        </label>
                        <input
                          id="field-city"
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
                      <label htmlFor="field-state" className="block text-xs font-bold text-slate-700 mb-1">
                        State (optional)
                      </label>
                      <input
                        id="field-state"
                        type="text"
                        className="w-full h-11 px-3 border border-slate-200 rounded-xl"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="field-message" className="block text-xs font-bold text-slate-700 mb-1">
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        id="field-message"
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
                      <p
                        role="alert"
                        className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2"
                      >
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
        {service.image && (
          <img
            loading="lazy"
            src={service.image}
            alt={service.alt}
            width="1200"
            height="630"
            className="max-w-xl w-full h-auto"
          />
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start" id="documents">
          <RequiredDocumentsCard requiredDocuments={service.requiredDocuments} />
          <ServiceProcessTimeline />
        </div>

        <article className="p-6 bg-white rounded-2xl border border-slate-200 space-y-4 text-sm text-slate-700 leading-relaxed">
          {service.eligibility && (
            <>
              <h2 className="text-lg font-bold">Who can apply?</h2>
              <p>{service.eligibility}</p>
            </>
          )}
          {service.steps.length > 0 && (
            <>
              <h2 className="text-lg font-bold">Application steps</h2>
              <ol className="list-decimal pl-5">
                {service.steps.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ol>
            </>
          )}
          {service.benefits.length > 0 && (
            <>
              <h2 className="text-lg font-bold">Benefits</h2>
              <ul>
                {service.benefits.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </>
          )}
          <h2 className="text-lg font-bold">Questions about {service.name}</h2>
          {service.faq.map(({ question, answer }, i) => (
            <div key={i}>
              <h3 className="font-bold">{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
          <h3 className="font-bold">What should I confirm before paying?</h3>
          <p>
            Ask for a written breakdown of{" "}
            {service.startingClientPrice
              ? "the ₹" + service.startingClientPrice.toLocaleString("en-IN") + " starting price"
              : "your quote"}
            , any extra charges and the work included. Confirm when processing starts and what could delay it.
          </p>
          <h3 className="font-bold">How can I ask about my case?</h3>
          <p>
            Use the{" "}
            <a className="underline" href="#request">
              enquiry form
            </a>{" "}
            or call{" "}
            <a className="underline" href="tel:+919873207632">
              +91 98732 07632
            </a>
            . Give a brief description without including account numbers or identity documents.
          </p>
          {service.references.map((r) => (
            <a className="block underline text-blue-700" href={r} key={r}>
              Official guidance from {new URL(r).hostname}
            </a>
          ))}
          {articles
            .filter((a) => a.serviceIds.includes(service.id))
            .map((a) => (
              <Link key={a.slug} className="block underline" to={"/resources/" + a.slug}>
                {a.title}
              </Link>
            ))}
          {service.reviewed && <p>Last reviewed {service.reviewed}</p>}
          <Link className="block underline" to={service.categoryPath}>
            Explore {service.category}
          </Link>
        </article>
        <RelatedServicesSection
          category={service.category}
          categoryPath={service.categoryPath}
          services={relatedServices}
        />
      </section>
    </div>
  );
}
