import { useEffect } from "react";
import { SITE_CONFIG } from "../data/siteConfig";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

function setMetaTag(attrName: "name" | "property", attrValue: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function SEOHead({ title, description, path = "/", schema, noIndex = false }: SEOProps) {
  useEffect(() => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl =
      normalizedPath === "/" ? `${SITE_CONFIG.domain}/` : `${SITE_CONFIG.domain}${normalizedPath}`;

    document.title = title;
    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:url", canonicalUrl);

    const existingDynamicSchema = document.getElementById("onesash-page-schema");
    if (existingDynamicSchema) {
      existingDynamicSchema.remove();
    }

    if (schema) {
      const script = document.createElement("script");
      script.id = "onesash-page-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById("onesash-page-schema");
      if (node) node.remove();
    };
  }, [title, description, path, schema, noIndex]);

  return null;
}
