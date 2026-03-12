import fetch from "node-fetch";
import { API_URL } from "./const.js";

export async function fetchSlugs(path) {
  try {
    const res = await fetch(`${API_URL}/${path}`);
    if (!res.ok) return [];
    
    return res.json();
  } catch (err) {
    console.error("Fetch failed:", err);
    return [];
  }
}