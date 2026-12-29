import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { getCmsManifest, getCmsPage, type CmsPageResponse } from "../lib/cms";

interface HomeBlogCard {
  url: string;
  title: string;
  summary: string;
  category: string;
  featuredImage?: string;
  featuredAlt?: string;
}

const toBlogUrl = (path: string) =>
  path.startsWith("/blogs/") ? path : `/blogs${path.startsWith("/") ? path : `/${path}`}`;

export default function HomeBlogsSection() {
  const [posts, setPosts] = useState<HomeBlogCard[]>([]);

  useEffect(() => {
    let active = true;
    async function load() {
      const manifest = await getCmsManifest();
      const postRoutes = (manifest?.routes || [])
        .filter((r) => r.kind === "post" || r.path.startsWith("/blogs/"))
        .sort((a, b) => (b.revision || 0) - (a.revision || 0))
        .slice(0, 4);

      const loaded: HomeBlogCard[] = [];
      for (const route of postRoutes) {
        const page: CmsPageResponse | null = await getCmsPage(route.path);
        if (!page?.document) continue;
        const doc = page.document as CmsPageResponse["document"] & {
          data?: { featuredImage?: string; featuredAlt?: string; summary?: string; category?: string };
        };
        loaded.push({
          url: toBlogUrl(route.path),
          title: doc.title || route.title || "Finsocap Guide",
          summary:
            doc.data?.summary ||
            "Practical guidance on GST, income tax filing, and business compliance in India.",
          category: doc.data?.category || "Compliance & Tax",
          featuredImage: doc.data?.featuredImage,
          featuredAlt: doc.data?.featuredAlt || doc.title || "Finsocap Blog",
        });
      }
      if (active) setPosts(loaded);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  if (!posts.length) return null;

  return (
    <section id="latest-blogs" className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-blue-600">
              <BookOpen className="w-3.5 h-3.5" /> Finsocap Insights
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Latest Financial, Tax &amp; Compliance Blogs
            </h2>
          </div>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-bold shrink-0 transition-colors self-start sm:self-auto"
          >
            View All Blogs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <Link
              key={post.url}
              to={post.url}
              className="group bg-[#f8fafc] rounded-2xl border border-slate-200/80 overflow-hidden hover:border-blue-400 hover:shadow-md transition-all flex flex-col"
            >
              {post.featuredImage && (
                <div className="w-full overflow-hidden bg-slate-50 border-b border-slate-100">
                  <img
                    src={post.featuredImage}
                    alt={post.featuredAlt || post.title}
                    loading="lazy"
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {post.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform pt-1">
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
