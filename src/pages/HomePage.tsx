import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  FileCheck2,
  FileText,
  IndianRupee,
  Laptop,
  Layers,
  Lock,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { fetchPublicServices, PublicService } from "../services/api";
import { useAppModal } from "../context/AppModalContext";
import AppShowcaseSection from "../components/AppShowcaseSection";
import { trackEvent } from "../utils/analytics";

const PARTNER_PERSONAS = [
  {
    icon: Store,
    title: "1. CSC & Jan Seva Kendra Operators",
    subtitle: "Add 100+ high-margin corporate & tax services",
    description:
      "Turn your existing citizen service center into a full-fledged business & tax desk. Serve walk-in shopkeepers and local entrepreneurs with GST, ITR, FSSAI, and MSME filings without hiring any extra staff.",
    highlight: "Zero extra setup cost",
  },
  {
    icon: IndianRupee,
    title: "2. Tax Consultants & Accountants",
    subtitle: "Scale beyond basic returns with backend support",
    description:
      "Never turn away a client asking for Private Limited incorporation, Trademark registration, or ROC compliance. Offload complex execution to Finsocap's CA/CS desk while keeping your client relationship.",
    highlight: "Expand service catalog",
  },
  {
    icon: Laptop,
    title: "3. Cyber Cafe & Retail Shop Owners",
    subtitle: "Monetize daily footfall with high-ticket filings",
    description:
      "Upgrade from low-margin printouts and form fills to high-value business registrations, PAN/TAN, Udyam, and Shop Act licenses. Collect fees upfront and earn ₹500–₹3,000+ per application.",
    highlight: "High per-order margin",
  },
  {
    icon: ShieldCheck,
    title: "4. Insurance & Mutual Fund Advisors",
    subtitle: "Cross-sell compliance to your SME & HNI clients",
    description:
      "Your existing business-owner clients already trust you with their finances. Offer them annual ITR filings, GST returns, and company compliance as a seamless value-added revenue stream.",
    highlight: "Recurring annual income",
  },
  {
    icon: Sparkles,
    title: "5. Freelancers & Side-Hustlers",
    subtitle: "Start a zero-inventory fintech business from anywhere",
    description:
      "Work from home or on the move using just the Finsocap Partner Android App. Pitch local startups, creators, and freelancers in your network and earn upfront commissions on every order.",
    highlight: "100% mobile-first",
  },
  {
    icon: Scale,
    title: "6. Chartered Accountants & Legal Associates",
    subtitle: "Outsource routine filings & focus on advisory",
    description:
      "Use Finsocap as your reliable white-label execution partner for routine registrations, FSSAI renewals, and GST amendments—saving bandwidth for high-value audit and litigation work.",
    highlight: "Dedicated backend desk",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: Smartphone,
    title: "Download Android App & Complete Instant Partner KYC",
    description:
      "Install the Finsocap Partner App from Google Play, verify your mobile number, and submit your basic PAN/Aadhaar KYC in under 5 minutes to activate your partner dashboard.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Pitch & Offer 100+ Services From Your Desk",
    description:
      "Browse live client pricing, required document checklists, and turnaround times across Taxation, Incorporation, Licensing, and Compliance right inside the app.",
  },
  {
    step: "03",
    icon: Wallet,
    title: "Collect Fee From Client & Retain Your Commission Upfront",
    description:
      "Charge your client the transparent service fee, keep your partner margin immediately in your pocket, and pay only the net settlement amount to Finsocap.",
  },
  {
    step: "04",
    icon: FileCheck2,
    title: "Finsocap's Expert Team Executes & Delivers Final Certificates",
    description:
      "Upload client documents securely via the app. Our CA, CS, and legal specialists handle verification, government portal filing, and deliver final certificates to your app.",
  },
];

const PARTNER_ADVANTAGES = [
  {
    icon: IndianRupee,
    title: "Upfront Profit Retention (No Waiting for Payout Cycles)",
    description:
      "Unlike traditional affiliate programs that hold your earnings for 30–45 days, Finsocap lets you collect from the client and retain your commission immediately.",
  },
  {
    icon: UserCheck,
    title: "Zero Technical or Legal Knowledge Required",
    description:
      "You don't need to know GST sections, ROC forms, or trademark classes. Just follow the simple in-app document checklist and our experts handle the rest.",
  },
  {
    icon: TrendingUp,
    title: "Real-Time Step-by-Step Order Tracking",
    description:
      "Track every client application live from 'Documents Received' to 'Under Verification', 'Filed with Govt', and 'Certificate Ready' with instant notifications.",
  },
  {
    icon: Building2,
    title: "Dedicated CA, CS & Legal Backend Desk",
    description:
      "Every filing is reviewed and executed by experienced tax, corporate, and legal professionals—ensuring high accuracy and minimal government objections.",
  },
  {
    icon: Lock,
    title: "Direct Encrypted Document Upload & Certificate Download",
    description:
      "Upload PAN, Aadhaar, bank statements, and incorporation proofs through encrypted app channels and download verified PDFs & acknowledgements in one click.",
  },
  {
    icon: BadgeCheck,
    title: "Zero Franchise Setup Cost",
    description:
      "No expensive franchise deposits, no lock-in fees, and no mandatory monthly targets. Start your own digital Financial & Business Services Kendra for free.",
  },
];

const TRANSPARENCY_METRICS = [
  {
    value: "100+",
    label: "Live Compliance & Tax Services",
    sub: "GST, ITR, MCA, FSSAI, MSME, Trademark & more",
  },
  {
    value: "100%",
    label: "Upfront Margin Retention",
    sub: "Keep your profit before settling net fee",
  },
  {
    value: "24/7",
    label: "Digital Order & Milestone Tracking",
    sub: "Live status updates inside Partner App",
  },
  {
    value: "Dedicated",
    label: "CA, CS & Legal Execution Desk",
    sub: "Expert-led filings with zero staff needed",
  },
];

const HOME_FAQS = [
  {
    q: "How do I register as a Finsocap partner?",
    a: "Partner onboarding happens exclusively through the Finsocap Partner Android App. Simply click 'Download Partner App', install it from Google Play, sign up with your mobile number, and complete your basic KYC (PAN & Aadhaar) to start offering services immediately.",
  },
  {
    q: "How does partner commission & settlement work?",
    a: "Finsocap follows a transparent upfront margin model. You collect the full client fee directly from your customer, retain your partner commission upfront, and pay only the net settlement amount to Finsocap through the app to initiate processing.",
  },
  {
    q: "Do I need prior CA, tax, or legal knowledge?",
    a: "Not at all. Every service in the Finsocap Partner App comes with a clear, step-by-step document checklist. Once you upload the client's documents, our in-house team of CA, CS, and compliance experts handles all drafting, government portal filings, and follow-ups.",
  },
  {
    q: "How do I submit client documents?",
    a: "You can capture or upload client documents (PDFs or clear photos) directly inside the Finsocap Partner App under the respective order. All uploads are encrypted and routed straight to the assigned compliance specialist.",
  },
  {
    q: "How fast are certificates delivered?",
    a: "Turnaround times depend on the specific government department (e.g., Udyam MSME in 1–2 days, GST Registration in 3–7 working days, Private Limited Incorporation in 7–14 working days). You can view estimated timelines for every service before applying and track live milestones in the app.",
  },
  {
    q: "Is partner registration done on the website or Android app?",
    a: "All partner registrations, KYC verifications, client order submissions, and certificate downloads are managed securely inside the Finsocap Partner Android App. The website serves as an information and service discovery portal.",
  },
];

export default function HomePage() {
  const { openDownloadModal } = useAppModal();
  const [services, setServices] = useState<PublicService[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [calcClients, setCalcClients] = useState(25);
  const [calcAvgFee, setCalcAvgFee] = useState(2500);
  const [calcMarginPct, setCalcMarginPct] = useState(35);

  const totalBilling = calcClients * calcAvgFee;
  const monthlyProfit = Math.round((totalBilling * calcMarginPct) / 100);
  const netSettlement = totalBilling - monthlyProfit;
  const annualProfit = monthlyProfit * 12;

  const [leadInput, setLeadInput] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchPublicServices().then((data) => {
      if (mounted) {
        setServices(data);
        setLoadingServices(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ["All", ...unique.slice(0, 5)];
  }, [services]);

  const featuredServices = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? services
        : services.filter((s) => s.category === activeCategory);
    return filtered.slice(0, 6);
  }, [services, activeCategory]);

  return (
    <div className="bg-white text-[#0f172a]">
      {/* 1. DARK-THEME 100% FULL-SCREEN HERO + SCATTERED FLOATING CARDS + BLUE-TEAL DOME */}
      <section className="relative overflow-hidden bg-[#070B1A] text-white pt-10 pb-12 lg:h-[calc(100dvh-64px)] lg:max-h-[calc(100dvh-64px)] lg:flex lg:flex-col lg:items-center lg:justify-center lg:py-0">
        {/* Soft Top Radial Glow */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full pointer-events-none blur-3xl opacity-25"
          style={{
            background: "radial-gradient(circle, #4F46E5 0%, #14B8A6 50%, transparent 75%)",
          }}
        />

        {/* Breathing 3D Blue-Teal Horizon Dome flush to bottom-0 */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 bottom-0 translate-y-1/2 -translate-x-1/2 w-[92%] max-w-3xl h-64 rounded-t-full pointer-events-none blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at center top, #4F46E5 0%, #14B8A6 50%, transparent 75%)",
          }}
        />

        {/* Laptop/Desktop (≥1024px): 3 Scattered Floating Cards in Negative Space */}
        {/* Card 1 — Top-Left Negative Space */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute top-[20%] left-[4%] -rotate-2 z-20 w-[235px] bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#818CF8]">
              Live Service Hub
            </span>
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
          </div>
          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between text-white">
              <span>GST Registration</span>
              <span className="text-[#14B8A6] font-bold">Instant Margin</span>
            </div>
            <div className="flex items-center justify-between text-white">
              <span>FSSAI Licensing</span>
              <span className="text-[#94A3B8] font-medium">Expert Filing</span>
            </div>
            <div className="flex items-center justify-between text-white">
              <span>ITR &amp; MSME</span>
              <span className="text-[#94A3B8] font-medium">Fast Turnaround</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2 — Middle-Right Negative Space */}
        <motion.div
          animate={{ y: [8, -8, 8] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="hidden lg:block absolute top-[34%] right-[4%] rotate-2 z-20 w-[235px] bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-3.5 space-y-1.5"
        >
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#94A3B8] block">
            Upfront Partner Model
          </span>
          <p className="text-xl font-black text-white leading-tight">100% Upfront</p>
          <span className="text-[11px] font-extrabold text-[#10B981] block">Zero Payout Wait ↑</span>
          <p className="text-[10px] text-[#94A3B8] leading-snug">
            Pocket your commission first, settle net fee via UPI QR
          </p>
          <svg viewBox="0 0 160 28" className="w-full h-7 overflow-visible">
            <motion.path
              d="M 0 24 Q 30 20, 55 14 T 110 9 T 160 3"
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
            />
          </svg>
        </motion.div>

        {/* Card 3 — Bottom-Left Negative Space */}
        <motion.div
          animate={{ y: [-7, 7, -7] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="hidden lg:block absolute bottom-[10%] left-[9%] rotate-1 z-20 w-[235px] bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-200">100+ Live Services</span>
            <span className="text-[10px] font-bold text-[#14B8A6]">Backend Executed</span>
          </div>
          <div className="h-10 flex items-end justify-between gap-1.5">
            {[38, 52, 46, 68, 62, 85, 96].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: "20%" }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-[#4F46E5] to-[#14B8A6]"
              />
            ))}
          </div>
        </motion.div>

        {/* Clean Center Stage */}
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center justify-center text-center px-6 gap-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-bold text-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              Pocket Commission Upfront • Zero Payout Wait
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-xs font-extrabold text-[#10B981]">
              +100 Services
            </span>
          </div>

          <h1 className="text-[clamp(2rem,3.4vw,3.35rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
            Take Full Control of Your Compliance Business —{" "}
            <span className="bg-gradient-to-r from-white via-[#818CF8] to-[#14B8A6] bg-clip-text text-transparent">
              Collect Direct, Keep Profit &amp; Grow Like a Pro
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            Partner collects 100% fee from walk-in clients, pockets profit upfront immediately, and
            pays only the net wholesale fee to Finsocap via UPI QR—with zero payout waiting.
          </p>

          {/* Dark-Glass Lead Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              openDownloadModal(leadInput.trim() || undefined);
            }}
            className="w-full max-w-lg flex items-center bg-white/5 border border-white/15 backdrop-blur-md rounded-full p-1.5 shadow-2xl overflow-hidden"
          >
            <input
              type="text"
              value={leadInput}
              onChange={(e) => setLeadInput(e.target.value)}
              placeholder="Enter mobile or email..."
              className="flex-1 min-w-0 bg-transparent px-3 sm:px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 sm:px-5 py-2.5 rounded-full bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-xs sm:text-sm font-extrabold transition-colors shrink-0 cursor-pointer"
            >
              Become a Partner
            </button>
          </form>
        </div>

        {/* Mobile & Tablet (<1024px): Compact 2-Column Top Row + 1 Centered Widget Above Dome */}
        <div className="relative z-10 w-full max-w-xl mx-auto px-4 mt-6 grid lg:hidden grid-cols-2 gap-2.5">
          {/* Top-Left: Live Service Hub */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="col-span-1 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-2.5 space-y-1.5"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#818CF8] block">
              Live Service Hub
            </span>
            <div className="space-y-1 text-[11px]">
              <div className="flex items-center justify-between text-white">
                <span>GST</span>
                <strong className="text-[#14B8A6]">Instant Margin</strong>
              </div>
              <div className="flex items-center justify-between text-white">
                <span>FSSAI</span>
                <span className="text-[#94A3B8]">Expert Filing</span>
              </div>
              <div className="flex items-center justify-between text-white">
                <span>ITR &amp; MSME</span>
                <span className="text-[#94A3B8]">Fast</span>
              </div>
            </div>
          </motion.div>

          {/* Top-Right: Upfront Partner Model */}
          <motion.div
            animate={{ y: [3, -3, 3] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="col-span-1 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-2.5 space-y-1"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#94A3B8] block">
              Upfront Partner Model
            </span>
            <p className="text-base font-bold text-white leading-tight">100% Upfront</p>
            <span className="text-[10px] font-extrabold text-[#10B981] block">
              Zero Payout Wait ↑
            </span>
            <svg viewBox="0 0 120 24" className="w-full h-6 overflow-visible">
              <motion.path
                d="M 0 20 Q 25 16, 45 12 T 85 8 T 120 2"
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
              />
            </svg>
          </motion.div>

          {/* Bottom-Center: 100+ Live Services */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="col-span-2 w-[78%] mx-auto bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-2.5 space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-200">100+ Live Services</span>
              <span className="text-[10px] font-bold text-[#14B8A6]">Backend Executed</span>
            </div>
            <div className="h-8 flex items-end justify-between gap-1.5">
              {[38, 52, 46, 68, 62, 85, 96].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: "20%" }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: i * 0.08 }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#4F46E5] to-[#14B8A6]"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE SCROLL-DRIVEN APP SHOWCASE */}
      <AppShowcaseSection />

      {/* 3. COMPANY MISSION / WHY PARTNERS CHOOSE FINSOCAP (01, 02, 03 BENTO) */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Our Partner Promise
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
            Why Partners Choose FinSoCap
          </h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              num: "01",
              title: "Upfront Commission",
              desc: "Collect fees directly from your client, keep your profit immediately, and settle only the net service fee with Finsocap.",
            },
            {
              num: "02",
              title: "Verified CA, CS & Legal Execution",
              desc: "No in-house compliance team needed—submit client KYC on the app and our experts handle filings end-to-end.",
            },
            {
              num: "03",
              title: "Real-Time Tracking & Fast Delivery",
              desc: "Monitor every application milestone live and download official certificates directly for your clients.",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs space-y-4"
            >
              <span className="inline-block text-3xl font-black text-blue-600/90">{item.num}</span>
              <h3 className="text-xl font-black text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. WHO CAN BECOME A FINSOCAP PARTNER (6-CARD PERSONA GRID - DARK THEME) */}
      <section className="py-16 lg:py-24 bg-[#070B1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
              Built For Every Local Entrepreneur
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
              Who Can Become a Finsocap Partner?
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Whether you run a neighborhood service center or advise businesses independently,
              Finsocap gives you an instant, zero-overhead revenue stream.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_PERSONAS.map((persona) => {
              const Icon = persona.icon;
              return (
                <div
                  key={persona.title}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#4F46E5]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#4F46E5]/20 border border-[#4F46E5]/30 text-[#818CF8] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                        {persona.highlight}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-white mb-1">{persona.title}</h3>
                    <p className="text-xs font-bold text-[#14B8A6] mb-3">{persona.subtitle}</p>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{persona.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW FINSOCAP WORKS (4-STEP WORKFLOW) */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              How Finsocap Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From app download to delivering government-verified certificates—everything is
              streamlined for speed and transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/80"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-300">{item.step}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LIVE FEATURED SERVICES SECTION (DARK THEME) */}
      <section className="py-16 lg:py-24 bg-[#070B1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
                Live Service Catalog
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
                Featured Financial &amp; Compliance Services
              </h2>
              <p className="text-[#94A3B8] text-sm sm:text-base max-w-2xl">
                Explore live services powered by our backend catalog. Tap "Apply Now" on any service
                to open it in the Finsocap Partner App.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-bold shrink-0 transition-colors"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Category Tabs */}
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#4F46E5] text-white shadow-xs"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loadingServices ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-56 rounded-2xl bg-white/5 border border-white/10 p-6 animate-pulse"
                />
              ))}
            </div>
          ) : featuredServices.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#4F46E5]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#4F46E5]/20 text-[#818CF8] border border-[#4F46E5]/30">
                        {service.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#94A3B8]">
                        <Clock className="w-3.5 h-3.5" />
                        {service.processingTime || "3 - 7 Days"}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-white mb-2">{service.name}</h3>
                    <p className="text-sm text-[#94A3B8] line-clamp-2 mb-4">
                      {service.description ||
                        "End-to-end expert filing, document verification, and certificate delivery."}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="text-xs text-[#94A3B8] font-medium">
                      {service.requiredDocuments && service.requiredDocuments.length > 0
                        ? `${service.requiredDocuments.length} Docs Required`
                        : "Digital KYC & Docs"}
                    </div>
                    <button
                      type="button"
                      onClick={() => openDownloadModal(service.name)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      Apply Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-10 text-center">
              <p className="text-[#94A3B8] text-sm mb-4">
                Explore our complete catalog of 100+ services inside the Finsocap Partner App or on
                our Services page.
              </p>
              <button
                type="button"
                onClick={() => openDownloadModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Partner App
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. THE FINSOCAP PARTNER ADVANTAGE (6 FEATURE CARDS) */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Why Partners Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              The Finsocap Partner Advantage
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Built to maximize your earnings, protect your client trust, and eliminate operational
              headaches.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/80 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-black text-slate-900">{adv.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PARTNER SUCCESS & TRANSPARENCY METRICS BAND */}
      <section className="py-12 bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {TRANSPARENCY_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-3xl sm:text-4xl font-black text-blue-400">{metric.value}</p>
                <p className="text-sm font-bold text-white">{metric.label}</p>
                <p className="text-xs text-slate-400">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PARTNER COMMISSION & MONTHLY INCOME CALCULATOR */}
      <section id="calculator" className="py-16 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Estimate Your Monthly Income
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Partner Commission &amp; Monthly Income Calculator
            </h2>
            <p className="text-sm text-slate-600">
              Slide to adjust your monthly client volume, average fee, and partner margin to see
              your upfront earning potential.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-700">Clients Served Per Month</span>
                  <span className="text-blue-600">{calcClients} clients</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={calcClients}
                  onChange={(e) => setCalcClients(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-700">Average Client Fee</span>
                  <span className="text-blue-600">₹{calcAvgFee.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={15000}
                  step={500}
                  value={calcAvgFee}
                  onChange={(e) => setCalcAvgFee(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-700">Your Partner Margin</span>
                  <span className="text-blue-600">{calcMarginPct}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={60}
                  step={5}
                  value={calcMarginPct}
                  onChange={(e) => setCalcMarginPct(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white p-6 space-y-4">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Total Client Billing</span>
                <span className="font-bold text-white">
                  ₹{totalBilling.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>Net Fee Settled to Finsocap</span>
                <span className="font-bold text-white">
                  ₹{netSettlement.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="pt-3 border-t border-white/15">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  Your Monthly Upfront Profit
                </p>
                <p className="text-3xl sm:text-4xl font-black text-emerald-400 mt-1">
                  ₹{monthlyProfit.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="pt-2 border-t border-white/15 flex justify-between items-center text-xs">
                <span className="text-slate-300">Annual Earning Potential</span>
                <span className="font-black text-white text-sm">
                  ₹{annualProfit.toLocaleString("en-IN")}/yr
                </span>
              </div>
              <button
                type="button"
                onClick={() => openDownloadModal()}
                className="w-full py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Start Earning — Download App
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER SUCCESS STORIES (6 VERIFIED INDIAN PARTNER CARDS) */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Partner Success Stories
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Trusted by Partners Across India
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Rajesh Sharma",
                city: "Delhi NCR",
                role: "Tax Consultant",
                earning: "₹48,000/mo",
                quote:
                  "Finsocap's backend CA desk lets me accept Private Limited and Trademark orders without hiring any extra staff.",
              },
              {
                name: "Amitabh Verma",
                city: "Patna, Bihar",
                role: "CSC & Jan Seva Kendra",
                earning: "₹36,000/mo",
                quote:
                  "Keeping my commission upfront changed everything. My local shopkeepers trust me for GST and FSSAI renewals.",
              },
              {
                name: "Neha Tiwari",
                city: "Lucknow, UP",
                role: "Freelance Advisor",
                earning: "₹32,000/mo",
                quote:
                  "The live milestone tracker in the Android app keeps my clients updated at every step from KYC to certificate.",
              },
              {
                name: "Vikram Rathore",
                city: "Jaipur, Rajasthan",
                role: "Retail & Cyber Cafe",
                earning: "₹42,000/mo",
                quote:
                  "I started with zero setup cost. Today, Udyam, ITR, and Shop Act filings are my highest-margin services.",
              },
              {
                name: "Sneha Kulkarni",
                city: "Pune, Maharashtra",
                role: "Insurance & MF Advisor",
                earning: "₹55,000/mo",
                quote:
                  "Cross-selling annual ITR and GST compliance to my existing SME clients added a steady recurring income.",
              },
              {
                name: "Harshil Patel",
                city: "Ahmedabad, Gujarat",
                role: "Accounting Associate",
                earning: "₹62,000/mo",
                quote:
                  "Encrypted document upload and fast certificate delivery make Finsocap our go-to execution partner.",
              },
            ].map((story) => (
              <div
                key={story.name}
                className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between space-y-4"
              >
                <p className="text-sm text-slate-700 leading-relaxed">"{story.quote}"</p>
                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black text-slate-900">{story.name}</p>
                    <p className="text-xs text-slate-500">
                      {story.role} • {story.city}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                    {story.earning}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOME PAGE PARTNER FAQS (6 ACCORDION ITEMS) */}
      <section className="py-16 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Partner Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!isOpen) {
                      trackEvent("faq_expand", {
                        faq_question: faq.q,
                        page_path: "/",
                      });
                    }
                    setOpenFaqIdx(isOpen ? null : idx);
                  }}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. FINAL CONVERSION BANNER */}
      <section className="pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#2563eb] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-blue-100">
              <Users className="w-4 h-4" />
              Join India's Growing Partner Network
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              Ready to Launch Your Financial & Business Services Kendra?
            </h2>
            <p className="text-sm sm:text-base text-blue-100">
              Download the Finsocap Partner Android App today, complete your 5-minute KYC, and
              start earning upfront margins on 100+ compliance services.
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
