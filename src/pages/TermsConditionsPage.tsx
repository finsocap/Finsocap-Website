export default function TermsConditionsPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 space-y-8 shadow-xs">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500">
            Effective Date: January 1, 2026 | FinSoCap Enterprise (India)
          </p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing <strong>finsocap.com</strong>, downloading the{" "}
              <strong>FinSoCap Partner Android App</strong>, or registering as a FinSoCap Partner,
              you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do
              not use our platform or services.
            </p>
            <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
              <strong>Non-Government Affiliation Notice:</strong> FinSoCap Enterprise is a private
              B2B2C technology and compliance facilitation platform and is <strong>not</strong>{" "}
              affiliated with, endorsed by, or representing any Indian government department or
              authority.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              2. B2B2C Partner Relationship &amp; Money Flow
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                FinSoCap operates a B2B2C partner ecosystem. Independent Partners onboarded via the
                FinSoCap Partner Android App act as authorized local facilitators—not employees or
                legal agents of FinSoCap.
              </li>
              <li>
                <strong>Upfront Margin Model:</strong> Partners collect 100% of the service fee
                directly from their walk-in clients, retain their partner margin upfront, and pay
                only the net wholesale service fee to FinSoCap via UPI QR or approved payment
                methods to unlock final processing/certificates.
              </li>
              <li>
                Partners are solely responsible for their own local tax obligations (including GST
                or income tax on their retained commission, where applicable).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              3. Partner KYC &amp; Account Eligibility
            </h2>
            <p>
              To become a Partner, you must be at least 18 years old and provide accurate PAN,
              Aadhaar, and business/shop details. FinSoCap reserves the right to approve, suspend,
              or reject any Partner application if submitted documents are incomplete, forged, or
              non-compliant.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              4. Document Accuracy &amp; Turnaround Times (SLA)
            </h2>
            <p>
              Partners must verify that all client KYC and supporting documents uploaded to the
              app are genuine, legible, and authorized by the client. Estimated turnaround times
              shown in the app depend on government portal uptime, departmental verification, and
              timely submission of any clarifications requested by authorities.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              5. Cancellation &amp; Refund Policy
            </h2>
            <p>
              Once a net wholesale settlement is paid and government portal filing or specialist
              work has commenced, the fee is non-refundable. If an order cannot be processed due to
              an internal error attributable solely to FinSoCap before filing, the net settlement
              amount will be refunded or credited to the Partner&apos;s account within 5–7 working
              days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">6. Prohibited Conduct</h2>
            <p>
              Partners shall not submit fraudulent client documents, misrepresent government
              affiliation, overcharge beyond agreed/disclosed terms, or attempt to bypass FinSoCap
              platform security. Violation may result in immediate account termination and legal
              action.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              7. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              FinSoCap&apos;s maximum liability for any claim arising out of a service order shall
              not exceed the net wholesale settlement fee received by FinSoCap for that specific
              order. These terms are governed by the laws of India, with exclusive jurisdiction in
              the courts of Ghaziabad, Uttar Pradesh.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">8. Contact Information</h2>
            <p>
              For questions regarding these Terms &amp; Conditions, contact{" "}
              <a href="mailto:info@finsocap.com" className="text-blue-600 font-semibold underline">
                info@finsocap.com
              </a>{" "}
              or +91 98732 07632 (717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP
              201005).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
