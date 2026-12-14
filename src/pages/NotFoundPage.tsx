import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#070B1A] text-white py-24 lg:py-32 px-4">
      {/* Subtle Ambient Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full pointer-events-none blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle, #4F46E5 0%, #14B8A6 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-extrabold uppercase tracking-widest text-[#14B8A6]">
          Error 404 • Page Not Found
        </span>

        <div className="text-6xl sm:text-7xl font-black tracking-tight bg-gradient-to-r from-white via-[#818CF8] to-[#14B8A6] bg-clip-text text-transparent">
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          We couldn&apos;t find that page
        </h1>

        <p className="text-sm sm:text-base text-[#94A3B8] max-w-md mx-auto leading-relaxed">
          The URL you requested does not exist, may have been moved, or is no longer available.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-xs sm:text-sm font-extrabold transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <Compass className="w-4 h-4 text-[#14B8A6]" />
            Explore Services
          </Link>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-xs text-[#94A3B8]">
          <Link to="/about" className="hover:text-white transition-colors inline-flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> About Us
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact Support
          </Link>
          <Link to="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </section>
  );
}
