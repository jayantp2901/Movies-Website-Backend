import express from "express";
import { searchMovies, getMovieDetails } from "../omdbClient.js";

const router = express.Router();

/**
 * GET /api/movies/search?query=...&page=1&type=movie
 */
router.get("/search", async (req, res) => {
  const { query, page = 1, type } = req.query;

  if (!query || query.trim().length < 2) {
    return res.status(400).json({
      error: "Query parameter 'query' must be at least 2 characters."
    });
  }

  try {
    const data = await searchMovies({ query: query.trim(), page, type });
    res.json({
      totalResults: Number(data.totalResults || 0),
      items: (data.Search || []).map(item => ({
        imdbID: item.imdbID,
        title: item.Title,
        year: item.Year,
        type: item.Type,
        poster:
          item.Poster && item.Poster !== "N/A"
            ? item.Poster
            : null
      }))
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch search results." });
  }
});

/**
 * GET /api/movies/:imdbID
 */
router.get("/:imdbID", async (req, res) => {
  const { imdbID } = req.params;

  try {
    const data = await getMovieDetails(imdbID);
    res.json({
      imdbID: data.imdbID,
      title: data.Title,
      year: data.Year,
      rated: data.Rated,
      released: data.Released,
      runtime: data.Runtime,
      genre: data.Genre,
      director: data.Director,
      writer: data.Writer,
      actors: data.Actors,
      plot: data.Plot,
      language: data.Language,
      country: data.Country,
      awards: data.Awards,
      poster: data.Poster !== "N/A" ? data.Poster : null,
      ratings: data.Ratings || [],
      imdbRating: data.imdbRating,
      imdbVotes: data.imdbVotes,
      type: data.Type
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch movie details." });
  }
});

export default router;
