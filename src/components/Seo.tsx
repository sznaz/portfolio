import { useEffect } from "react";
import {
  AUTHOR,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  ROUTE_SEO,
  RouteKey,
  SITE_NAME,
  getCanonicalUrl,
} from "@/seo/seoConfig";

interface SeoProps {
  routeKey: RouteKey;
}

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!href) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement("link");
  if (!existing) {
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertJsonLd(data: Record<string, unknown>) {
  const selector = 'script[type="application/ld+json"][data-seo-jsonld="true"]';
  let script = document.head.querySelector<HTMLScriptElement>(selector);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "true");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const Seo = ({ routeKey }: SeoProps) => {
  const meta = ROUTE_SEO[routeKey];
  const canonicalUrl = getCanonicalUrl(meta.path);

  useEffect(() => {
    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", meta.keywords.join(", "));
    upsertMeta("name", "author", AUTHOR.name);
    upsertMeta("name", "robots", meta.robots);

    upsertCanonical(meta.robots.startsWith("noindex") ? null : canonicalUrl);

    // Open Graph
    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_US");
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", DEFAULT_OG_IMAGE);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:alt", DEFAULT_OG_IMAGE_ALT);

    // Twitter / X Card
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", DEFAULT_OG_IMAGE);
    upsertMeta("name", "twitter:image:alt", DEFAULT_OG_IMAGE_ALT);

    // Structured Data
    upsertJsonLd(meta.jsonLd);
  }, [canonicalUrl, meta]);

  return null;
};
