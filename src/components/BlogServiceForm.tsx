import { useContext, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, PhoneCall, Sparkles } from "lucide-react";
import { Catalogue, type PublicService } from "../services/api";

const STOP = new Set([
  "in", "of", "for", "and", "the", "to", "a", "an", "with", "on", "by", "or",
  "from", "at", "is", "are", "how", "what", "why", "your", "help", "guide",
  "india", "finsocap", "documents", "report", "trends", "data", "key", "new",
]);

function detectRelatedService(
  services: PublicService[],
  title: string,
  category: string,
  summary: string
): PublicService | null {
  if (!services.length) return null;
  const hay = `${title} ${category} ${summary}`.toLowerCase();
  const tokens = hay
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t));

  let best: PublicService | null = null;
  let bestScore = 0;

  for (const s of services) {
    const name = (s.name || "").toLowerCase();
    const cat = (s.category || "").toLowerCase();
    let score = 0;
    if (hay.includes(name) && name.length > 3) score += 12;
    for (const t of tokens) {
      if (name.includes(t)) score += 3;
      else if (cat.includes(t)) score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return bestScore >= 3 ? best : null;
}

export default function BlogServiceForm({
  title,
  category,
  summary,
}: {
  title: string;
  category: string;
  summary: string;
}) {
  const services = useContext(Catalogue);
  const matched = useMemo(
    () => detectRelatedService(services, title, category, summary),
    [services, title, category, summary]
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const serviceLabel = matched?.name || `${category || "Tax & Compliance"} Consultation`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          serviceName: serviceLabel,
          source: `Blog Sidebar: ${title.slice(0, 80)}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || "Could not submit request.");
      setSent(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-blue-200/80 p-6 shadow-sm space-y-4">
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
          <Sparkles className="w-3 h-3" /> Related Service
        </span>
        <h3 className="text-base font-black text-slate-900 leading-snug">{serviceLabel}</h3>
        {matched?.startingClientPrice ? (
          <p className="text-xs text-slate-500">
            Starts at <strong className="text-slate-900">₹{matched.startingClientPrice}</strong>
            {matched.processingTime ? ` · ${matched.processingTime}` : ""}
          </p>
        ) : (
          <p className="text-xs text-slate-500">Get expert CA/CS assistance from Finsocap.</p>
        )}
      </div>

      {sent ? (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" /> Callback Requested!
          </div>
          <p>Our specialist will contact you shortly regarding {serviceLabel}.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          {error && <div className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2.5">{error}</div>}
          <input
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
          />
          <input
            type="tel"
            required
            placeholder="Mobile number (10 digits)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={sending}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0f172a] hover:bg-blue-700 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition cursor-pointer disabled:opacity-50"
          >
            <PhoneCall className="w-4 h-4" />
            {sending ? "Submitting…" : "Get Free Callback"}
          </button>
        </form>
      )}

      {matched?.path && (
        <Link
          to={matched.path}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 pt-1"
        >
          View full service details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}
