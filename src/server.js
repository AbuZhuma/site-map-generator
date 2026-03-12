import express from "express";
import { SITEMAP_PATH, PORT } from "./const.js";
import { generateSitemap } from "./utils.js";

const app = express();

generateSitemap();

setInterval(generateSitemap, 24 * 60 * 60 * 1000);

app.get("/sitemap.xml", (_, res) => {
  res.setHeader("Content-Type", "application/xml");
  res.sendFile(SITEMAP_PATH);
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});