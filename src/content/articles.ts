export interface Article {
  slug: string;
  category: string;
  title: string;
  summary: string;
  author: string;
  reviewer: string;
  published: string;
  modified: string;
  image: string;
  alt: string;
  serviceIds: string[];
  sections: { heading: string; paragraphs: string[] }[];
  references: string[];
  approved: boolean;
}
// Only import public, reviewed content. Drafts, notes and personal records belong outside this bundle.
const published: Article[] = [];
export const articles = published.filter(
  (a) =>
    a.approved &&
    a.author &&
    a.reviewer &&
    a.sections.length &&
    a.references.length &&
    /^[-a-z0-9]+$/.test(a.slug),
);
