const CMS_BASE = (import.meta.env.VITE_CMS_BASE_URL || "https://crm.finsocap.com/cms/v1/public").replace(/\/+$/, "");

export interface CmsRoute {
  path: string;
  entry?: number;
  revision?: number;
  kind?: "page" | "blog" | "post" | "redirect";
  locale?: string;
  title?: string;
}

export interface CmsManifest {
  release: number;
  routes: CmsRoute[];
  globals?: {
    header?: Record<string, unknown>;
    footer?: Record<string, unknown>;
    menu?: Record<string, unknown>;
    theme?: Record<string, unknown>;
  };
  services?: unknown[];
}

export interface CmsSection {
  slot: string;
  component: string;
  props: Record<string, any>;
}

export interface CmsPageResponse {
  release?: number;
  route?: CmsRoute;
  document?: {
    title?: string;
    path?: string;
    sections?: CmsSection[];
    links?: unknown[];
    media?: unknown[];
  };
  assets?: unknown[];
  head?: {
    title?: string;
    description?: string;
    canonical?: string;
    robots?: string;
  };
  redirect?: {
    status: number;
    destination: string;
  };
  notFound?: boolean;
  status?: number;
}

/**
 * Load site manifest (routes, header, footer, menus, theme, services) from CRM CMS.
 * Returns null if no live release is published yet (404) or on network error.
 */
export async function getCmsManifest(): Promise<CmsManifest | null> {
  try {
    const res = await fetch(`${CMS_BASE}/manifest`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

/**
 * Load a specific page, blog post, or redirect rule by path from CRM CMS.
 */
export async function getCmsPage(path: string, release?: number): Promise<CmsPageResponse | null> {
  try {
    const params = new URLSearchParams({ path });
    if (release !== undefined) params.set("release", String(release));
    const res = await fetch(`${CMS_BASE}/page?${params.toString()}`, {
      headers: { Accept: "application/json" },
    });
    if (res.status === 404 || res.status === 410) {
      return { notFound: true, status: res.status };
    }
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
