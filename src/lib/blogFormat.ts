export interface TocItem {
  id: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FormattedBlog {
  html: string;
  toc: TocItem[];
  faqs: FaqItem[];
  readMinutes: number;
}

/**
 * Cleans raw ChatGPT/CMS HTML, injects anchor IDs on <h2> for Table of Contents,
 * wraps <table> in scrollable containers, and extracts Frequently Asked Questions into an accordion list.
 */
export function formatBlogHtml(rawHtml: string): FormattedBlog {
  const plain = (rawHtml || "").replace(/<[^>]+>/g, " ").trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  const readMinutes = Math.max(1, Math.ceil(words / 200));

  if (typeof window === "undefined" || !rawHtml) {
    return { html: rawHtml || "", toc: [], faqs: [], readMinutes };
  }

  const doc = new DOMParser().parseFromString(rawHtml, "text/html");
  const toc: TocItem[] = [];
  const faqs: FaqItem[] = [];

  // Strip utm_source=chatgpt.com and junk inline styles
  doc.querySelectorAll("a[href]").forEach((a) => {
    try {
      const u = new URL(a.getAttribute("href")!, "https://www.finsocap.com");
      ["utm_source", "utm_medium", "utm_campaign"].forEach((k) => u.searchParams.delete(k));
      a.setAttribute("href", u.toString());
      if (u.origin !== "https://www.finsocap.com") {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    } catch {}
  });

  // Extract FAQ section if an <h2> says "Frequently Asked Questions" or "FAQs"
  const headings = Array.from(doc.querySelectorAll("h2"));
  const faqHeading = headings.find((h) => /frequently asked questions|\bfaq\b/i.test(h.textContent || ""));
  if (faqHeading) {
    const toRemove: Element[] = [faqHeading];
    let cur = faqHeading.nextElementSibling;
    while (cur && cur.tagName !== "H2" && cur.tagName !== "HR") {
      if (cur.tagName === "H3") {
        const q = (cur.textContent || "").replace(/^\d+\.\s*/, "").trim();
        let ans = "";
        let next = cur.nextElementSibling;
        toRemove.push(cur);
        while (next && !["H2", "H3", "HR"].includes(next.tagName)) {
          ans += next.outerHTML;
          toRemove.push(next);
          next = next.nextElementSibling;
        }
        if (q && ans) faqs.push({ question: q, answer: ans });
        cur = next;
      } else {
        toRemove.push(cur);
        cur = cur.nextElementSibling;
      }
    }
    toRemove.forEach((el) => el.remove());
  }

  // Assign IDs to remaining <h2> headings for Table of Contents
  Array.from(doc.querySelectorAll("h2")).forEach((h2, idx) => {
    const text = (h2.textContent || "").trim();
    if (!text) return;
    const id = `section-${idx + 1}`;
    h2.setAttribute("id", id);
    toc.push({ id, text });
  });

  // Wrap tables in responsive scroll container
  Array.from(doc.querySelectorAll("table")).forEach((table) => {
    const wrapper = doc.createElement("div");
    wrapper.className = "blog-table-wrap";
    table.parentNode?.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

  return { html: doc.body.innerHTML, toc, faqs, readMinutes };
}
