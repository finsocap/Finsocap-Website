import { Link } from "react-router-dom";
import { articles } from "../content/articles";
import { useServices } from "../services/api";
import type { Page } from "../seo/pages";
export default function ResourcePage({ page }: { page: Page }) {
  const a = page.article,
    list = useServices();
  return (
    <article className="max-w-3xl mx-auto p-6 space-y-5">
      <h1 className="text-3xl font-bold">{a?.title || "Service guides"}</h1>
      {a && (
        <>
          <p>
            {a.category} · By {a.author} · Reviewed by {a.reviewer}
          </p>
          <p>
            Published {a.published} · Updated {a.modified}
          </p>
          <img width="1200" height="630" src={a.image} alt={a.alt} fetchPriority="high" />
          <p>{a.summary}</p>
          <nav aria-label="Contents">
            {a.sections.map((s, i) => (
              <a className="block underline" key={i} href={"#part-" + i}>
                {s.heading}
              </a>
            ))}
          </nav>
          {a.sections.map((s, i) => (
            <section key={i} id={"part-" + i}>
              <h2 className="text-xl font-bold">{s.heading}</h2>
              {s.paragraphs.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
            </section>
          ))}
          <h2>Official references</h2>
          {a.references
            .filter((r) => r.startsWith("https://"))
            .map((r) => (
              <a className="block underline break-all" key={r} href={r}>
                {r}
              </a>
            ))}
          <h2>Related services</h2>
          {list
            .filter((s) => a.serviceIds.includes(s.id))
            .map((s) => (
              <Link className="block underline" key={s.id} to={s.path}>
                {s.name}
              </Link>
            ))}
          <Link to="/resources">All guides</Link>
        </>
      )}
      {articles
        .filter((i) => !a || (a !== i && i.category === a.category))
        .map((i) => (
          <Link className="block underline" key={i.slug} to={"/resources/" + i.slug}>
            {i.title}
          </Link>
        ))}
    </article>
  );
}
