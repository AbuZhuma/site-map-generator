import { SITE_URL, SITEMAP_PATH } from "./const.js";
import { fetchSlugs } from "./service.js";
import fs from "fs"

export function buildUrl(loc, lastmod, changefreq, priority) {
  return `
  <url>
    <loc>${loc}</loc>
    ${lastmod ? `<lastmod>${new Date(lastmod).toISOString().split('T')[0]}</lastmod>` : ""}
    ${changefreq ? `<changefreq>${changefreq}</changefreq>` : ""}
    ${priority ? `<priority>${priority}</priority>` : ""}
  </url>`;
}

export async function generateSitemap() {
  try {
    console.log("Generating sitemap...");

    const [events, artists, venues] = await Promise.all([
      fetchSlugs("events"),
      fetchSlugs("artists"),
      fetchSlugs("venues"),    
    ]);

    const urls = [];

    urls.push(
      buildUrl(`${SITE_URL}`, null, "daily", "1.0"),
      buildUrl(`${SITE_URL}/category/kontsert`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/teatr`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/detyam`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/sport`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/museu`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/razvitie`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/kino`, null, "daily", "0.8"),
      buildUrl(`${SITE_URL}/category/stend-ap`, null, "daily", "0.8")
    );

    events.forEach((e) => {
      urls.push(
        buildUrl(
          `${SITE_URL}/session/${e.slug}`,
          e.updated_at,
          "daily",
          "0.9"
        )
      );
    });

    artists.forEach((a) => {
      urls.push(
        buildUrl(
          `${SITE_URL}/artist/${a.slug}`,
          e.updated_at,
          "weekly",
          "0.7"
        )
      );
    });

    venues.forEach((v) => {
      urls.push(
        buildUrl(
          `${SITE_URL}/venue/${v.slug}`,
          e.updated_at,
          "weekly",
          "0.6"
        )
      );
    });

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

    fs.writeFileSync(SITEMAP_PATH, sitemap);

    console.log("Sitemap saved:", SITEMAP_PATH);
  } catch (err) {
    console.error("Sitemap generation failed:", err);
  }
}
