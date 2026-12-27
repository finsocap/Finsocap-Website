import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronUp, ChevronDown, Download, Smartphone } from "lucide-react";
import { trackEvent } from "../utils/analytics";

const PARTNER_APP_URL =
  import.meta.env.VITE_PARTNER_APP_URL ||
  "https://github.com/finsocap/Finsocap-Website/releases/download/v1.0.1/Finsocap.2.0.apk";

export default function BottomAppDock() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pointer-events-none flex flex-col items-center">
      {/* Ambient Indigo-Teal Gradient Glow Behind Notch */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] sm:w-[440px] h-20 sm:h-24 rounded-t-full pointer-events-none blur-2xl -z-10"
        style={{
          background: "radial-gradient(ellipse at center bottom, #14B8A6 0%, #4F46E5 45%, transparent 75%)",
        }}
      />

      {/* Connected Notch + Bottom Strip moving together as one piece */}
      <motion.div
        animate={expanded ? { y: 0 } : { y: [0, -4, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-auto w-full flex flex-col items-center -mb-1.5"
      >
        {/* Center Notch Toggle Button with Concave Curved Wings */}
        <div className="flex items-end justify-center drop-shadow-[0_-10px_24px_rgba(79,70,229,0.5)]">
          {/* Left Concave Curve */}
          <svg viewBox="0 0 20 20" className="w-5 h-5 text-[#172554] fill-current shrink-0">
            <path d="M20 0 L20 20 L0 20 C11 20 20 11 20 0 Z" />
          </svg>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3 rounded-t-2xl bg-gradient-to-r from-[#172554] via-[#1e3a8a] to-[#0d9488] text-white text-xs sm:text-base font-extrabold whitespace-nowrap cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-teal-200" />
            <span>Download Finsocap App</span>
            {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>

          {/* Right Concave Curve */}
          <svg viewBox="0 0 20 20" className="w-5 h-5 text-[#0d9488] fill-current shrink-0">
            <path d="M0 0 L0 20 L20 20 C9 20 0 11 0 0 Z" />
          </svg>
        </div>

        {/* Bottom Accent Strip (stays attached to notch) */}
        {!expanded && (
          <div className="w-full h-3.5 bg-gradient-to-r from-[#172554] via-[#4F46E5] to-[#14B8A6] shadow-[0_-6px_24px_rgba(79,70,229,0.45)]" />
        )}
      </motion.div>

      {/* Expanded White Drawer */}
      {expanded && (
        <div className="pointer-events-auto relative overflow-hidden w-full bg-white shadow-[0_-16px_45px_rgba(15,23,42,0.18)]">
          <div className="w-full h-1.5 bg-gradient-to-r from-[#172554] via-[#4F46E5] to-[#14B8A6]" />
          {/* Left Brand Indigo Motion Blur */}
          <motion.div
            animate={{ x: [0, 24, 0], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-10 top-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-[260px] rounded-full blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #4F46E5 0%, #2563EB 40%, transparent 72%)" }}
          />
          {/* Right Brand Teal Motion Blur */}
          <motion.div
            animate={{ x: [0, -24, 0], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute -right-10 top-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-[260px] rounded-full blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #14B8A6 0%, #10B981 40%, transparent 72%)" }}
          />
          <div className="relative z-10 px-4 py-6 sm:py-8">
            <div className="max-w-xl mx-auto text-center space-y-3">
              <Link to="/" onClick={() => setExpanded(false)} className="inline-block">
                <img
                  src="/images/Finsocap_logo.png"
                  width="2160"
                  height="546"
                  srcSet="/images/optimized/finsocap-180.webp 180w, /images/optimized/finsocap-360.webp 360w, /images/optimized/finsocap-540.webp 540w"
                  sizes="150px"
                  alt="Finsocap"
                  className="h-8 w-auto mx-auto object-contain"
                />
              </Link>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                Offer 100+ Financial, Tax &amp; Legal Services
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#4F46E5] font-extrabold">
                  Fast &amp; Profitable for Partners
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Official Finsocap Partner Android App — Keep your commission upfront &amp; track filings live.
              </p>
              <div className="pt-2">
                <a
                  href={PARTNER_APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("file_download", {
                      file_name: "finsocap_partner_apk",
                      cta_location: "bottom_app_dock",
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
                >
                  <Download className="w-4 h-4 text-[#10B981]" />
                  <span>Download Android App</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
