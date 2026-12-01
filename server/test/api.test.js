import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogueQuery } from "../src/routes/catalogue.js";
import app from "../src/app.js";
import pool from "../src/db.js";

test("catalogue query binds search, genres, minimum rating and years, and allowlists sort", () => {
  const result = catalogueQuery({ q: "Dune", genre: ["Fantasy", "Science Fiction"], minRating: "4", yearFrom: "1900", yearTo: "2020", sort: "rating", order: "desc" });
  assert.deepEqual(result.values, ["%Dune%", ["fantasy", "science fiction"], 4, 1900, 2020]);
  assert.match(result.text, /AVG\(rating\)/); assert.match(result.text, /COUNT\(\*\)/);
  assert.match(result.text, /GROUP BY book_id/);
  assert.match(result.text, /ORDER BY r.average_rating DESC NULLS LAST/);
  assert.match(result.text, /b.title ILIKE \$1 OR a.name ILIKE \$1 OR g.name ILIKE \$1/);
  assert.match(result.text, /LOWER\(g.name\) = ANY\(\$2::text\[\]\)/);
  assert.deepEqual(catalogueQuery({ q: "100%_" }).values, ["%100\\%\\_%"]);
  for (const bad of [{sort:"title; DROP TABLE books"}, {sort:"constructor"}, {order:"up"}, {minRating:"6"}, {yearFrom:"2020",yearTo:"1900"}, {yearFrom:"1.5"}, {q:["a","b"]}, {genre:{bad:"value"}}]) {
    assert.throws(() => catalogueQuery(bad), {status:400});
  }
});

test("Express endpoints and review validation (database mocked)", async () => {
  const book = { id: 1, title: "Dune", genre_name: "Science Fiction", average_rating: 0, review_count: 0 };
  const reviews = [];
  const calls = [];
  const originalQuery = pool.query;
  pool.query = async (sql, values = []) => {
    if (typeof sql === "object") { values = sql.values; sql = sql.text; }
    calls.push({sql,values});
    if (sql === "SELECT 1") return {rows:[{one:1}]};
    if (sql.includes("SELECT id, name FROM genres")) return {rows:[{id:1,name:"Science Fiction"}]};
    if (sql.includes("SELECT label, type")) return {rows:[{label:"Dune",type:"title"}]};
    if (sql.includes("INSERT INTO reviews")) {
      if (values[0] !== 1) return {rows:[],rowCount:0};
      const review = { id: reviews.length+1, book_id: values[0], reviewer_name: values[1], rating: values[2], comment: values[3], created_at: new Date().toISOString() };
      reviews.push(review); book.review_count=reviews.length; book.average_rating=reviews.reduce((sum,r)=>sum+r.rating,0)/reviews.length;
      return {rows:[review],rowCount:1};
    }
    if (sql.includes("FROM reviews WHERE book_id")) return {rows:reviews};
    if (sql.includes("WHERE b.id = $1")) return {rows:values[0] === 1 ? [book] : []};
    if (sql.includes("FROM books b")) return {rows:[book]};
    throw Error(`Unexpected SQL: ${sql}`);
  };
  const server = app.listen(0, "127.0.0.1");
  try {
    await new Promise(resolve => server.once("listening", resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    async function request(path, status=200, body) {
      const result = await fetch(origin+path, body === undefined ? {} : {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      assert.equal(result.status,status,path); return result.json();
    }
    assert.equal((await request("/api/health")).database,"connected");
    assert.equal((await request("/api/genres"))[0].name,"Science Fiction");
    assert.equal((await request("/api/books"))[0].id,1);
    assert.equal((await request("/api/books/1")).review_count,0);
    await request("/api/books/1abc",400); await request("/api/books/999",404);
    assert.deepEqual(await request("/api/search?q="),[]);
    await request("/api/search?q=dune&genre=Science+Fiction&sort=date&order=desc");
    assert.deepEqual(calls.at(-1).values,["%dune%",["science fiction"]]);
    assert.match(calls.at(-1).sql,/ORDER BY b.publish_date DESC/);
    await request("/api/books?sort=bad",400);
    assert.deepEqual(await request("/api/suggest?q="),[]);
    assert.equal((await request("/api/suggest?q=du"))[0].label,"Dune");
    assert.match(calls.at(-1).sql,/LIMIT 5/);
    assert.deepEqual(await request("/api/books/1/reviews"),[]);
    for (const bad of [{reviewer_name:" ",rating:5,comment:"Good"},{reviewer_name:"Tester",rating:6,comment:"Good"},{reviewer_name:"Tester",rating:4.5,comment:"Good"},{reviewer_name:"Tester",rating:4,comment:" "},{reviewer_name:"Tester",rating:"5",comment:"Good"}]) await request("/api/books/1/reviews",400,bad);
    await request("/api/books/999/reviews",404);
    await request("/api/books/999/reviews",404,{reviewer_name:"Tester",rating:5,comment:"Good"});
    const review = await request("/api/books/1/reviews",201,{reviewer_name:" Tester ",rating:5,comment:" Good "});
    assert.equal(review.reviewer_name,"Tester"); assert.equal(review.comment,"Good");
    await request("/api/books/1/reviews",201,{reviewer_name:"Tester",rating:3,comment:"Fine"});
    assert.equal((await request("/api/books/1/reviews")).length,2);
    assert.equal((await request("/api/books/1")).average_rating,4);
    assert.equal((await request("/api/books"))[0].review_count,2);
  } finally {
    pool.query=originalQuery;
    await new Promise(resolve=>server.close(resolve));
    await pool.end();
  }
});
