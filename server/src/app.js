import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import booksRouter from "./routes/books.js";
import searchRouter from "./routes/search.js";
import suggestRouter from "./routes/suggest.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

app.use("/api/books", booksRouter);
app.use("/api/search", searchRouter);
app.use("/api/suggest", suggestRouter);
app.get("/api/genres", async (_req, res) => {
  try { res.json((await pool.query("SELECT id, name FROM genres ORDER BY name")).rows); }
  catch (error) { console.error(error); res.status(500).json({ error: "Could not retrieve genres" }); }
});

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON body" });
  console.error("Unhandled server error:", error);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
