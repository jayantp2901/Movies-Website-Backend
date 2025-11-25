import dotenv from "dotenv";
dotenv.config();

export const CONFIG = {
  port: process.env.PORT || 5000,
  omdbApiKey: process.env.OMDB_API_KEY,
  cacheTtlMs: parseInt(process.env.CACHE_TTL_MS || "600000", 10),
  cacheMaxItems: parseInt(process.env.CACHE_MAX_ITEMS || "100", 10)
};

if (!CONFIG.omdbApiKey) {
  console.error("❌ OMDB_API_KEY not set in .env");
  process.exit(1);
}
