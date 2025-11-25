import axios from "axios";
import { CONFIG } from "./config.js";
import { cache } from "./cache.js";

const OMDB_BASE_URL = "https://www.omdbapi.com/";

async function fetchFromOmdb(params) {
  const url = new URL(OMDB_BASE_URL);
  url.searchParams.set("apikey", CONFIG.omdbApiKey);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, v);
    }
  });

  const cacheKey = url.toString();
  const cached = cache.get(cacheKey);
  if (cached) {
    // console.log("Cache hit:", cacheKey);
    return cached;
  }

  const response = await axios.get(url.toString());
  if (response.status !== 200) {
    throw new Error(`OMDB error: HTTP ${response.status}`);
  }
  const data = response.data;
  if (data.Response === "False") {
    throw new Error(data.Error || "OMDB returned error");
  }

  cache.set(cacheKey, data);
  return data;
}

// Search movies/series by title
export async function searchMovies({ query, page = 1, type }) {
  return fetchFromOmdb({
    s: query,
    page,
    type 
  });
}

// Get movie by imdbID
export async function getMovieDetails(imdbID) {
  return fetchFromOmdb({
    i: imdbID,
    plot: "full"
  });
}
