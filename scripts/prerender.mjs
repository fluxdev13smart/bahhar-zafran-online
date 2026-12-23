// Writes real HTML for every language so search engines and link previews see the content.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";

const { render, copy, shop } = await import("../dist-ssr/entry-server.js");
const template = await readFile("dist/index.html", "utf8");

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
const origin = host ? (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "") : "";
const paths = { en: "/", ar: "/ar" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const head = (lang) => {
  const t = copy[lang];
  const url = origin + paths[lang];
  const image = `${origin}/og.jpg`;
  const business = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: shop.name,
    alternateName: shop.nameAr,
    description: t.meta.description,
    image,
    ...(origin && { url }),
    telephone: shop.phones.map((p) => p.tel),
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    hasMap: shop.directions,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "06:00",
      closes: "23:30",
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

  return [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    origin && `<link rel="canonical" href="${url}" />`,
    origin && `<link rel="alternate" hreflang="en" href="${origin}/" />`,
    origin && `<link rel="alternate" hreflang="ar" href="${origin}/ar" />`,
    origin && `<link rel="alternate" hreflang="x-default" href="${origin}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(shop.name)}" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:locale" content="${lang === "ar" ? "ar_AE" : "en_AE"}" />`,
    origin && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ld(business),
    ld(faq),
  ].filter(Boolean).join("\n    ");
};

for (const lang of ["en", "ar"]) {
  const html = template
    .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">`)
    .replace(/<!--head-start-->[\s\S]*<!--head-end-->/, () => head(lang))
    .replace('<div id="root"></div>', () => `<div id="root">${render(lang)}</div>`);
  if (lang === "ar") await mkdir("dist/ar", { recursive: true });
  await writeFile(lang === "ar" ? "dist/ar/index.html" : "dist/index.html", html);
}

await writeFile(
  "dist/404.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | Bahar Al Zafran</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;font-family:system-ui;background:#6e0f18;color:#fbf7f0;padding:1rem"><h1>This page isn't here</h1><p><a style="color:#f2aa1d" href="/">Go to the shop's home page</a> · <a style="color:#f2aa1d" href="/ar" lang="ar">الصفحة الرئيسية</a></p>`,
);

let robots = "User-agent: *\nAllow: /\n";
if (origin) {
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(paths)
      .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
  );
  robots += `Sitemap: ${origin}/sitemap.xml\n`;
}
await writeFile("dist/robots.txt", robots);
await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered en + ar${origin ? ` for ${origin}` : " (set SITE_URL to add canonical links and a sitemap)"}`);
