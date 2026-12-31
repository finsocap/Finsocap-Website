import { useState, useEffect } from "react";
import { setAnalyticsConsent } from "../utils/analytics";
import { useServices } from "../services/api";
import { articles } from "../content/articles";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { useAppModal } from "../context/AppModalContext";

export default function Footer() {
  const services = useServices();
  const [analytics, setAnalytics] = useState(false);
  useEffect(() => setAnalytics(window.finsocapAnalyticsConsent === true), []);
  const { openDownloadModal } = useAppModal();

  return (
    <footer className="mt-auto bg-[#0f172a] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand & Contact */}
        <div className="space-y-4 lg:col-span-4">
          <img
            src="/images/white_logo.png"
            width="1450"
            height="360"
            loading="lazy"
            srcSet="/images/optimized/finsocap-white-180.webp 180w, /images/optimized/finsocap-white-360.webp 360w, /images/optimized/finsocap-white-540.webp 540w"
            sizes="155px"
            alt="Finsocap"
            className="h-9 w-auto object-contain"
          />
          <p data-nosnippet className="text-xs text-slate-400 leading-relaxed">
            Finsocap is an Indian financial, taxation, legal and business compliance platform serving
            individuals, businesses and local service partners across India.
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
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-white">Services</h2>
          <ul className="space-y-2 text-xs text-slate-400">
            {Array.from(new Map(services.map((s) => [s.categoryPath, s.category])))
              .slice(0, 5)
              .map(([path, name]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-white">
                    {name}
                  </Link>
                </li>
              ))}
            {articles.length > 0 && (
              <li>
                <Link to="/resources">Service guides</Link>
              </li>
            )}
          </ul>
        </div>

        {/* Company & Legal */}
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-white">Company</h2>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <Link to="/services" className="hover:text-white transition-colors">
                Our Services
              </Link>
            </li>
            <li>
              <Link to="/become-a-partner" className="hover:text-white transition-colors">
                Become a Partner
              </Link>
            </li>
            <li>
              <Link to="/partner-login" className="hover:text-white transition-colors">
                Partner Login
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/blogs" className="hover:text-white transition-colors">
                Blogs &amp; Resources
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
              Finsocap Partner App
            </span>
            <h2 className="text-sm font-black text-white">Start Your Financial &amp; Compliance Kendra</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Register online, submit client documents, and track service requests on Android.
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

      <div className="border-t border-slate-800/80 pt-4 pb-16 text-center text-xs text-slate-400">
        <label className="mb-3 flex justify-center items-center gap-2 text-slate-300">
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => {
              setAnalytics(e.target.checked);
              setAnalyticsConsent(e.target.checked);
            }}
          />
          Allow Google Analytics cookies to measure visits and enquiries
        </label>
        © 2026 Finsocap Enterprise. All rights reserved.
      </div>
    </footer>
  );
}
