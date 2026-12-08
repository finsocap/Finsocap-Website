import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

export default function Footer() {
  const { openDownloadModal } = useAppModal();

  return (
    <footer className="mt-auto bg-[#0f172a] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand & Contact */}
        <div className="space-y-4 lg:col-span-4">
          <img src="/images/white_logo.png" alt="FinSoCap" className="h-9 w-auto object-contain" />
          <p className="text-xs text-slate-400 leading-relaxed">
            FinSoCap is India&apos;s B2B2C financial, tax, and compliance partner network. We empower
            local entrepreneurs, CSC operators, and consultants to deliver 100+ corporate-grade
            services with upfront partner margins.
          </p>
          <div className="space-y-2 text-xs text-slate-400 pt-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP 201005</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <a href="mailto:info@finsocap.com" className="hover:text-white transition-colors">
                info@finsocap.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <a href="tel:+919873207632" className="hover:text-white transition-colors">
                +91 98732 07632
              </a>
            </div>
          </div>
        </div>

        {/* Service Categories */}
        <div className="space-y-3 lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Services</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Taxation &amp; GST
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Company Incorporation
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Government Licences
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Corporate Compliance
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Legal */}
        <div className="space-y-3 lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">Company</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/delete-account" className="hover:text-white transition-colors">
                Delete Account
              </Link>
            </li>
          </ul>
        </div>

        {/* Partner App Download Card */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl bg-slate-800/70 border border-slate-700/80 p-5 space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 block">
              FinSoCap Partner App
            </span>
            <h4 className="text-sm font-black text-white">
              Start Your Financial &amp; Compliance Kendra
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Register in 5 minutes, submit client documents, and track all 100+ services live on
              Android.
            </p>
            <button
              type="button"
              onClick={() => openDownloadModal()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download Android App</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 text-center text-xs text-slate-500">
        © 2026 FinSoCap Enterprise. All rights reserved.
      </div>
    </footer>
  );
}
