import { GitBranch } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Submit your request",
    desc: "Enter your contact details and service requirements.",
  },
  {
    step: "02",
    title: "Speak with an expert",
    desc: "Our team will confirm your requirements.",
  },
  {
    step: "03",
    title: "Share documents and confirm fees",
    desc: "Review the charges and provide the required documents.",
  },
  {
    step: "04",
    title: "Receive your results",
    desc: "Our experts complete the service and share the result.",
  },
];

export default function ServiceProcessTimeline() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0">
          <GitBranch className="w-4 h-4" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">How It Works</h2>
      </div>

      <div className="relative space-y-4">
        {STEPS.map((item, idx) => {
          const isLast = idx === STEPS.length - 1;
          return (
            <div key={item.step} className="relative flex items-start gap-3.5">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-8 bottom-[-16px] w-px bg-teal-200"
                />
              )}
              <span className="relative z-10 w-8 h-8 rounded-full bg-teal-50 border border-teal-200 text-[#0d9488] text-xs font-extrabold flex items-center justify-center shrink-0">
                {item.step}
              </span>
              <div className="pt-0.5">
                <p className="text-sm font-bold text-slate-900 leading-snug">{item.title}</p>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

