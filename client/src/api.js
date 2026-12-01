import axios from "axios";
const api = axios.create({ baseURL: "/api", headers: { "Content-Type": "application/json" } });
function buildParams(filters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else if (value !== "" && value !== undefined) params.set(key, value);
  }
  return params;
}
export async function getBooks(filters = {}, signal) {
  return (await api.get("/books", { params: buildParams(filters), signal })).data;
}
export async function getBook(id, signal) { return (await api.get(`/books/${id}`, { signal })).data; }
export async function searchBooks(query, filters = {}, signal) { return (await api.get("/search", { params: buildParams({ ...filters, q: query }), signal })).data; }
export async function getSuggestions(q, signal) { return (await api.get("/suggest", { params: { q }, signal })).data; }
export async function getGenres(signal) { return (await api.get("/genres", { signal })).data; }
export async function getReviews(id, signal) { return (await api.get(`/books/${id}/reviews`, { signal })).data; }
export async function submitReview(id, review) { return (await api.post(`/books/${id}/reviews`, review)).data; }
