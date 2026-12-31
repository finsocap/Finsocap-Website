import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Lock, LogIn, ShieldCheck, Smartphone } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

export default function PartnerLoginPage() {
  const { openDownloadModal } = useAppModal();

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <section className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-teal-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#14B8A6]" />
              Finsocap Partner Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Login to Your Finsocap Partner Account
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Access your Finsocap Partner Dashboard to manage customers, submit GST, ITR and
              business registration requests, track live application status, and monitor your
              earnings.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
              {[
                "Submit & track 100+ financial, tax and compliance services",
                "View real-time filing progress and download client certificates",
                "Monitor upfront partner margins and net settlements",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-black text-slate-900">Partner Dashboard Access</h2>
                <p className="text-xs text-slate-500">
                  Sign in securely on the official Finsocap Partner Portal.
                </p>
              </div>

              <a
                href="https://partners.finsocap.com/login"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Continue to Partner Login
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => openDownloadModal()}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-blue-600" />
                Use Finsocap Partner Android App
              </button>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>New to Finsocap?</span>
                <Link to="/become-a-partner" className="font-bold text-blue-600 hover:text-blue-700">
                  Become a Partner →
                </Link>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <Lock className="w-3.5 h-3.5" />
                Authenticated portal routes are protected and private.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
