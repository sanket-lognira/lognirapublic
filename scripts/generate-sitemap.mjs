import fs from "node:fs";

function slugs(file) {
  const text = fs.readFileSync(file, "utf8");
  return [...text.matchAll(/^\s+slug:\s*"([^"]+)"/gm)].map((match) => match[1]);
}

function siteUrl() {
  for (const file of [".env.local", ".env"]) {
    if (!fs.existsSync(file)) continue;
    const match = fs.readFileSync(file, "utf8").match(/^VITE_SITE_URL=(.*)$/m);
    if (match?.[1].trim()) {
      return match[1].trim().replace(/^["']|["']$/g, "").replace(/\/$/, "");
    }
  }
  return "https://lognira.com";
}

const paths = [
  "/",
  "/about",
  "/services",
  ...slugs("src/data/services.ts").map((slug) => `/services/${slug}`),
  "/industries",
  ...slugs("src/data/industries.ts").map((slug) => `/industries/${slug}`),
  "/solutions",
  ...slugs("src/data/solutions.ts").map((slug) => `/solutions/${slug}`),
  ...slugs("src/data/vision.ts").map((slug) => `/solutions/vision/${slug}`),
  "/projects",
  ...slugs("src/data/projects.ts").map((slug) => `/projects/${slug}`),
  "/insights",
  ...slugs("src/data/insights.ts").map((slug) => `/insights/${slug}`),
  "/contact",
  "/privacy",
  "/terms",
];

const origin = siteUrl();
const today = new Date().toISOString().slice(0, 10);
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(
    (path) =>
      `  <url><loc>${origin}${path}</loc><lastmod>${today}</lastmod></url>`,
  ),
  "</urlset>",
  "",
].join("\n");

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/sitemap.xml", body);
fs.writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
);

console.log(`Wrote ${paths.length} URLs to public/sitemap.xml for ${origin}`);
