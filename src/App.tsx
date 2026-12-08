import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppModalProvider } from "./context/AppModalContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DownloadAppModal from "./components/DownloadAppModal";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import DeleteAccountPage from "./pages/DeleteAccountPage";

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "FinSoCap — India's B2B2C Financial, Tax & Compliance Partner Network",
    description:
      "Launch your own Financial & Compliance Kendra with FinSoCap. Offer 100+ GST, ITR, FSSAI, MSME & Company Incorporation services and keep your commission upfront.",
  },
  "/about": {
    title: "About Us — FinSoCap B2B2C Partner Ecosystem",
    description:
      "Learn how FinSoCap empowers local entrepreneurs, CSC operators, and tax consultants across India with end-to-end CA, CS & legal backend execution.",
  },
  "/services": {
    title: "100+ Tax, GST, Licence & Incorporation Services — FinSoCap",
    description:
      "Browse FinSoCap's live catalog of GST, ITR, FSSAI, MSME, Trademark, and Company Incorporation services for partners.",
  },
  "/contact": {
    title: "Contact Us — FinSoCap Partner Support",
    description:
      "Get in touch with FinSoCap Enterprise for partner onboarding, support, or business inquiries at support@finsocap.com or +91 98732 07632.",
  },
  "/privacy-policy": {
    title: "Privacy Policy — FinSoCap Enterprise",
    description:
      "Read FinSoCap's Privacy Policy covering Partner KYC, client compliance documents, data security, and DPDP Act compliance.",
  },
  "/terms": {
    title: "Terms & Conditions — FinSoCap Enterprise",
    description:
      "Review FinSoCap's Partner Terms & Conditions, upfront margin model, and service facilitation guidelines.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions — FinSoCap Enterprise",
    description:
      "Review FinSoCap's Partner Terms & Conditions, upfront margin model, and service facilitation guidelines.",
  },
  "/delete-account": {
    title: "Delete Account — FinSoCap Partner App",
    description:
      "Request deletion of your FinSoCap Partner account and personal data.",
  },
};

function ScrollToTopAndSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_META[pathname] || ROUTE_META["/"];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", `https://www.finsocap.com${pathname}`);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppModalProvider>
        <ScrollToTopAndSeo />
        <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsConditionsPage />} />
              <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
              <Route path="/delete-account" element={<DeleteAccountPage />} />
            </Routes>
          </main>
          <Footer />
          <DownloadAppModal />
        </div>
      </AppModalProvider>
    </BrowserRouter>
  );
}

