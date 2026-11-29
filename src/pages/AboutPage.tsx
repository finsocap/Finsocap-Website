import {
  Building2,
  CheckCircle2,
  Cloud,
  Download,
  FileCheck2,
  Handshake,
  IndianRupee,
  Lock,
  Scale,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

const OPERATING_PILLARS = [
  {
    pillar: "Pillar 1",
    icon: Handshake,
    title: "Local Trust (You, the Partner)",
    description:
      "You own the local client relationship, physical presence, and trust in your town or city. You collect the service fee directly from your client and retain your partner margin upfront.",
    points: [
      "Zero franchise or setup fees",
      "Direct client relationship & upfront fee collection",
      "Instant commission retention on every order",
    ],
  },
  {
    pillar: "Pillar 2",
    icon: Cloud,
    title: "Technology Bridge (Finsocap Partner App & Cloud)",
    description:
      "Our mobile-first platform connects your desk to our backend specialists with digital KYC, encrypted document vaults, live milestone tracking, and transparent net settlement.",
    points: [
      "5-minute digital partner onboarding",
      "Encrypted document upload & certificate storage",
      "Real-time step-by-step order status updates",
    ],
  },
  {
    pillar: "Pillar 3",
    icon: Scale,
    title: "Expert Execution (Finsocap Backend Team)",
    description:
      "Experienced tax, legal, and compliance specialists handle every application end-to-end—from document verification and government portal filing to final certificate delivery.",
    points: [
      "Dedicated CA, CS & legal backend desk",
      "High accuracy with minimal govt objections",
      "On-time delivery directly to your Partner App",
    ],
  },
];

const CORE_VALUES = [
  {
    icon: IndianRupee,
    title: "Transparent Pricing & Upfront Margins",
    description:
      "No hidden charges or delayed payout cycles. Partners see exact net settlement rates upfront and keep their margin immediately.",
  },
  {
    icon: Lock,
    title: "Bank-Grade Document Security",
    description:
      "Sensitive client documents like PAN, Aadhaar, and financial statements are transmitted and stored using encrypted channels.",
  },
  {
    icon: Target,
    title: "On-Time Execution Commitment",
    description:
      "Every service displays clear estimated turnaround times, backed by proactive milestone tracking and specialist follow-ups.",
  },
  {
    icon: Users,
    title: "Partner-First Growth Support",
    description:
      "We succeed when our partners grow. Our support desk helps you pitch services, resolve queries, and scale your local business.",
  },
];

const SERVICE_ECOSYSTEM = [
  {
    icon: FileCheck2,
    title: "Taxation & GST",
    description:
      "GST Registration, Monthly/Quarterly GST Returns, Income Tax Return (ITR) Filings, TDS Returns, and Tax Audit support.",
  },
  {
    icon: Building2,
    title: "Business & Company Incorporation",
    description:
      "Private Limited Company, One Person Company (OPC), LLP, Partnership Firm, and Section 8 NGO registrations.",
  },
  {
    icon: ShieldCheck,
    title: "Government Licences & Registrations",
    description:
      "FSSAI Food License, Udyam MSME Registration, Shop & Establishment Act, Import Export Code (IEC), and Trade Licenses.",
  },
  {
    icon: Scale,
    title: "Corporate Filings & Legal Compliance",
    description:
      "Trademark Registration, Annual ROC Filings, Director KYC, Share Transfers, and Business Agreement drafting.",
  },
];

export default function AboutPage() {
  const { openDownloadModal } = useAppModal();

  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      {/* 1. ABOUT HERO BANNER */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] text-white py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider uppercase text-blue-200">
            About FinSoCap
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Democratizing Corporate, Tax & Compliance Services Across Every Town and City in India
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed">
            FinSoCap is a B2B2C financial and business services platform empowering local
            entrepreneurs, consultants, and retail centers to deliver enterprise-grade compliance
            without hiring specialized staff.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & THE PROBLEM WE SOLVE */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Our Story & Mission
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Bridging India's Compliance Gap Through Local Trust & Backend Expertise
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Millions of Indian MSMEs, kirana stores, freelancers, and emerging startups struggle
              every year with complex GST filings, income tax returns, FSSAI licensing, and company
              incorporations. In Tier-2, Tier-3, and semi-urban markets, business owners often lack
              access to reliable, affordable, and transparent compliance professionals.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              At the same time, thousands of CSC operators, cyber cafes, tax consultants, and
              insurance advisors already have the local trust and daily footfall—but lack the
              technical backend to execute corporate and legal filings. FinSoCap bridges this exact
              gap: our partners bring the clients, and our expert CA, CS, and legal team executes
              everything end-to-end.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-black text-slate-900">What FinSoCap Enables</h3>
            <div className="space-y-3">
              {[
                "Local partners offer 100+ services from day one with zero technical training.",
                "Clients get verified, accurate filings at transparent, standardized rates.",
                "Partners retain their commission upfront—no waiting for monthly payouts.",
                "Every order is tracked digitally from document upload to certificate delivery.",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 font-medium">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR B2B2C OPERATING MODEL (3-PILLAR BREAKDOWN) */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              How We Operate
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Our B2B2C Operating Model
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Three tightly integrated pillars that combine local human trust with centralized
              specialist execution.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {OPERATING_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                        {item.pillar}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-slate-200/80">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES & STANDARDS (4 CARDS) */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Our Principles
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
            Core Values & Standards
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-slate-900">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. SERVICE ECOSYSTEM OVERVIEW (4 DOMAIN PILLARS) */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Complete Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Service Ecosystem Overview
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Four core compliance domains accessible from a single FinSoCap Partner App.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_ECOSYSTEM.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.title}
                  className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/80 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-black text-slate-900">{domain.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{domain.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. JOIN OUR GROWING PARTNER NETWORK CTA BANNER */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#2563eb] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-blue-100">
              <Smartphone className="w-4 h-4" />
              Start With Zero Setup Cost
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Join Our Growing Partner Network Today
            </h2>
            <p className="text-sm sm:text-base text-blue-100">
              Download the FinSoCap Partner Android App, complete your instant KYC, and start
              offering 100+ financial and compliance services to your clients.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDownloadModal()}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-white text-slate-900 hover:bg-blue-50 font-black text-sm shadow-lg shrink-0 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-blue-600" />
            Download Android App
          </button>
        </div>
      </section>
    </div>
  );
}
