import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getCmsPage, type CmsPageResponse, type CmsSection } from "../lib/cms";
import type { Page } from "../seo/pages";
import NotFoundPage from "./NotFoundPage";

function SectionRenderer({ section }: { section: CmsSection }) {
  const { component, props } = section;

  if (component === "rich_text") {
    return (
      <div
        className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600"
        dangerouslySetInnerHTML={{ __html: String(props?.html || "") }}
      />
    );
  }

  if (component === "hero") {
    return (
      <div className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white rounded-2xl p-8 sm:p-12 space-y-4">
        {props?.heading && <h2 className="text-2xl sm:text-4xl font-black">{String(props.heading)}</h2>}
        {props?.subheading && <p className="text-slate-200 max-w-2xl">{String(props.subheading)}</p>}
        {props?.cta?.href && (
          <a
            href={String(props.cta.href)}
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#10B981] text-[#070B1A] font-bold text-sm"
          >
            {String(props.cta.label || "Learn More")}
          </a>
        )}
      </div>
    );
  }

  if (component === "image" && props?.src) {
    return (
      <figure className="my-6">
        <img
          src={String(props.src)}
          alt={String(props.alt || "")}
          className="w-full rounded-2xl object-cover"
          loading="lazy"
        />
        {props?.caption && (
          <figcaption className="text-xs text-slate-500 mt-2 text-center">{String(props.caption)}</figcaption>
        )}
      </figure>
    );
  }

  return null;
}

export default function CmsPage({ page }: { page: Page }) {
  const { pathname } = useLocation();
  const [data, setData] = useState<CmsPageResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getCmsPage(pathname).then((res) => {
      if (!active) return;
      if (res?.redirect?.destination) {
        window.location.replace(res.redirect.destination);
        return;
      }
      setData(res);
      setLoading(false);
      if (res?.head?.title || res?.document?.title) {
        document.title = res.head?.title || res.document?.title || document.title;
      }
    });
    return () => {
      active = false;
    };
  }, [pathname]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center text-slate-500">
        Loading…
      </div>
    );
  }

  if (!data || data.notFound || !data.document) {
    return <NotFoundPage />;
  }

  const doc = data.document as CmsPageResponse["document"] & {
    data?: { featuredImage?: string; featuredAlt?: string; summary?: string };
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
          {doc.title}
        </h1>
        {doc.data?.summary && (
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{doc.data.summary}</p>
        )}
        {doc.data?.featuredImage && (
          <img
            src={doc.data.featuredImage}
            alt={doc.data.featuredAlt || doc.title || ""}
            className="w-full max-h-[420px] object-cover rounded-2xl border border-slate-200"
          />
        )}
      </header>

      <div className="space-y-6">
        {(doc.sections || []).map((section, idx) => (
          <SectionRenderer key={`${section.slot}-${idx}`} section={section} />
        ))}
      </div>
    </article>
  );
}
