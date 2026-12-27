import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Link2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

interface ChapterData {
  id: string;
  num: string;
  badge: string;
  headline: string;
  copy: string;
  screen: string;
  cardA: {
    icon: "link" | "trend" | "sparkle" | "shield" | "wallet" | "check" | "progress" | "volume";
    title: string;
    subtitle?: string;
    shimmer?: boolean;
  };
  cardB: {
    title: string;
    subtitle?: string;
    isCta?: boolean;
    isMarquee?: boolean;
  };
}

const CHAPTERS: ChapterData[] = [
  {
    id: "vision",
    num: "01",
    badge: "01 • ZERO-OVERHEAD FRANCHISE",
    headline: "Add 100+ High-Demand Services to Your Existing Shop",
    copy: "Turn your current office or shop into a complete financial & legal center. You bring the customer—Finsocap's expert team handles 100% of the government filing work behind the scenes.",
    screen: "/images/showcase/screen-1.jpeg",
    cardA: {
      icon: "link",
      title: "Your Shop / Desk ↔ Finsocap team",
      subtitle: "Zero backend headache",
      shimmer: true,
    },
    cardB: {
      title: "Zero Staff Hiring Needed",
      subtitle: "Scale with your existing setup",
    },
  },
  {
    id: "profit",
    num: "02",
    badge: "02 • CASH IN HAND FIRST",
    headline: "Collect Full Fee From Client. Pocket Your Profit First.",
    copy: "Forget waiting weeks for company payouts. Charge your customer directly at your counter, keep your commission upfront in your pocket, and pay only the wholesale base fee to Finsocap.",
    screen: "/images/showcase/screen-5.jpeg",
    cardA: {
      icon: "trend",
      title: "1. Collect Full Fee → 2. Keep Margin → 3. Pay Net",
      subtitle: "Finsocap does NOT hold your money",
      shimmer: true,
    },
    cardB: {
      title: "No Waiting for Payouts",
      subtitle: "Instant cash-in-hand margin",
    },
  },
  {
    id: "readiness",
    num: "03",
    badge: "03 • START EARNING DAY ONE",
    headline: "Help Returning Customers With Repeat Filings",
    copy: "From GST registration and monthly filings to FSSAI and business licences—every shopkeeper and trader around you needs these services repeatedly.",
    screen: "/images/showcase/screen-3.jpeg",
    cardA: {
      icon: "sparkle",
      title: "High-Repeat B2B Demand",
      subtitle: "Monthly & annual compliance retainers",
      shimmer: true,
    },
    cardB: {
      title: "GST • ITR • FSSAI • MSME • Pvt Ltd",
      isMarquee: true,
    },
  },
  {
    id: "login",
    num: "04",
    badge: "04 • YOUR DIGITAL COMMAND CENTER",
    headline: "Run Your Entire Compliance Business From One App",
    copy: "Log in to your dedicated franchise portal to check wholesale partner rates, submit client documents, and manage your profit ledger effortlessly.",
    screen: "/images/showcase/screen-4.jpeg",
    cardA: {
      icon: "shield",
      title: "Partner Portal",
      subtitle: "Manage service requests",
    },
    cardB: {
      title: "Wholesale Partner Rate Cards Inside",
      subtitle: "Instant OTP & password access",
    },
  },
  {
    id: "overview",
    num: "05",
    badge: "05 • TOTAL FINANCIAL CONTROL",
    headline: "Your Profit & Settlements, Crystal Clear",
    copy: "See your upfront commission clearly. Pay Finsocap's net service settlement via instant UPI QR only when you're ready to unlock the final certificate—backed by a Dedicated Relationship Manager.",
    screen: "Partner dashboard",
    cardA: {
      icon: "wallet",
      title: "Instant Upfront Commission",
      subtitle: "Direct Client Billing • Active Portfolio",
      shimmer: true,
    },
    cardB: {
      title: "Instant UPI QR Settlement • Dedicated RM Support",
      subtitle: "Unlock certificates on demand",
    },
  },
  {
    id: "catalog",
    num: "06",
    badge: "06 • TRANSPARENT PARTNER MARGINS",
    headline: "Know Your Exact Profit Before Taking Any Order",
    copy: "Compare client prices and estimated processing times. Confirm separate government charges before you quote a customer.",
    screen: "Service directory",
    cardA: {
      icon: "check",
      title: "Instant Upfront Commission • GST Registration",
      subtitle: "Transparent Client Pricing • Live SLA Sync",
      shimmer: true,
    },
    cardB: {
      title: "Processing time estimates",
      subtitle: "Live SLA Sync",
    },
  },
  {
    id: "tracker",
    num: "07",
    badge: "07 • ZERO FOLLOW-UP HEADACHE",
    headline: "Live Status Tracking & Instant Certificate Download",
    copy: "Never chase backend teams for updates. Track every file from submission to Step 5 completion in real time, download official certificates in one tap, and delight your clients.",
    screen: "Application tracker",
    cardA: {
      icon: "progress",
      title: "Step 5: Completed • Certificate Ready",
      subtitle: "FSSAI & GST Filings • Status updates",
    },
    cardB: {
      title: "Zero Payout Delays • Verified Filings",
      subtitle: "One-tap certificate download",
    },
  },
  {
    id: "analytics",
    num: "08",
    badge: "08 • SCALABLE FRANCHISE GROWTH",
    headline: "Build a Long-Term Asset With Repeat Clients",
    copy: "Track your monthly business volume, monitor owned customers, and turn one-time registrations into monthly GST & tax compliance retainers.",
    screen: "Business overview",
    cardA: {
      icon: "volume",
      title: "Repeat B2B Portfolio • Active Clients",
      subtitle: "Direct Client Billing • Monthly Retainers",
      shimmer: true,
    },
    cardB: {
      title: "Start Your Finsocap Franchise →",
      isCta: true,
    },
  },
];

export default function AppShowcaseSection() {
  const { openDownloadModal } = useAppModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const idx = Math.min(CHAPTERS.length - 1, Math.floor(clamped * CHAPTERS.length));
    setActiveIndex(idx);
  });

  const jumpToChapter = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = sectionTop + (idx / CHAPTERS.length) * scrollableHeight + 24;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const chapter = CHAPTERS[activeIndex];

  return (
    <section
      id="partner-app"
      ref={containerRef}
      className="relative h-[800vh] w-full bg-[#F8FAFC]"
      aria-label="Finsocap Partner App Interactive Showcase"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-[64px] h-[calc(100dvh-64px)] md:top-[72px] md:h-[calc(100dvh-72px)] w-full overflow-hidden flex items-center justify-center">
        {/* Continuously Panning Architectural Blueprint Grid */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ backgroundPosition: ["0px 0px", "48px 48px"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage:
              "linear-gradient(to right, #CBD5E1 1px, transparent 1px), linear-gradient(to bottom, #CBD5E1 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            opacity: 0.45,
          }}
        />

        {/* Breathing Ambient Light Orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full pointer-events-none blur-3xl"
          style={{
            background: "radial-gradient(circle, #4338CA 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[56%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl"
          style={{
            background: "radial-gradient(circle, #10B981 0%, transparent 70%)",
          }}
        />

        {/* Main Responsive Container */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 h-full flex flex-col justify-center">
          {/* DESKTOP (≥1024px): 3-Column Symmetrical Stage */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-10 xl:gap-14 w-full">
            {/* Left Kinetic Copy */}
            <div className="pr-4">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={chapter.id + "-left"}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className="space-y-4 max-w-md ml-auto"
                >
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700 shadow-xs">
                    {chapter.badge}
                  </span>
                  <h2 className="text-3xl xl:text-4xl font-black text-slate-900 leading-tight">
                    {chapter.headline}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">{chapter.copy}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Center Pinned iPhone Mockup */}
            <div className="relative mx-auto h-[76dvh] max-h-[720px] aspect-[9/19.5] shrink-0 select-none">
              <PhoneScreenStack smoothProgress={smoothProgress} />
              <img
                src="/images/showcase/phone-frame.png"
                alt=""
                width="487"
                height="997"
                loading="lazy"
                srcSet="/images/optimized/phone-frame-244.webp 244w, /images/optimized/phone-frame-487.webp 487w"
                sizes="260px"
                className="relative z-30 w-full h-full object-contain pointer-events-none drop-shadow-2xl"
              />
            </div>

            {/* Right Looping Floating Widgets */}
            <div className="pl-2 space-y-4 max-w-sm">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={chapter.id + "-right"}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className="space-y-4"
                >
                  {/* Card A: Perpetual Float Loop */}
                  <motion.div
                    animate={{ y: [-8, 8, -8], rotate: [-0.8, 0.8, -0.8] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <FloatingCardA card={chapter.cardA} />
                  </motion.div>

                  {/* Card B: Offset Perpetual Float Loop */}
                  <motion.div
                    animate={{ y: [6, -7, 6], rotate: [0.6, -0.6, 0.6] }}
                    transition={{
                      duration: 5.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.4,
                    }}
                  >
                    <FloatingCardB card={chapter.cardB} onCtaClick={() => openDownloadModal()} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* TABLET (768px–1023px): 2-Column Stage */}
          <div className="hidden md:grid lg:hidden md:grid-cols-[1.05fr_0.95fr] items-center justify-center gap-6 px-2 w-full">
            <div className="relative mx-auto h-[66dvh] aspect-[9/19.5] shrink-0 select-none">
              <PhoneScreenStack smoothProgress={smoothProgress} />
              <img
                src="/images/showcase/phone-frame.png"
                alt=""
                width="487"
                height="997"
                loading="lazy"
                srcSet="/images/optimized/phone-frame-244.webp 244w, /images/optimized/phone-frame-487.webp 487w"
                sizes="260px"
                className="relative z-30 w-full h-full object-contain pointer-events-none drop-shadow-xl"
              />
            </div>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={chapter.id + "-tablet"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-extrabold uppercase tracking-widest text-indigo-700">
                  {chapter.badge}
                </span>
                <h2 className="text-2xl font-black text-slate-900 leading-tight">{chapter.headline}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{chapter.copy}</p>
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FloatingCardA card={chapter.cardA} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* MOBILE (<768px): Pinned Vertical Split Stage */}
          <div className="flex md:hidden flex-col items-center justify-center gap-3 h-full py-2 overflow-hidden">
            <div className="flex-1 min-h-0 w-full flex items-center justify-center">
              <div className="relative h-full max-h-[56dvh] aspect-[9/19.5] shrink-0 select-none">
                <PhoneScreenStack smoothProgress={smoothProgress} />
                <img
                  src="/images/showcase/phone-frame.png"
                  alt=""
                  width="487"
                  height="997"
                  loading="lazy"
                  srcSet="/images/optimized/phone-frame-244.webp 244w, /images/optimized/phone-frame-487.webp 487w"
                  sizes="260px"
                  className="relative z-30 w-full h-full object-contain pointer-events-none drop-shadow-xl"
                />
                {/* Compact Floating Looping Pill */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -right-3 z-40 px-3 py-1 rounded-full bg-slate-900/95 text-white text-[10px] font-bold shadow-lg border border-white/15 whitespace-nowrap"
                >
                  {chapter.cardA.title}
                </motion.div>
              </div>
            </div>

            <div className="shrink-0 w-full">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={chapter.id + "-mobile"}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="w-full bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-3.5 shadow-lg space-y-1.5"
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 block">
                    {chapter.badge}
                  </span>
                  <h2 className="text-base font-black text-slate-900 leading-snug">{chapter.headline}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{chapter.copy}</p>
                  <div className="flex items-center gap-1.5 pt-1">
                    {CHAPTERS.map((c, i) => (
                      <span
                        key={c.id}
                        className={`h-1.5 rounded-full transition-all ${
                          i === activeIndex ? "w-5 bg-indigo-600" : "w-1.5 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneScreenStack({ smoothProgress }: { smoothProgress: MotionValue<number> }) {
  return (
    <div
      className="z-10 bg-transparent"
      style={{
        position: "absolute",
        top: "3.2%",
        bottom: "3.2%",
        left: "5.4%",
        right: "5.4%",
        borderRadius: "13% / 6.5%",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      {CHAPTERS.map((chap, idx) => (
        <PhoneScreenLayer
          key={chap.id}
          src={chap.screen}
          alt={
            [
              "Partner app introduction for local service centres",
              "How partners collect fees and keep their margin",
              "Partner services and commission overview",
              "Finsocap partner sign-in screen",
            ][idx] || chap.headline
          }
          index={idx}
          total={CHAPTERS.length}
          smoothProgress={smoothProgress}
        />
      ))}
    </div>
  );
}

function PhoneScreenLayer({
  src,
  alt,
  index,
  total,
  smoothProgress,
}: {
  src: string;
  alt: string;
  index: number;
  total: number;
  smoothProgress: MotionValue<number>;
}) {
  const step = 1 / total;
  const start = index * step;
  const end = (index + 1) * step;
  const overlap = step * 0.25;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const inputRange = isFirst
    ? [0, end - overlap, end]
    : isLast
      ? [start - overlap, start, 1]
      : [start - overlap, start, end - overlap, end];

  const opacity = useTransform(
    smoothProgress,
    inputRange,
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0],
  );

  const y = useTransform(
    smoothProgress,
    inputRange,
    isFirst ? [0, 0, -18] : isLast ? [22, 0, 0] : [22, 0, 0, -18],
  );

  const scale = useTransform(
    smoothProgress,
    inputRange,
    isFirst ? [1, 1, 0.96] : isLast ? [1.03, 1, 1] : [1.03, 1, 1, 0.96],
  );

  // Illustrate authenticated screens without publishing customer records or account balances.
  if (!src.startsWith("/")) {
    const rows = [
      ["Service applications", "Client portfolio", "Payment history", "Partner support"],
      ["GST registration", "Income tax returns", "Accounting", "Business registration"],
      ["Request received", "Under review", "In progress", "Completed"],
      ["Monthly activity", "Service requests", "Client relationships", "Payment summary"],
    ][index - 4];
    return (
      <motion.div
        aria-hidden="true"
        style={{ opacity, y, scale }}
        className="absolute inset-0 bg-slate-50 pt-[21%] px-[6%] text-slate-900"
      >
        <div className="text-[9px] font-bold uppercase tracking-wider text-teal-700">Finsocap · Example</div>
        <p className="my-2 text-base font-black leading-tight">{src}</p>
        <div className="bg-gradient-to-br from-blue-950 to-indigo-600 p-3 rounded-xl text-white text-xs font-bold">
          {alt}
          <div className="flex gap-1 mt-4">
            {rows.map((v, i) => (
              <span
                key={v}
                className={i < 3 ? "bg-teal-300 h-1 flex-1 rounded" : "bg-white/30 flex-1 rounded"}
              />
            ))}
          </div>
        </div>
        {rows.map((row, i) => (
          <div
            key={row}
            className="flex items-center gap-2 my-2 bg-white border border-slate-100 rounded-lg p-2 text-[10px] font-semibold"
          >
            <span className="rounded-lg p-1.5 bg-blue-50 text-blue-700">0{i + 1}</span>
            {row}
          </div>
        ))}
      </motion.div>
    );
  }
  return (
    <motion.img
      src={src}
      alt={alt}
      width="473"
      height="1024"
      loading="lazy"
      decoding="async"
      srcSet={[240, 473]
        .map(
          (w) =>
            "/images/optimized/partner-" + src.split("/").pop()!.split(".")[0] + "-" + w + ".webp " + w + "w",
        )
        .join(", ")}
      sizes="245px"
      style={{
        opacity,
        y,
        scale,
        willChange: "transform, opacity",
        transform: "translateZ(0)",
      }}
      className="absolute inset-0 w-full h-full object-fill scale-[0.97] pointer-events-none"
    />
  );
}

function FloatingCardA({ card }: { card: ChapterData["cardA"] }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xl p-5 space-y-2.5">
      {card.shimmer && (
        <motion.div
          animate={{ x: ["-120%", "220%"] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] pointer-events-none"
        />
      )}

      <div className="flex items-start gap-3 relative z-10">
        {card.icon === "link" && (
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Link2 className="w-4 h-4 animate-pulse" />
          </div>
        )}
        {card.icon === "trend" && (
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
        )}
        {card.icon === "sparkle" && (
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
        )}
        {card.icon === "shield" && (
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 animate-pulse" />
          </div>
        )}
        {card.icon === "wallet" && (
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Wallet className="w-4 h-4" />
          </div>
        )}
        {card.icon === "check" && (
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        )}
        {card.icon === "progress" && (
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        )}
        {card.icon === "volume" && (
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
        )}

        <div className="flex-1">
          <p className="text-sm font-black text-slate-900">{card.title}</p>
          {card.subtitle && <p className="text-xs text-slate-500 mt-0.5">{card.subtitle}</p>}
        </div>
      </div>

      {card.icon === "progress" && (
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <motion.div
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2, ease: "easeOut" }}
            className="h-full bg-emerald-500 rounded-full"
          />
        </div>
      )}
    </div>
  );
}

function FloatingCardB({ card, onCtaClick }: { card: ChapterData["cardB"]; onCtaClick: () => void }) {
  if (card.isCta) {
    return (
      <button
        type="button"
        onClick={onCtaClick}
        className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <span>{card.title}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-md px-4 py-3 flex items-center gap-3">
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
      <div>
        <p className="text-xs font-extrabold text-slate-900">{card.title}</p>
        {card.subtitle && <p className="text-[11px] text-slate-500">{card.subtitle}</p>}
      </div>
      {card.title.includes("SLA") && <Clock className="w-4 h-4 text-indigo-500 ml-auto shrink-0" />}
      {card.title.includes("Relationship") && (
        <UserCheck className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />
      )}
    </div>
  );
}
