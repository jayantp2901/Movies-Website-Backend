import express from "express";
import cors from "cors";
import { CONFIG } from "./config.js";
import moviesRouter from "./routes/movies.js";

const app = express();

// Basic middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: false
  })
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Movies routes
app.use("/api/movies", moviesRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Global error handler (minimal)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(CONFIG.port, () => {
  console.log(`Server running at Port ${CONFIG.port}`);
});
