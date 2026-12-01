import pool from "../db.js";

// One grouped aggregate per book, shared by list, search and details.
const base = `
  SELECT b.id, b.title, b.description, b.publish_date::text AS publish_date,
    b.cover_url, a.id AS author_id, a.name AS author_name, a.bio AS author_bio,
    g.id AS genre_id, g.name AS genre_name,
    COALESCE(r.average_rating, 0)::float AS average_rating,
    COALESCE(r.review_count, 0)::int AS review_count
  FROM books b
  JOIN authors a ON b.author_id = a.id
  JOIN genres g ON b.genre_id = g.id
  LEFT JOIN (
    SELECT book_id, AVG(rating) AS average_rating, COUNT(*) AS review_count
    FROM reviews GROUP BY book_id
  ) r ON b.id = r.book_id`;

const sorts = { title: "b.title", rating: "r.average_rating", date: "b.publish_date", genre: "g.name" };
function invalid(message) { const error = new Error(message); error.status = 400; throw error; }
function numberParam(value, name, min, max, integer = false) {
  if (value === undefined || value === "") return undefined;
  if (typeof value !== "string" || !value.trim()) invalid(`${name} must be a number`);
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) invalid(`Invalid ${name}`);
  return n;
}
export function catalogueQuery(params) {
  const values = [], clauses = [];
  const bind = (value) => { values.push(value); return `$${values.length}`; };
  const q = params.q ?? "";
  if (typeof q !== "string" || q.length > 300) invalid("Invalid search query");
  if (q.trim()) {
    // Escape LIKE wildcard characters so the user's text is treated literally.
    const pattern = bind(`%${q.trim().replace(/[\\%_]/g, "\\$&")}%`);
    clauses.push(`(b.title ILIKE ${pattern} OR a.name ILIKE ${pattern} OR g.name ILIKE ${pattern})`);
  }
  const genres = params.genre === undefined ? [] : Array.isArray(params.genre) ? params.genre : [params.genre];
  if (genres.some(g => typeof g !== "string" || !g.trim() || g.length > 100)) invalid("Invalid genre");
  if (genres.length) clauses.push(`LOWER(g.name) = ANY(${bind(genres.map(g => g.trim().toLowerCase()))}::text[])`);
  const rating = numberParam(params.minRating, "minimum rating", 0, 5);
  const from = numberParam(params.yearFrom, "start year", 1, 9999, true);
  const to = numberParam(params.yearTo, "end year", 1, 9999, true);
  if (from !== undefined && to !== undefined && from > to) invalid("Start year must not exceed end year");
  if (rating > 0) clauses.push(`r.average_rating >= ${bind(rating)}`);
  if (from !== undefined) clauses.push(`EXTRACT(YEAR FROM b.publish_date) >= ${bind(from)}`);
  if (to !== undefined) clauses.push(`EXTRACT(YEAR FROM b.publish_date) <= ${bind(to)}`);
  const sort = params.sort ?? "title", order = params.order ?? "asc";
  if (typeof sort !== "string" || !Object.hasOwn(sorts, sort)) invalid("Invalid sort field");
  if (order !== "asc" && order !== "desc") invalid("Invalid sort order");
  return { text: `${base}${clauses.length ? ` WHERE ${clauses.join(" AND ")}` : ""}
    ORDER BY ${sorts[sort]} ${order.toUpperCase()} NULLS LAST, b.title ASC, b.id ASC`, values };
}
export async function listBooks(req, res) {
  try { res.json((await pool.query(catalogueQuery(req.query))).rows); }
  catch (error) {
    if (error.status === 400) return res.status(400).json({ error: error.message });
    console.error("Catalogue query failed:", error);
    res.status(500).json({ error: "Could not retrieve books" });
  }
}
export async function findBook(id) {
  return (await pool.query(`${base} WHERE b.id = $1`, [id])).rows[0];
}
