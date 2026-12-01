// Run against your real PostgreSQL database after applying phase2.sql.
// Starts a temporary API server, creates one test review, and removes that review afterward.
import assert from "node:assert/strict";
import app from "../src/app.js";
import pool from "../src/db.js";
const server = app.listen(0,"127.0.0.1");
let createdId;
try {
  await new Promise(resolve=>server.once("listening",resolve));
  const origin=`http://127.0.0.1:${server.address().port}`;
  async function req(path,status=200,body) {
    const response=await fetch(origin+path,body===undefined?{}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const data=await response.json();
    assert.equal(response.status,status,`${path}: ${JSON.stringify(data)}`); return data;
  }
  assert.equal((await req("/api/health")).database,"connected");
  const all=await req("/api/books"); assert.ok(all.length,"Seed the database first");
  const book=all.find(b=>b.publish_date) || all[0];
  const detail=await req(`/api/books/${book.id}`);
  const before=await req(`/api/books/${book.id}/reviews`);
  assert.equal(detail.review_count,before.length);
  const genres=await req("/api/genres"); assert.ok(genres.some(g=>g.name===book.genre_name));
  assert.ok((await req(`/api/search?q=${encodeURIComponent(book.title)}`)).some(b=>b.id===book.id));
  const suggestions=await req(`/api/suggest?q=${encodeURIComponent(book.title.slice(0,3))}`); assert.ok(suggestions.length>0 && suggestions.length<=5);
  await req(`/api/books/${book.id}/reviews`,400,{reviewer_name:"Test",rating:7,comment:"Invalid"});
  const review=await req(`/api/books/${book.id}/reviews`,201,{reviewer_name:"Integration test",rating:5,comment:"Temporary integration test review"});
  createdId=review.id;
  const after=await req(`/api/books/${book.id}/reviews`); assert.equal(after.length,before.length+1);
  const updated=await req(`/api/books/${book.id}`); assert.equal(updated.review_count,after.length);
  assert.ok(Math.abs(updated.average_rating-after.reduce((s,r)=>s+r.rating,0)/after.length)<1e-9);
  const filtered=await req(`/api/books?genre=${encodeURIComponent(book.genre_name)}&minRating=1&sort=rating&order=desc`);
  assert.ok(filtered.some(b=>b.id===book.id)); assert.ok(filtered.every(b=>b.genre_name===book.genre_name&&b.average_rating>=1));
  assert.ok(filtered.every((b,i)=>i===0||filtered[i-1].average_rating>=b.average_rating));
  if(book.publish_date) {const year=book.publish_date.slice(0,4); const same=await req(`/api/books?yearFrom=${year}&yearTo=${year}&sort=date&order=asc`);assert.ok(same.some(b=>b.id===book.id));assert.ok(same.every(b=>b.publish_date?.startsWith(year)));}
  await req("/api/books?yearFrom=2025&yearTo=1900",400);
  console.log("Real database integration checks passed.");
} finally {
  try { if(createdId) await pool.query("DELETE FROM reviews WHERE id=$1",[createdId]); }
  finally {await new Promise(resolve=>server.close(resolve)); await pool.end();}
}
