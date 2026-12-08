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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppModalProvider>
        <ScrollToTop />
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

