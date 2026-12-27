import { useState, useEffect } from "react";
import { X, Smartphone, CheckCircle2, ShieldCheck, IndianRupee, Download, Send } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";
import { trackEvent } from "../utils/analytics";

const PARTNER_APP_URL =
  import.meta.env.VITE_PARTNER_APP_URL ||
  "https://github.com/finsocap/Finsocap-Website/releases/download/v1.0.1/Finsocap.2.0.apk";

export default function DownloadAppModal() {
  const { lead, isOpen, selectedService, closeDownloadModal } = useAppModal();
  const [showContact, setShowContact] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (lead && isOpen) {
      setShowContact(true);
      if (lead.includes("@")) setEmail(lead);
      else setPhone(lead);
    }
  }, [lead, isOpen]);
  if (!isOpen) return null;

  const handleClose = () => {
    setShowContact(false);
    setSent(false);
    setError("");
    setName("");
    setPhone("");
    setEmail("");
    setCompanyName("");
    closeDownloadModal();
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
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
          companyName: companyName.trim(),
          serviceName: selectedService || "General Partner Inquiry",
          source: "Download App Modal",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to send request.");
      }
      setSent(true);
      trackEvent("generate_lead", {
        form_name: "download_modal_callback",
      });
    } catch (err: any) {
      setError(err?.message || "Failed to send request.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#2563eb] p-6 text-white flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-200 block">
                Finsocap Partner App
              </span>
              <h3 className="text-lg font-black leading-tight">Download the Android App</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {selectedService && (
            <div className="px-4 py-3 rounded-2xl bg-blue-50 border border-blue-200/80 text-xs">
              <span className="text-blue-600 font-bold block uppercase text-[10px] tracking-wider">
                Selected Service
              </span>
              <span className="text-slate-900 font-black text-sm">{selectedService}</span>
            </div>
          )}

          <p className="text-sm text-slate-600 leading-relaxed">
            Partner Registration &amp; all client Service Applications happen exclusively on the{" "}
            <strong className="text-slate-900">Finsocap Partner Android App</strong>.
          </p>

          <div className="space-y-3">
            {[
              {
                icon: ShieldCheck,
                title: "Fast Partner KYC & Registration",
                desc: "Complete your 3-step profile & KYC (PAN, Aadhaar, Shop Proof) in minutes.",
              },
              {
                icon: CheckCircle2,
                title: "Apply & Track 100+ Services Live",
                desc: "Submit client documents once and track every filing stage in real time.",
              },
              {
                icon: IndianRupee,
                title: "Keep Your Commission Upfront",
                desc: "Collect fees directly from clients, keep your margin, and settle only net fees.",
              },
            ].map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <b.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{b.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={PARTNER_APP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("file_download", {
                  file_name: "finsocap_partner_apk",
                  cta_location: "download_app_modal",
                })
              }
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Android App</span>
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-sm cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Optional Contact Us / Callback Form */}
          <div className="pt-2 border-t border-slate-100">
            {!showContact ? (
              <button
                type="button"
                onClick={() => setShowContact(true)}
                className="w-full text-center text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Need help? Request a callback from our team →
              </button>
            ) : sent ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center text-xs text-emerald-800 font-semibold">
                Callback request received! Our team will call you on {phone} shortly.
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-2.5 pt-1">
                <p className="text-xs font-bold text-slate-800">Request a Callback</p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-label="Your Name *"
                    placeholder="Your Name *"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-label="Mobile Number *"
                    placeholder="Mobile Number *"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email Address *"
                    placeholder="Email Address *"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    aria-label="Company / Organisation"
                    placeholder="Company / Organisation"
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                {error && <p className="text-[11px] text-red-600 font-semibold">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {sending ? "Sending..." : "Submit Callback Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
