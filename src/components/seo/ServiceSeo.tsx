import { Helmet } from "react-helmet-async";
import type { SeoService } from "../../utils/seo";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildServiceSeo,
} from "../../utils/seo";

interface ServiceSeoProps {
  service: SeoService;
}

export default function ServiceSeo({ service }: ServiceSeoProps) {
  const seo = buildServiceSeo(service);
  const serviceSchema = buildServiceSchema(service);
  const breadcrumbSchema = buildBreadcrumbSchema(service);

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={seo.canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Finsocap" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.canonical} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />

      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
  );
}

