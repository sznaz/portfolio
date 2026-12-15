import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import {
  AUTHOR,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  ROUTE_SEO,
  RouteSeoMeta,
  SITE_NAME,
  generateSitemapXml,
  getCanonicalUrl,
} from "./seoConfig";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHeadSeoBlock(meta: RouteSeoMeta): string {
  const isNoIndex = meta.robots.startsWith("noindex");
  const canonicalUrl = getCanonicalUrl(meta.path);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const keywords = escapeHtml(meta.keywords.join(", "));
  const robots = escapeHtml(meta.robots);
  const ogAlt = escapeHtml(DEFAULT_OG_IMAGE_ALT);
  const jsonLd = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c");
  const canonicalTag = isNoIndex
    ? ""
    : `\n    <link rel="canonical" href="${canonicalUrl}" />`;

  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${keywords}" />
    <meta name="author" content="${escapeHtml(AUTHOR.name)}" />
    <meta name="robots" content="${robots}" />
    <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
    <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#09090b" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="icon" type="image/png" href="/nas.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />${canonicalTag}
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${DEFAULT_OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${ogAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />
    <meta name="twitter:image:alt" content="${ogAlt}" />
    <script type="application/ld+json" data-seo-jsonld="true">${jsonLd}</script>`;
}

function renderNoscriptBlock(meta: RouteSeoMeta): string {
  const { heading, subtitle, body } = meta.noscriptSummary;
  return `<noscript>
      <main style="max-width:720px;margin:48px auto;padding:0 16px;font-family:system-ui,sans-serif;line-height:1.6;">
        <nav aria-label="Primary navigation">
          <a href="/">Home</a> |
          <a href="/about">About</a> |
          <a href="/projects">Projects</a> |
          <a href="/experience">Experience</a> |
          <a href="/contact">Contact</a>
        </nav>
        <h1>${escapeHtml(heading)}</h1>
        <p><strong>${escapeHtml(subtitle)}</strong></p>
        <p>${escapeHtml(body)}</p>
      </main>
    </noscript>`;
}

const SEO_START = "<!-- SEO:START -->";
const SEO_END = "<!-- SEO:END -->";
const NOSCRIPT_START = "<!-- NOSCRIPT:START -->";
const NOSCRIPT_END = "<!-- NOSCRIPT:END -->";

export function seoStaticRoutesPlugin(): Plugin {
  let outDir = "dist";

  return {
    name: "seo-static-routes",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) {
        return;
      }

      const template = fs.readFileSync(indexPath, "utf-8");
      const seoPattern = new RegExp(
        `${SEO_START}[\\s\\S]*?${SEO_END}`,
      );
      const noscriptPattern = new RegExp(
        `${NOSCRIPT_START}[\\s\\S]*?${NOSCRIPT_END}`,
      );

      for (const route of Object.values(ROUTE_SEO)) {
        if (!route.outFile) continue;

        let html = template.replace(
          seoPattern,
          `${SEO_START}\n    ${renderHeadSeoBlock(route)}\n    ${SEO_END}`,
        );
        html = html.replace(
          noscriptPattern,
          `${NOSCRIPT_START}\n    ${renderNoscriptBlock(route)}\n    ${NOSCRIPT_END}`,
        );

        const targetPath = path.join(outDir, route.outFile);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, html, "utf-8");
      }

      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        generateSitemapXml(today),
        "utf-8",
      );
    },
  };
}
