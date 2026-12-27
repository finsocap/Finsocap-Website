import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send, Smartphone } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";
import { trackEvent } from "../utils/analytics";

export default function ContactPage() {
  const { openDownloadModal } = useAppModal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim(),
          source: "Contact Page",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Unable to send inquiry. Please try again.");
      }
      setSubmitted(true);
      trackEvent("generate_lead", {
        form_name: "contact_callback_form",
        page_path: "/contact",
      });
    } catch (err: any) {
      setError(err?.message || "Unable to send inquiry. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] min-h-screen">
      {/* Header */}
      <section
        id="contact"
        className="bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] text-white py-14 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-200">
            Contact Finsocap
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Contact Finsocap for Service and Partner Support
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            Ask about a service, request a callback or talk to us about becoming a partner.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs space-y-5">
            <h2 className="text-xl font-black text-slate-900">Get in Touch</h2>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Office in Ghaziabad</p>
                  <address className="not-italic">
                    <a
                      className="underline"
                      href="https://www.google.com/maps/search/?api=1&amp;query=717%2FF-2%20Anmol%20Apartments%20Radha%20Krishna%20Marg%20Ghaziabad%20201005"
                    >
                      717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP 201005
                    </a>
                  </address>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Email Support</p>
                  <a href="mailto:info@finsocap.com" className="text-blue-600 hover:underline">
                    info@finsocap.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Partner Helpline</p>
                  <a href="tel:+919873207632" className="text-blue-600 hover:underline">
                    +91 98732 07632
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white p-7 space-y-4">
            <h3 className="text-lg font-black">Looking to Register as a Partner?</h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              <a className="underline" href="https://partners.finsocap.com/register">
                Register online
              </a>{" "}
              or use the Finsocap Partner Android App.
            </p>
            <button
              type="button"
              onClick={() => openDownloadModal()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              Download Partner App
            </button>
          </div>
        </div>

        {/* Right: Callback Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-2xl font-black text-slate-900">Request Received!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, {name}. Our partner support team will reach out to you on {phone} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setEmail("");
                  setMessage("");
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-black text-slate-900">Request a Callback</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Fill out the form below and our partner onboarding specialist will call you back.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="field-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="field-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="field-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="field-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="field-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="field-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="field-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                  How Can We Help?
                </label>
                <textarea
                  id="field-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your business or inquiry..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {sending ? "Sending..." : "Submit Inquiry"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Bottom App Promo Banner */}
      <section className="pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
      </section>
    </div>
  );
}
