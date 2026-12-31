import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck, Smartphone, TrendingUp, Users } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

export default function BecomePartnerPage() {
  const { openDownloadModal } = useAppModal();

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-teal-200">
            <Users className="w-3.5 h-3.5 text-[#14B8A6]" />
            Finsocap Partner Programme
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-tight">
            Become a Finsocap Partner and Grow Your Business
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Grow your business with Finsocap. Offer 100+ financial, tax, legal and business
            compliance services to your local customers and earn upfront commissions as a verified
            service partner.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://partners.finsocap.com/register"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-sm font-extrabold transition-colors"
            >
              Register as a Partner
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => openDownloadModal()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-teal-300" />
              Download Partner App
            </button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: TrendingUp,
              title: "Upfront Partner Margin",
              desc: "Collect the service fee directly from your customer, retain your partner commission upfront, and settle only the net fee.",
            },
            {
              icon: ShieldCheck,
              title: "CA / CS Backend Execution",
              desc: "Submit client documents once in the Partner Portal or App. Our specialist compliance desk handles filing and certificate delivery.",
            },
            {
              icon: Users,
              title: "Built for Local Service Centres",
              desc: "Ideal for Cyber Cafes, CSC operators, Jan Suvidha Kendras, tax consultants, accountants, and local entrepreneurs across India.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900">Already a Finsocap Partner?</h2>
            <p className="text-sm text-slate-600">
              Sign in to manage clients, submit service requests, and track application status.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/partner-login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              Partner Login
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
