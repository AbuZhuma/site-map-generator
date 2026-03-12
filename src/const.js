import dotenv from "dotenv";
dotenv.config();

export const SITE_URL = process.env.SITE_URL || "https://sxodim.uz";
export const SITEMAP_PATH = process.env.SITEMAP_PATH || "./sitemap.xml";
export const API_URL = process.env.SLUGS_API || "https://api.sxodim.uz/v1/sitemap/events";
export const PORT = process.env.PORT || 3000;