import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, FileText } from "lucide-react";
import { PublicService } from "../../services/api";

export default function RelatedServicesSection({
  category,
  categoryPath,
  services,
}: {
  category: string;
  categoryPath: string;
  services: PublicService[];
}) {
  if (!services || services.length === 0) return null;

  const cleanCategory = category.replace(/\s+services$/i, "");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">Related {cleanCategory} Services</h2>
        <Link
          to={categoryPath}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0"
        >
          <span>View all {cleanCategory} services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex overflow-x-auto sm:grid sm:grid-cols-3 gap-4 pb-2 sm:pb-0">
        {services.map((rel) => (
          <Link
            key={rel.id}
            to={rel.path}
            className="min-w-[260px] sm:min-w-0 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 hover:border-blue-400 hover:shadow-md transition-all flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 line-clamp-3">{rel.name}</p>
                <p className="text-xs text-slate-500 truncate">{rel.processingTime || rel.category}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
