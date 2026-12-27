export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 space-y-8 shadow-xs">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500">
            Effective Date: January 1, 2026 | Finsocap Enterprise (India)
          </p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">1. Introduction &amp; Scope</h2>
            <p>
              Finsocap Enterprise (&ldquo;Finsocap&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;) respects the privacy of our B2B2C Franchise Partners, their
              walk-in clients, and visitors to <strong>finsocap.com</strong> and the{" "}
              <strong>Finsocap Partner Android App</strong>. This Privacy Policy explains how we
              collect, use, store, process, and protect personal and business information in
              accordance with the Information Technology Act, 2000 and the Digital Personal Data
              Protection (DPDP) Act, 2023 of India.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Partner Onboarding &amp; KYC Data:</strong> Full name, mobile number,
                email address, date of birth, shop/business name, shop address, PAN card, Aadhaar
                card, and shop/address proof submitted during Partner registration on the Android
                App.
              </li>
              <li>
                <strong>Client Compliance Documents:</strong> PAN, Aadhaar, bank statements,
                incorporation proofs, photographs, and business licences uploaded by Partners on
                behalf of their clients solely for executing requested tax, legal, and licensing
                filings.
              </li>
              <li>
                <strong>Transaction &amp; Settlement Records:</strong> Order IDs, net wholesale
                settlement amounts, UPI QR payment references, and invoice metadata. (Finsocap does
                not store raw UPI PINs or card CVV numbers.)
              </li>
              <li>
                <strong>Device, Camera &amp; Internet Permissions:</strong> The Android App
                requests <strong>Camera</strong> permission solely to capture Partner/Client KYC
                documents and <strong>Internet</strong> permission to sync applications, upload
                files, and download certificates securely.
              </li>
              <li>
                <strong>Device &amp; Usage Telemetry:</strong> App version, device model, IP
                address, and crash logs used strictly to maintain security and app performance.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond to website enquiries using the contact details and service selection you provide.</li>
              <li>With your permission, we use Google Analytics cookies to measure page visits and
                enquiry events. Change this choice in the website footer. We store your preference
                in this browser. Enquiry messages and contact fields are excluded from these events.</li>
              <li>To verify Partner identity and activate your Finsocap Franchise account.</li>
              <li>
                To prepare, verify, and submit government registrations, GST/ITR filings, FSSAI
                licences, and corporate compliance applications on behalf of your clients.
              </li>
              <li>
                To provide real-time milestone tracking, status notifications, and one-tap
                certificate downloads inside the Partner App.
              </li>
              <li>
                To prevent fraud, unauthorized access, and comply with statutory obligations under
                Indian law.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              4. Data Sharing &amp; Confidentiality
            </h2>
            <p>
              We <strong>never sell, rent, or trade</strong> Partner or client data to third-party
              marketers. Information is shared strictly on a need-to-know basis with:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Authorized in-house CA, CS, and legal compliance specialists executing your order.
              </li>
              <li>
                Relevant Indian government portals (GSTN, Income Tax Department, MCA, FSSAI, MSME,
                Trademark Registry) required to complete the requested filing.
              </li>
              <li>
                Payment gateway / UPI settlement providers for processing net wholesale service
                fees.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">
              5. Data Security &amp; Retention
            </h2>
            <p>
              All documents uploaded via the Finsocap Partner App are transmitted over encrypted
              HTTPS/TLS channels and stored in access-controlled cloud storage. We retain records
              only for as long as necessary to fulfill compliance services, resolve disputes, and
              meet statutory record-keeping requirements under Indian tax and corporate laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">6. Your Rights &amp; Data Deletion</h2>
            <p>
              You may request access to, correction of, or deletion of your Partner account data
              (subject to mandatory legal retention) by writing to{" "}
              <a href="mailto:info@finsocap.com" className="text-blue-600 font-semibold underline">
                info@finsocap.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">7. Grievance Officer &amp; Contact</h2>
            <p>
              For any privacy concerns or grievances, please contact our Grievance Officer at:
              <br />
              <strong>Finsocap Enterprise</strong>
              <br />
              717/F-2, Anmol Apartments, Radha Krishna Marg, Ghaziabad, UP 201005
              <br />
              Email:{" "}
              <a href="mailto:support@finsocap.com" className="text-blue-600 font-semibold underline">
                support@finsocap.com
              </a>{" "}
              /{" "}
              <a href="mailto:info@finsocap.com" className="text-blue-600 font-semibold underline">
                info@finsocap.com
              </a>{" "}
              | Phone: +91 98732 07632
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
