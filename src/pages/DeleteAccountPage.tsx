import { useState } from "react";
import { CheckCircle2, Trash2 } from "lucide-react";

export default function DeleteAccountPage() {
  const [identifier, setIdentifier] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "ACCOUNT_DELETION", identifier, reason }),
      });
      if (!res.ok || !(await res.json()).ok) throw Error();
      setSubmitted(true);
    } catch {
      setError("Request could not be sent. Contact support@finsocap.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 space-y-8 shadow-xs">
        <div className="space-y-2 border-b border-slate-100 pb-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
            Account &amp; Data Deletion
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Delete Your Finsocap Account</h1>
          <p className="text-xs text-slate-500">Finsocap Enterprise | Support: support@finsocap.com</p>
        </div>

        <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">1. How to Request Account Deletion</h2>
            <p>
              You can delete your Finsocap Partner account directly inside the{" "}
              <strong>Finsocap Partner Android App</strong> (Profile → Account Settings → Delete Account) or
              submit a deletion request using the web form below. Requests are processed within{" "}
              <strong>7 working days</strong> after identity verification.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-slate-900">2. Data Deleted vs. Data Retained</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Permanently Deleted:</strong> Your Partner login credentials, profile details, saved
                preferences, and active session tokens.
              </li>
              <li>
                <strong>Retained for Statutory Compliance:</strong> Completed tax/GST/MCA order invoices and
                settlement records required under Indian law (Income Tax Act / GST regulations) are retained
                securely for the mandatory statutory period before automated purging.
              </li>
            </ul>
          </section>

          <section className="pt-2">
            {submitted ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h2 className="text-lg font-black text-slate-900">Deletion Request Submitted</h2>
                <p className="text-xs text-slate-600">
                  We have received your request for <strong>{identifier}</strong>. Our support team at{" "}
                  <strong>support@finsocap.com</strong> will verify and complete the deletion within 7 working
                  days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4"
              >
                <h2 className="text-base font-black text-slate-900">Submit Web Deletion Request</h2>
                <div>
                  <label htmlFor="field-identifier" className="block text-xs font-bold text-slate-700 mb-1">
                    Registered Mobile Number or Email *
                  </label>
                  <input
                    id="field-identifier"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. +91 98XXXXXXXX or partner@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="field-reason" className="block text-xs font-bold text-slate-700 mb-1">
                    Reason for Deletion (Optional)
                  </label>
                  <textarea
                    id="field-reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Optional feedback..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                {error && <p role="alert">{error}</p>}
                <button
                  disabled={sending}
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Request Account Deletion
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
