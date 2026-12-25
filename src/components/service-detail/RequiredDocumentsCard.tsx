import { useState } from "react";
import {
  Building2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  FileText,
  KeyRound,
  Landmark,
  Mail,
  Receipt,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

function parseDocuments(raw?: string[]): string[] {
  if (!raw || raw.length === 0) return [];
  const items: string[] = [];
  for (const entry of raw) {
    const text = String(entry || "").trim();
    if (!text) continue;
    // Split numbered lists like "1. Foo, 2. Bar, 3. Baz" without breaking normal commas
    if (/(?:^|\s)1\.\s+/.test(text) && /\s2\.\s+/.test(text)) {
      const parts = text
        .split(/(?:,\s*|\n+)(?=\d+\.\s+)/)
        .map((p) => p.replace(/^\d+\.\s*/, "").replace(/\.$/, "").trim())
        .filter(Boolean);
      items.push(...parts);
    } else if (text.includes("\n")) {
      items.push(
        ...text
          .split(/\n+/)
          .map((p) => p.replace(/^\d+\.\s*/, "").trim())
          .filter(Boolean)
      );
    } else {
      items.push(text.replace(/^\d+\.\s*/, "").trim());
    }
  }
  return items;
}

function getDocumentIcon(docName: string) {
  const lower = docName.toLowerCase();
  if (lower.includes("pan") || lower.includes("aadhaar") || lower.includes("identity")) {
    return CreditCard;
  }
  if (lower.includes("login") || lower.includes("portal") || lower.includes("password")) {
    return KeyRound;
  }
  if (lower.includes("mobile") || lower.includes("otp") || lower.includes("phone")) {
    return Smartphone;
  }
  if (lower.includes("email") || lower.includes("mail")) {
    return Mail;
  }
  if (lower.includes("bank") || lower.includes("statement") || lower.includes("cancelled")) {
    return Landmark;
  }
  if (lower.includes("sales") || lower.includes("receipt") || lower.includes("invoice")) {
    return Receipt;
  }
  if (lower.includes("shop") || lower.includes("business") || lower.includes("address") || lower.includes("property")) {
    return Building2;
  }
  return FileText;
}

export default function RequiredDocumentsCard({
  requiredDocuments,
}: {
  requiredDocuments?: string[];
}) {
  const [expanded, setExpanded] = useState(false);
  const docs = parseDocuments(requiredDocuments);
  const displayDocs = expanded || docs.length <= 5 ? docs : docs.slice(0, 5);
  const remainingCount = docs.length - 5;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between">
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Required Documents</h2>
          </div>
          {docs.length > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold shrink-0">
              {docs.length} {docs.length === 1 ? "item" : "items"}
            </span>
          )}
        </div>

        {docs.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {displayDocs.map((doc, idx) => {
              const Icon = getDocumentIcon(doc);
              return (
                <div
                  key={`${doc}-${idx}`}
                  className="py-3 first:pt-1 last:pb-1 flex items-center gap-3.5 rounded-lg hover:bg-slate-50/80 px-1.5 -mx-1.5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800 leading-snug">{doc}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-slate-600 py-2">
            Standard KYC (PAN, Aadhaar) and basic business details—our team will guide you with
            the exact checklist after your request.
          </p>
        )}

        {docs.length > 5 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <span>{expanded ? "Show Fewer Documents" : `View All Documents (+${remainingCount})`}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50/80 border-t border-blue-100 px-5 sm:px-6 py-3 flex items-center gap-2 text-xs font-semibold text-blue-800">
        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
        <span>Share documents &amp; OTP only with our verified FinSoCap team.</span>
      </div>
    </div>
  );
}

