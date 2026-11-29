export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 space-y-8">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500">Last Updated: 2026 | FinSoCap Enterprise</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">1. Information We Collect</h2>
            <p>
              FinSoCap collects partner onboarding details (name, mobile number, email, PAN,
              Aadhaar, and business proof) as well as client compliance documents uploaded by
              partners through the FinSoCap Partner Android App solely for executing requested
              tax, legal, and licensing filings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">2. How We Use Your Data</h2>
            <p>
              Collected information is used strictly to verify partner KYC, process government
              registrations and tax filings, provide real-time order status updates, and deliver
              official certificates. We do not sell or rent partner or client data to third-party
              marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">3. Data Security &amp; Encryption</h2>
            <p>
              All documents uploaded via the FinSoCap Partner App are transmitted over encrypted
              HTTPS/TLS channels and stored securely with restricted access limited to authorized
              compliance specialists.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">4. Contact Us</h2>
            <p>
              For privacy-related questions or data deletion requests, contact us at{" "}
              <a href="mailto:info@finsocap.com" className="text-blue-600 font-semibold underline">
                info@finsocap.com
              </a>{" "}
              or write to 717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP 201005.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
