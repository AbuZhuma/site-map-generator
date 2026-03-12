const fs = require("fs");
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const API = process.env.SLUGS_API;
const SITE_URL = process.env.SITE_URL;
const SITEMAP_PATH = process.env.SITEMAP_PATH;
const PORT = process.env.PORT || 3000;

const app = express();  

async function generateSitemap() {
  try {
    console.log("Generating sitemap...");

    const res = await fetch(API);
    const events = await res.json();

    const urls = events.map((event) => `
  <url>
    <loc>${SITE_URL}/${event.slug}</loc>
    <lastmod>${event.updated_at}</lastmod>
  </url>`);

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

    fs.writeFileSync(SITEMAP_PATH, sitemap);

    console.log("Sitemap saved to:", SITEMAP_PATH);
  } catch (err) {
    console.error("Sitemap generation failed:", err);
  }
}

generateSitemap();

setInterval(generateSitemap, 24 * 60 * 60 * 1000);

app.get("/sitemap.xml", (req, res) => {
  res.setHeader("Content-Type", "application/xml");
  res.sendFile(SITEMAP_PATH);
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});