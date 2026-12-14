import { X, Smartphone, CheckCircle2, ShieldCheck, IndianRupee, Download } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";
import { trackEvent } from "../utils/analytics";

const PARTNER_APP_URL =
  import.meta.env.VITE_PARTNER_APP_URL || "https://github.com/finsocap/Finsocap-Website/releases/download/v1.0.1/Finsocap.2.0.apk";

export default function DownloadAppModal() {
  const { isOpen, selectedService, closeDownloadModal } = useAppModal();

  if (!isOpen) return null;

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
                FinSoCap Partner App
              </span>
              <h3 className="text-lg font-black leading-tight">Download the Android App</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDownloadModal}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {selectedService && (
            <div className="px-4 py-3 rounded-2xl bg-blue-50 border border-blue-200/80 text-xs">
              <span className="text-blue-600 font-bold block uppercase text-[10px] tracking-wider">Selected Service</span>
              <span className="text-slate-900 font-black text-sm">{selectedService}</span>
            </div>
          )}

          <p className="text-sm text-slate-600 leading-relaxed">
            Partner Registration &amp; all client Service Applications happen exclusively on the{" "}
            <strong className="text-slate-900">FinSoCap Partner Android App</strong>.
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
              <div key={i} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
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
                  service_name: selectedService || "general",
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
              onClick={closeDownloadModal}
              className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

