import { Link } from "react-router-dom";
import type { Page } from "../seo/pages";
export default function HindiPage({ page }: { page: Page }) {
  const service = page.service!,
    copy = service.hi!;
  return (
    <article lang="hi-IN" className="max-w-3xl mx-auto p-6 space-y-6">
      <nav>
        <Link to="/">होम</Link> / <Link to="/services">सेवाएँ</Link> /{" "}
        <Link to={service.categoryPath}>{service.category}</Link>
      </nav>
      <h1 className="text-3xl font-bold">{copy.name}</h1>
      <p>{copy.overview}</p>
      <h2 className="text-xl font-bold">कौन से दस्तावेज़ तैयार रखें?</h2>
      <ul>
        {copy.documents.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <Link className="underline" to={service.path}>
        English
      </Link>{" "}
      · <Link to={service.path + "#request"}>इस सेवा के लिए अनुरोध करें</Link> ·{" "}
      <a href="https://partners.finsocap.com/register">पार्टनर बनें</a> · <Link to="/contact">संपर्क करें</Link>
    </article>
  );
}
