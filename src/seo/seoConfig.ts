import { experiences, projects, skills } from "../data/portfolio";

export const SITE_URL = "https://portfolio-shinas.vercel.app";
export const SITE_NAME = "Shinas S";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const DEFAULT_OG_IMAGE_ALT =
  "Shinas S — Software Engineer and Full-Stack Developer Portfolio";

export const AUTHOR = {
  name: "Shinas S",
  alternateName: "Shinas",
  jobTitle: "Software Engineer",
  role: "Full-Stack Developer",
  email: "shinasmuhammed12@gmail.com",
  telephone: "+91-96051-01474",
  location: {
    region: "Kerala",
    country: "IN",
    countryName: "India",
  },
  github: "https://github.com/sznaz",
  linkedin: "https://www.linkedin.com/in/shinas-s-9723ba294",
  image: `${SITE_URL}/nas.png`,
} as const;

export type RouteKey =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "contact"
  | "notFound";

export interface RouteSeoMeta {
  key: RouteKey;
  path: string;
  outFile?: string;
  title: string;
  description: string;
  keywords: string[];
  ogType: "website" | "profile";
  robots: string;
  includeInSitemap: boolean;
  sitemapPriority?: string;
  sitemapChangefreq?: "weekly" | "monthly" | "yearly";
  noscriptSummary: {
    heading: string;
    subtitle: string;
    body: string;
  };
  jsonLd: Record<string, unknown>;
}

const personEntity = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR.name,
  alternateName: AUTHOR.alternateName,
  url: `${SITE_URL}/`,
  image: AUTHOR.image,
  jobTitle: `${AUTHOR.jobTitle} (${AUTHOR.role})`,
  description:
    "Full-Stack Software Engineer specializing in React, Next.js, Angular, TypeScript, Node.js, Fastify, Express, MongoDB, and AWS.",
  email: `mailto:${AUTHOR.email}`,
  telephone: AUTHOR.telephone,
  address: {
    "@type": "PostalAddress",
    addressRegion: AUTHOR.location.region,
    addressCountry: AUTHOR.location.country,
  },
  worksFor: {
    "@type": "Organization",
    name: "Kriyatma Infotainment LLP",
  },
  knowsAbout: skills.map((s) => s.name),
  sameAs: [AUTHOR.github, AUTHOR.linkedin],
};

const websiteEntity = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: `${SITE_NAME} — Software Engineer Portfolio`,
  description:
    "Portfolio of Shinas S, a Full-Stack Software Engineer building scalable web and mobile applications.",
  inLanguage: "en-US",
  publisher: {
    "@id": `${SITE_URL}/#person`,
  },
};

function buildBreadcrumbList(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const ROUTE_SEO: Record<RouteKey, RouteSeoMeta> = {
  home: {
    key: "home",
    path: "/",
    outFile: "index.html",
    title: "Shinas S | Software Engineer & Full-Stack Developer",
    description:
      "Portfolio of Shinas S, a Full-Stack Software Engineer from Kerala, India specializing in React, Next.js, TypeScript, Node.js, Fastify, MongoDB, and AWS.",
    keywords: [
      "Shinas S",
      "Shinas Software Engineer",
      "Full Stack Developer",
      "MERN Stack Developer",
      "React Developer",
      "TypeScript Developer",
      "Node.js Developer",
      "Kerala Software Engineer",
      "Portfolio",
    ],
    ogType: "profile",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    includeInSitemap: true,
    sitemapPriority: "1.0",
    sitemapChangefreq: "monthly",
    noscriptSummary: {
      heading: "Hi, I'm Shinas S — Software Engineer",
      subtitle: "Full-Stack Developer crafting scalable web applications",
      body: "I craft beautiful, scalable web applications with React, Next.js, Angular, TypeScript, Node.js, Fastify, MongoDB, and AWS. Explore my projects, work experience, skills, or get in touch.",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        websiteEntity,
        personEntity,
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "Shinas S | Software Engineer & Full-Stack Developer",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en-US",
        },
      ],
    },
  },
  about: {
    key: "about",
    path: "/about",
    outFile: "about.html",
    title: "About Shinas S | Full-Stack Developer Skills & Bio",
    description:
      "Learn about Shinas S, a Full-Stack Software Engineer with 2+ years of experience across React, Next.js, Angular, TypeScript, Node.js, Fastify, MongoDB, and AWS.",
    keywords: [
      "About Shinas S",
      "Full-Stack Developer Skills",
      "React TypeScript Developer",
      "Node.js Fastify Express",
      "MongoDB AWS Developer",
      "Software Engineer Kerala",
    ],
    ogType: "profile",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    includeInSitemap: true,
    sitemapPriority: "0.8",
    sitemapChangefreq: "monthly",
    noscriptSummary: {
      heading: "About Shinas S",
      subtitle: "Full-Stack Developer with 2+ years of experience",
      body: `Frontend: ${skills
        .filter((s) => s.category === "frontend")
        .map((s) => s.name)
        .join(", ")}. Backend: ${skills
        .filter((s) => s.category === "backend")
        .map((s) => s.name)
        .join(", ")}. Tools: ${skills
        .filter((s) => s.category === "tools")
        .map((s) => s.name)
        .join(", ")}.`,
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        websiteEntity,
        personEntity,
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#webpage`,
          url: `${SITE_URL}/about`,
          name: "About Shinas S | Full-Stack Developer Skills & Bio",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en-US",
        },
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    },
  },
  projects: {
    key: "projects",
    path: "/projects",
    outFile: "projects.html",
    title: "Projects | Shinas S — Web & Mobile Applications",
    description:
      "Explore full-stack projects built by Shinas S, including SimCare, Techno Triumph, Turniq, JustGuide, and 360TF using React, Angular, TypeScript, Node.js, and AWS.",
    keywords: [
      "Shinas S Projects",
      "SimCare",
      "Techno Triumph",
      "Turniq",
      "JustGuide",
      "360TF",
      "React Portfolio Projects",
      "Full Stack Web Applications",
    ],
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    includeInSitemap: true,
    sitemapPriority: "0.9",
    sitemapChangefreq: "monthly",
    noscriptSummary: {
      heading: "Featured Projects by Shinas S",
      subtitle: "Web & mobile applications engineered with modern stacks",
      body: projects
        .map((p) => `${p.title}: ${p.description} (${p.techStack.join(", ")})`)
        .join(" | "),
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        websiteEntity,
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/projects#webpage`,
          url: `${SITE_URL}/projects`,
          name: "Projects | Shinas S — Web & Mobile Applications",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en-US",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "SoftwareApplication",
                name: project.title,
                description: project.description,
                applicationCategory: "WebApplication",
                operatingSystem: "Web",
                ...(project.demo ? { url: project.demo } : {}),
                author: { "@id": `${SITE_URL}/#person` },
                keywords: project.techStack.join(", "),
              },
            })),
          },
        },
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ],
    },
  },
  experience: {
    key: "experience",
    path: "/experience",
    outFile: "experience.html",
    title: "Work Experience | Shinas S — Full-Stack Developer",
    description:
      "Professional work experience of Shinas S as a Full-Stack Developer at Kriyatma Infotainment LLP and Entri Elevate, building scalable React, Node.js, and MongoDB apps.",
    keywords: [
      "Shinas S Experience",
      "Kriyatma Infotainment LLP",
      "Entri Elevate",
      "Full-Stack Developer Resume",
      "MERN Stack Work History",
    ],
    ogType: "profile",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    includeInSitemap: true,
    sitemapPriority: "0.8",
    sitemapChangefreq: "monthly",
    noscriptSummary: {
      heading: "Work Experience — Shinas S",
      subtitle: "Professional software engineering journey",
      body: experiences
        .map(
          (exp) =>
            `${exp.role} at ${exp.company} (${exp.period}): ${exp.description}`,
        )
        .join(" | "),
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        websiteEntity,
        {
          ...personEntity,
          hasOccupation: experiences.map((exp) => ({
            "@type": "Role",
            roleName: exp.role,
            description: exp.description,
          })),
        },
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/experience#webpage`,
          url: `${SITE_URL}/experience`,
          name: "Work Experience | Shinas S — Full-Stack Developer",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en-US",
        },
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ]),
      ],
    },
  },
  contact: {
    key: "contact",
    path: "/contact",
    outFile: "contact.html",
    title: "Contact Shinas S | Hire a Full-Stack Developer",
    description:
      "Get in touch with Shinas S, a Full-Stack Software Engineer in Kerala, India. Available for web development projects, full-time roles, and technical collaborations.",
    keywords: [
      "Contact Shinas S",
      "Hire Full-Stack Developer",
      "Hire React Node.js Developer",
      "Software Engineer Kerala India",
      "Freelance Web Developer",
    ],
    ogType: "website",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    includeInSitemap: true,
    sitemapPriority: "0.7",
    sitemapChangefreq: "yearly",
    noscriptSummary: {
      heading: "Contact Shinas S",
      subtitle: "Available for new projects and software engineering roles",
      body: `Email: ${AUTHOR.email} | Phone: +91 96051 01474 | Location: Kerala, India.`,
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        websiteEntity,
        personEntity,
        {
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: "Contact Shinas S | Hire a Full-Stack Developer",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en-US",
        },
        buildBreadcrumbList([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    },
  },
  notFound: {
    key: "notFound",
    path: "/404",
    outFile: "404.html",
    title: "Page Not Found | Shinas S",
    description:
      "The requested page could not be found on Shinas S's Software Engineer portfolio.",
    keywords: ["Shinas S", "404", "Page Not Found"],
    ogType: "website",
    robots: "noindex, nofollow",
    includeInSitemap: false,
    noscriptSummary: {
      heading: "404 — Page Not Found",
      subtitle: "Oops! This page does not exist.",
      body: "Return to the Shinas S Software Engineer portfolio homepage.",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [websiteEntity],
    },
  },
};

export function getCanonicalUrl(path: string): string {
  if (path === "/") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function generateSitemapXml(lastModDate: string): string {
  const urls = Object.values(ROUTE_SEO).filter(
    (route) => route.includeInSitemap,
  );

  const entries = urls
    .map(
      (route) => `  <url>
    <loc>${getCanonicalUrl(route.path)}</loc>
    <lastmod>${lastModDate}</lastmod>
    <changefreq>${route.sitemapChangefreq ?? "monthly"}</changefreq>
    <priority>${route.sitemapPriority ?? "0.8"}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}
