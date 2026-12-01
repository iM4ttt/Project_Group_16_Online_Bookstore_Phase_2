import { Router } from "express";
import pool from "../db.js";
import { listBooks, findBook } from "./catalogue.js";

const router = Router();
router.get("/", listBooks);

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!/^\d+$/.test(value) || !Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ error: "Book ID must be a positive integer" });
  }
  req.bookId = id;
  next();
});

router.get("/:id", async (req, res) => {
  try {
    const book = await findBook(req.bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (error) {
    console.error("Could not retrieve book:", error);
    res.status(500).json({ error: "Could not retrieve book" });
  }
});

router.get("/:id/reviews", async (req, res) => {
  try {
    if (!(await findBook(req.bookId))) return res.status(404).json({ error: "Book not found" });
    const result = await pool.query(`SELECT id, book_id, reviewer_name, rating, comment, created_at
      FROM reviews WHERE book_id = $1 ORDER BY created_at DESC, id DESC`, [req.bookId]);
    res.json(result.rows);
  } catch (error) {
    console.error("Could not retrieve reviews:", error);
    res.status(500).json({ error: "Could not retrieve reviews" });
  }
});

router.post("/:id/reviews", async (req, res) => {
  const { reviewer_name, rating, comment } = req.body ?? {};
  const name = typeof reviewer_name === "string" ? reviewer_name.trim() : "";
  const text = typeof comment === "string" ? comment.trim() : "";
  if (!name || name.length > 100 || !text || text.length > 2000 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Enter a name (1–100 characters), a comment (1–2000 characters), and a whole-number rating from 1 to 5." });
  }
  try {
    // The INSERT only succeeds if the book exists. Foreign key also enforces this.
    const result = await pool.query(`INSERT INTO reviews (book_id, reviewer_name, rating, comment)
      SELECT id, $2, $3, $4 FROM books WHERE id = $1
      RETURNING id, book_id, reviewer_name, rating, comment, created_at`, [req.bookId, name, rating, text]);
    if (!result.rowCount) return res.status(404).json({ error: "Book not found" });
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23503") return res.status(404).json({ error: "Book not found" });
    console.error("Could not submit review:", error);
    res.status(500).json({ error: "Could not submit review" });
  }
});
export default router;
