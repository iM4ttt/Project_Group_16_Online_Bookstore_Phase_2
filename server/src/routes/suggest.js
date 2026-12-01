import { Router } from "express";
import pool from "../db.js";
const router = Router();
router.get("/", async (req, res) => {
  const q = req.query.q ?? "";
  if (typeof q !== "string" || q.length > 300) return res.status(400).json({ error: "Invalid search query" });
  if (!q.trim()) return res.json([]);
  const prefix = q.trim().replace(/[\\%_]/g, "\\$&");
  try {
    const result = await pool.query(`
      SELECT label, type FROM (
        SELECT DISTINCT title AS label, 'title' AS type FROM books WHERE title ILIKE $1
        UNION
        SELECT name AS label, 'author' AS type FROM authors WHERE name ILIKE $1
      ) matches
      ORDER BY CASE WHEN label ILIKE $2 THEN 0 ELSE 1 END, label, type LIMIT 5`, [`%${prefix}%`, `${prefix}%`]);
    res.json(result.rows);
  } catch (error) {
    console.error("Suggestions failed:", error);
    res.status(500).json({ error: "Could not retrieve suggestions" });
  }
});
export default router;
