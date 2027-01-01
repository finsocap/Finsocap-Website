import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Calendar, ChevronDown, Clock, Link2, Check, Share2, Sparkles } from "lucide-react";
import { getCmsManifest, getCmsPage, type CmsPageResponse } from "../lib/cms";
import { formatBlogHtml } from "../lib/blogFormat";
import BlogServiceForm from "../components/BlogServiceForm";

interface BlogPostItem {
  path: string;
  title: string;
  summary: string;
  featuredImage?: string;
  featuredAlt?: string;
  category: string;
  html?: string;
}

const toBlogUrl = (path: string) =>
  path.startsWith("/blogs/") ? path : `/blogs${path.startsWith("/") ? path : `/${path}`}`;

export default function BlogsPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const selectedPost =
    pathname.startsWith("/blogs/")
      ? posts.find((p) => toBlogUrl(p.path) === pathname || p.path === pathname) || null
      : null;
  const setSelectedPost = (post: BlogPostItem | null) => {
    navigate(post ? toBlogUrl(post.path) : "/blogs");
  };

  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeCat, setActiveCat] = useState("All");
  const formatted = useMemo(() => formatBlogHtml(selectedPost?.html || ""), [selectedPost?.html]);

  useEffect(() => {
    document.title = selectedPost
      ? `${selectedPost.title} | Finsocap`
      : "Financial, Tax & Compliance Blogs | Finsocap";
    setOpenFaq(0);
  }, [selectedPost]);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const manifest = await getCmsManifest();
      const postRoutes = (manifest?.routes || [])
        .filter((r) => r.kind === "post" || r.path.startsWith("/blogs"))
        .sort((a, b) => (b.revision || 0) - (a.revision || 0));

      const loaded: BlogPostItem[] = [];
      for (const route of postRoutes.slice(0, 12)) {
        const page: CmsPageResponse | null = await getCmsPage(route.path);
        if (!page?.document) continue;
        const doc = page.document as CmsPageResponse["document"] & {
          data?: { featuredImage?: string; featuredAlt?: string; summary?: string; category?: string };
        };
        const htmlSection = (doc.sections || []).find((s) => s.component === "rich_text");
        loaded.push({
          path: route.path,
          title: doc.title || route.title || "Finsocap Insights",
          summary:
            doc.data?.summary ||
            "Expert guides on GST registration, income tax filing, and business compliance in India.",
          featuredImage: doc.data?.featuredImage,
          featuredAlt: doc.data?.featuredAlt || doc.title || "Finsocap Blog",
          category: doc.data?.category || "Compliance & Tax",
          html: htmlSection?.props?.html ? String(htmlSection.props.html) : undefined,
        });
      }

      if (!active) return;
      setPosts(loaded);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  if (selectedPost) {
    const sidebarLatest = posts.filter((p) => p.path !== selectedPost.path).slice(0, 3);
    const sidebarMostRead = posts.slice(0, 5);
    return (
      <div className="bg-[#f8fafc] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer mb-6"
          >
            ← Back to all blogs
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Main Article (8 cols) */}
            <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-6">
              <header className="space-y-4">
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                  {selectedPost.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {selectedPost.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#172554] to-[#0d9488] text-white flex items-center justify-center font-black text-xs">
                      F
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Finsocap Editorial Desk</p>
                      <p className="text-slate-500">Tax &amp; Compliance Specialists</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                      <Clock className="w-3.5 h-3.5" /> {formatted.readMinutes} min read
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">
                      {selectedPost.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
                      {copied ? "Copied" : "Copy link"}
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`${selectedPost.title} - ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </a>
                  </div>
                </div>

                {selectedPost.featuredImage && (
                  <figure className="space-y-2 pt-2">
                    <img
                      src={selectedPost.featuredImage}
                      alt={selectedPost.featuredAlt || selectedPost.title}
                      className="w-full h-auto object-contain rounded-2xl border border-slate-200 bg-slate-50"
                    />
                    {selectedPost.featuredAlt && (
                      <figcaption className="text-xs text-slate-500">
                        {selectedPost.featuredAlt}
                      </figcaption>
                    )}
                  </figure>
                )}
              </header>

              {formatted.html && (
                <div
                  className="text-slate-700 text-[16px] leading-[1.8] space-y-4 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-slate-900 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:scroll-mt-24 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:leading-[1.8] [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:my-4 [&_li]:text-slate-700 [&_strong]:text-slate-900 [&_strong]:font-semibold [&_a]:text-blue-600 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-blue-800 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-600 [&_blockquote]:bg-blue-50/50 [&_blockquote]:py-3 [&_blockquote]:px-5 [&_blockquote]:rounded-r-xl [&_blockquote]:my-6 [&_blockquote]:text-slate-800 [&_hr]:my-8 [&_hr]:border-slate-200 [&_.blog-table-wrap]:overflow-x-auto [&_.blog-table-wrap]:my-6 [&_.blog-table-wrap]:rounded-xl [&_.blog-table-wrap]:border [&_.blog-table-wrap]:border-slate-200 [&_table]:w-full [&_table]:text-sm [&_table]:border-collapse [&_th]:bg-slate-50 [&_th]:text-slate-900 [&_th]:font-bold [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:border-b [&_th]:border-slate-200 [&_td]:px-4 [&_td]:py-3 [&_td]:border-b [&_td]:border-slate-100 [&_tr:last-child_td]:border-b-0 [&_tr:nth-child(even)_td]:bg-slate-50/40"
                  dangerouslySetInnerHTML={{ __html: formatted.html }}
                />
              )}

              {formatted.faqs.length > 0 && (
                <section className="pt-8 mt-8 border-t border-slate-200 space-y-3">
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  {formatted.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/40">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        {isOpen && (
                          <div
                            className="px-5 pb-4 text-sm text-slate-600 leading-relaxed [&_a]:text-blue-600 [&_a]:underline"
                            dangerouslySetInnerHTML={{ __html: faq.answer }}
                          />
                        )}
                      </div>
                    );
                  })}
                </section>
              )}
            </article>

            {/* Right: Editorial Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <BlogServiceForm
                title={selectedPost.title}
                category={selectedPost.category}
                summary={selectedPost.summary}
              />
              {formatted.toc.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 pb-3 border-b border-slate-100">
                    In this article
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {formatted.toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-slate-600 hover:text-blue-600 transition-colors block leading-snug"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {sidebarLatest.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h3 className="text-sm font-black text-slate-900">
                      Latest in {selectedPost.category}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      More →
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {sidebarLatest.map((item, idx) => (
                      <button
                        key={`${item.path}-sl-${idx}`}
                        type="button"
                        onClick={() => setSelectedPost(item)}
                        className="w-full text-left py-3.5 first:pt-3 last:pb-1 group cursor-pointer"
                      >
                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">{item.category}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sidebarMostRead.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <h3 className="text-sm font-black text-slate-900 pb-3 border-b border-slate-100">
                    Most read
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {sidebarMostRead.map((item, idx) => (
                      <button
                        key={`${item.path}-smr-${idx}`}
                        type="button"
                        onClick={() => setSelectedPost(item)}
                        className="w-full text-left py-3.5 first:pt-3 last:pb-1 flex items-start gap-3 group cursor-pointer"
                      >
                        <span className="text-sm font-black text-blue-600 w-5 shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{item.category}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Finsocap Promo Card */}
              <div className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#0d9488] text-white rounded-2xl p-6 space-y-4 shadow-md">
                <h3 className="text-xl font-black leading-snug">
                  Need GST, ITR or Business Registration Help?
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Get expert CA/CS-assisted filing and compliance support directly from Finsocap.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-extrabold hover:bg-slate-100 transition-colors"
                >
                  Explore Services
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  const lead = posts[0];
  const latest = posts.slice(0, 7);
  const featured = posts.slice(0, 4);
  const mostRead = posts.slice(0, 4);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-gradient-to-br from-[#070B1A] via-[#172554] to-[#1e3a8a] text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-teal-200">
              <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
              Finsocap Insights
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Financial, Tax &amp; Compliance Blogs
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
              Practical guides on GST, ITR, business registrations, and partner growth across India.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#070B1A] text-xs font-extrabold shrink-0 transition-colors"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
            <div className="lg:col-span-8 h-96 bg-slate-200 rounded-2xl" />
            <div className="lg:col-span-4 h-96 bg-slate-200 rounded-2xl" />
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-blue-600 mx-auto" />
            <h2 className="text-xl font-bold text-slate-900">Articles Coming Soon</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Publish your first blog post in the Finsocap CRM and it will appear here automatically.
            </p>
          </div>
        ) : (
          <>
            {/* MOBILE-ONLY APP-STYLE VIEW (Latest hero card + category pills + horizontal cards) */}
            <div className="md:hidden space-y-6">
              {lead && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-black text-slate-900">Latest Guide</h2>
                    <span className="text-xs font-bold text-blue-600">{posts.length} articles</span>
                  </div>
                  <div
                    onClick={() => setSelectedPost(lead)}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm cursor-pointer active:scale-[0.99] transition"
                  >
                    {lead.featuredImage && (
                      <div className="relative bg-slate-50">
                        <img
                          src={lead.featuredImage}
                          alt={lead.featuredAlt || lead.title}
                          className="w-full h-auto object-contain"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-xs">
                          {lead.category}
                        </span>
                      </div>
                    )}
                    <div className="p-4 space-y-1.5">
                      <h3 className="text-base font-black text-slate-900 leading-snug line-clamp-2">
                        {lead.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2">{lead.summary}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Category Pills */}
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
                {["All", ...Array.from(new Set(posts.map((p) => p.category)))].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      activeCat === cat
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* More Blogs Horizontal List */}
              <div className="space-y-3">
                <h2 className="text-base font-black text-slate-900">More Articles</h2>
                {posts
                  .filter((p) => activeCat === "All" || p.category === activeCat)
                  .map((item) => (
                    <div
                      key={item.path}
                      onClick={() => setSelectedPost(item)}
                      className="bg-white rounded-2xl border border-slate-200/80 p-3 flex items-center gap-3.5 shadow-xs active:scale-[0.99] transition cursor-pointer"
                    >
                      {item.featuredImage && (
                        <div className="w-24 h-20 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0 flex items-center justify-center">
                          <img
                            src={item.featuredImage}
                            alt={item.featuredAlt || item.title}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">
                          {item.category}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-slate-400">Finsocap Insights</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* DESKTOP VIEW (unchanged) */}
            <div className="hidden md:block space-y-12">
            {/* Top Split: Lead Story (8 cols) + Latest Sidebar (4 cols) */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {lead && (
                <div
                  onClick={() => setSelectedPost(lead)}
                  className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group"
                >
                  {lead.featuredImage && (
                    <div className="w-full overflow-hidden bg-slate-50">
                      <img
                        src={lead.featuredImage}
                        alt={lead.featuredAlt || lead.title}
                        className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-3 text-xs font-bold text-blue-600">
                      <span>{lead.category}</span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        Featured Guide
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">
                      {lead.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                      {lead.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Latest Sidebar */}
              <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                  Latest
                </h3>
                <div className="divide-y divide-slate-100">
                  {latest.map((item, idx) =>
                    item.path !== "/blogs" ? (
                      <Link
                        key={`${item.path}-${idx}`}
                        to={item.path}
                        className="block w-full text-left py-3.5 first:pt-3 last:pb-1 group"
                      >
                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">{item.category}</p>
                      </Link>
                    ) : (
                      <button
                        key={`${item.path}-${idx}`}
                        type="button"
                        onClick={() => setSelectedPost(item)}
                        className="w-full text-left py-3.5 first:pt-3 last:pb-1 group cursor-pointer"
                      >
                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">{item.category}</p>
                      </button>
                    )
                  )}
                </div>
              </aside>
            </section>

            {/* Featured 4-Column Grid */}
            <section className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-xl font-black text-slate-900">Featured</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featured.map((item, idx) => (
                  <div
                    key={`${item.path}-feat-${idx}`}
                    onClick={() => setSelectedPost(item)}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col"
                  >
                    {item.featuredImage && (
                      <div className="w-full overflow-hidden bg-slate-50">
                        <img
                          src={item.featuredImage}
                          alt={item.featuredAlt || item.title}
                          className="w-full h-auto object-contain group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
                      </div>
                      <p className="text-[11px] font-semibold text-blue-600 pt-1">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom Split: Spotlight (8 cols) + Most Read (4 cols) */}
            {lead && (
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h2 className="text-xl font-black text-slate-900">Compliance &amp; Tax</h2>
                    <Link
                      to="/services"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      All services <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div
                    onClick={() => setSelectedPost(lead)}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer grid grid-cols-1 sm:grid-cols-2 group"
                  >
                    {lead.featuredImage && (
                      <div className="w-full overflow-hidden bg-slate-50 flex items-center">
                        <img
                          src={lead.featuredImage}
                          alt={lead.featuredAlt || lead.title}
                          className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col justify-center space-y-3">
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                        {lead.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3">{lead.summary}</p>
                      <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1">
                        Read article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                    Most read
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {mostRead.map((item, idx) => (
                      <button
                        key={`${item.path}-mr-${idx}`}
                        type="button"
                        onClick={() => setSelectedPost(item)}
                        className="w-full text-left py-3.5 first:pt-3 last:pb-1 flex items-start gap-3 group cursor-pointer"
                      >
                        <span className="text-sm font-black text-blue-600 w-5 shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{item.category}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </aside>
              </section>
            )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
