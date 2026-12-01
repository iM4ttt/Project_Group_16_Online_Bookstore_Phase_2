import { Router } from "express";
import { listBooks } from "./catalogue.js";
const router = Router();
// Retain Phase 1 search endpoint and support the same filters as the catalogue.
router.get("/", (req, res) => {
  if (req.query.q === undefined || (typeof req.query.q === "string" && !req.query.q.trim())) return res.json([]);
  return listBooks(req, res);
});
export default router;
