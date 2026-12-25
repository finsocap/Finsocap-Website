import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { trackPageView } from "./utils/analytics";
import { AppModalProvider } from "./context/AppModalContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DownloadAppModal from "./components/DownloadAppModal";
import BottomAppDock from "./components/BottomAppDock";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import DeleteAccountPage from "./pages/DeleteAccountPage";
import NotFoundPage from "./pages/NotFoundPage";

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Finsocap | Financial, Tax & Legal Services for Partners",
    description:
      "Offer 100+ financial, tax and legal services with Finsocap. Grow your business with expert support for GST, ITR, registrations and compliance.",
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
    const meta = ROUTE_META[pathname];
    const isKnown = Boolean(meta);
    const title = meta?.title || "Page Not Found — FinSoCap";
    const description =
      meta?.description || "The requested page could not be found on FinSoCap.";

    document.title = title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", description);

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) robotsEl.setAttribute("content", isKnown ? "index, follow" : "noindex, nofollow");

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl && isKnown) {
      canonicalEl.setAttribute("href", `https://www.finsocap.com${pathname}`);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && isKnown) ogUrl.setAttribute("content", `https://www.finsocap.com${pathname}`);

    if (isKnown) {
      trackPageView(pathname, title);
    }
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
              <Route path="/services/:categorySlug/:serviceSlug" element={<ServiceDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsConditionsPage />} />
              <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
              <Route path="/delete-account" element={<DeleteAccountPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <DownloadAppModal />
          <BottomAppDock />
        </div>
      </AppModalProvider>
    </BrowserRouter>
  );
}

