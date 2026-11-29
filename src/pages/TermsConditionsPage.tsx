export default function TermsConditionsPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 space-y-8">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500">Last Updated: 2026 | FinSoCap Enterprise</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">1. Partner Relationship</h2>
            <p>
              FinSoCap operates a B2B2C partner network. Independent partners onboarded via the
              FinSoCap Partner Android App act as authorized local facilitators who collect client
              service fees, retain their upfront partner margin, and remit the net settlement fee to
              FinSoCap for backend execution.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              2. Document Accuracy &amp; Turnaround Times
            </h2>
            <p>
              Partners are responsible for ensuring that client KYC and supporting documents
              uploaded to the app are genuine and legible. Estimated turnaround times depend on
              government portal processing and timely submission of required clarifications.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">3. App-Only Onboarding</h2>
            <p>
              All partner registrations, order submissions, and certificate downloads are conducted
              exclusively through the official FinSoCap Partner Android App.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">4. Governing Law</h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in Ghaziabad, Uttar
              Pradesh. For inquiries, contact{" "}
              <a href="mailto:info@finsocap.com" className="text-blue-600 font-semibold underline">
                info@finsocap.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
