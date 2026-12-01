# Online Bookstore — Phase 2

CS 312 · PERN (PostgreSQL, Express, React, Node.js)

This extends the supplied Phase 1 project: its book data, routes, catalogue, details pages and visual style are retained. Phase 2 adds reader reviews, 1–5 star ratings, aggregate ratings, debounced autocomplete, sorting, combined filters, and validation. No new npm dependencies are required.

## Upgrade your existing Phase 1 database (recommended)

**Do not delete or recreate your database.** Keep the existing `online_bookstore` database and your current PostgreSQL password.

1. Extract this ZIP. Copy your original `server/.env` into the new `server` folder (or copy the new project files into your existing Git repository, preserving `.git` and `server/.env`). Do not publish `.env` to GitHub.
2. Open pgAdmin 4, select the **online_bookstore** database, and open its Query Tool.
3. Open `server/db/phase2.sql` in the Query Tool and execute the entire script (F5). It creates the reviews table and indexes without deleting any existing data. It is safe to run again.
4. Optional: execute `server/db/demo_reviews.sql` for a few explicitly labelled fictional demo reviews so rating filters and sorting can be demonstrated immediately. Otherwise, submit your own reviews from the website.

If using PowerShell and `psql` is on your PATH, run from the project root:

```powershell
psql -U postgres -d online_bookstore -f server/db/phase2.sql
# Optional demo data:
psql -U postgres -d online_bookstore -f server/db/demo_reviews.sql
```

For a **new database only**, create `online_bookstore` in pgAdmin, then execute `server/db/schema.sql` and `server/db/seed.sql` in order. The complete schema already includes Phase 2. The optional demo reviews script can be run afterward.

## Run the application

Requires Node.js 20+ and PostgreSQL 14+. The original uploaded configuration uses API port 5000, database port 5432, database name `online_bookstore`, and user `postgres`.

In a VS Code terminal at the project root:

```powershell
cd server
npm ci
```

If you didn't copy your previous `.env`, create it from the example:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and enter your real PostgreSQL password. Your configuration should look like:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=online_bookstore
DB_USER=postgres
DB_PASSWORD=your_postgres_password
```

Start the backend:

```powershell
npm run dev
```

In a second terminal opened at the project root:

```powershell
cd client
npm ci
npm run dev
```

Visit **http://localhost:5173**. The Vite proxy forwards `/api` to Express at port 5000. The API health check is http://localhost:5000/api/health. Do not open database port 5432 in a browser.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Database connection check |
| GET | `/api/books` | Catalogue, optional sorting and filters |
| GET | `/api/books/:id` | Book details and aggregate rating |
| GET | `/api/search?q=dune` | Case-insensitive title, author or genre search, with optional filters |
| GET | `/api/suggest?q=tol` | Up to five matching titles or author names |
| GET | `/api/genres` | Genre choices for filter sidebar |
| GET | `/api/books/:id/reviews` | Reviews, newest first |
| POST | `/api/books/:id/reviews` | Create a review |

List and search support `sort=title|rating|date|genre`, `order=asc|desc`, repeated `genre` values, `minRating` (0–5), `yearFrom`, and `yearTo`. Filters combine with AND; selected genres combine with OR. Unrated books are shown unless a positive minimum rating is selected; they sort after rated books in either rating order. An empty search returns an empty array, consistent with Phase 1. Example:

`/api/books?genre=Fantasy&genre=Science+Fiction&minRating=4&yearFrom=1900&yearTo=2025&sort=rating&order=desc`

Book list, details and search responses retain their original fields and add `average_rating` (number, 0 if unrated) and `review_count` (integer). The publication date is returned as a date-only string.

Review POST JSON example (use a real book ID):

```json
{"reviewer_name":"Demo Reader","rating":4,"comment":"I enjoyed the story."}
```

Valid submissions return HTTP 201. Missing books return 404, invalid IDs/ratings/empty reviews return 400, and unexpected database errors return 500. Reviews are stored in PostgreSQL, not browser storage. The form uses a reviewer name, not an account; authentication is not part of the Phase 2 task list.

## Test the project

From `server` after `npm ci`:

```powershell
npm test
npm run test:integration
```

`npm test` runs query construction and HTTP route tests with a mocked database. `npm run test:integration` requires your real PostgreSQL database, the migration, and seeded books. It starts its own temporary API server, submits one temporary review, verifies its aggregate/filter results, and removes that exact review in a finally block. Run it without other users submitting reviews concurrently.

From `client`, after `npm ci`, run `npm run build` for the production build.

### Manual demonstration checklist

- Open the catalogue; verify covers, authors, publication years, genres and star averages.
- Type a partial title or author (e.g. `tol`) and wait 300 ms; choose a suggestion or search normally by genre.
- Select multiple genres, a minimum rating and a publication year range. Change sort order and clear the filters.
- Open a book, verify the existing details and review list; submit a name, star rating and comment. Verify the new review and updated average/count, reload, and return to the catalogue.
- Try invalid review input and an impossible year range; verify validation. Test a missing book and empty search results.

## Phase 2 proposal task mapping (all 15 individual tasks)

| Proposal task | Implementation |
|---|---|
| Student 1 #1: reviews table | `server/db/phase2.sql`, `schema.sql` |
| Student 1 #2: AVG/COUNT with GROUP BY | `server/src/routes/catalogue.js` |
| Student 1 #3: title/author/genre indexes | SQL migration; original B-tree/unique indexes plus optional pg_trgm GIN indexes |
| Student 1 #4: input validation | `server/src/routes/books.js`, `catalogue.js` |
| Student 1 #5: testing and bug fixes | `server/test/`, manual checklist; live database test must be run locally |
| Student 1 #1: GET/POST reviews | `server/src/routes/books.js` |
| Student 1 #2: top 5 suggestions | `server/src/routes/suggest.js` |
| Student 1 #3: sorting | `server/src/routes/catalogue.js` |
| Student 1 #4: filtering | `server/src/routes/catalogue.js` |
| Student 1 #5: rating/count in API | shared catalogue query for list, search and details |
| Student 1 #1: review display | `client/src/components/Reviews.jsx` |
| Student 1 #2: review form, star picker, refresh | `Reviews.jsx`, `BookDetailsPage.jsx`, `api.js` |
| Student 1 #3: debounced suggestions | `client/src/pages/HomePage.jsx` |
| Student 1 #4: sort and filter controls | `HomePage.jsx` |
| Student 1 #5: rating stars and styling | `Rating.jsx`, `BookCard.jsx`, `BookDetailsPage.jsx`, `styles.css` |

## Troubleshooting

- **Relation reviews does not exist:** execute `phase2.sql` in the correct database.
- **Password authentication failed:** copy your existing `.env` or enter your correct password; never commit it.
- **Frontend cannot reach API:** start the backend on port 5000 and frontend on 5173. If changing the backend port, update `client/vite.config.js` too.
- **No rated books:** submit reviews or run the optional labelled demo review seed script.
- **pg_trgm unavailable:** the migration falls back to the original standard indexes; functionality still works.

The ZIP intentionally excludes `.git`, `node_modules`, build output and the private `.env`. The lockfiles are retained for reproducible installs.
