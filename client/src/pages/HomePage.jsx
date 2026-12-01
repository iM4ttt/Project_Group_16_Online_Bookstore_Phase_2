import { useEffect, useState } from "react";
import { getBooks, searchBooks, getGenres, getSuggestions } from "../api.js";
import BookCard from "../components/BookCard.jsx";

const defaults = { genre: [], minRating: "", yearFrom: "", yearTo: "", sort: "title", order: "asc" };
export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [filters, setFilters] = useState(defaults);
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const invalidYears = filters.yearFrom && filters.yearTo && Number(filters.yearFrom) > Number(filters.yearTo);

  useEffect(() => {
    const controller = new AbortController();
    getGenres(controller.signal).then(setGenres).catch(() => { if (!controller.signal.aborted) setGenreError("Could not load genres."); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (invalidYears) { setLoading(false); setBooks([]); setError("Start year must not exceed end year."); return; }
    const controller = new AbortController();
    setLoading(true); setError("");
    const timeout = setTimeout(() => {
      const request = appliedQuery ? searchBooks(appliedQuery, filters, controller.signal) : getBooks(filters, controller.signal);
      request
        .then(data => { if (!controller.signal.aborted) setBooks(data); })
        .catch(err => { if (!controller.signal.aborted) { setBooks([]); setError(err.response?.data?.error || "Could not load books. Check that the API and database are running."); } })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 150);
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [appliedQuery, filters, invalidYears]);

  useEffect(() => {
    setSuggestions([]); setActiveSuggestion(-1);
    if (!suggestOpen || !query.trim()) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      getSuggestions(query.trim(), controller.signal).then(data => { if (!controller.signal.aborted) setSuggestions(data); }).catch(() => {});
    }, 300);
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [query, suggestOpen]);

  function runSearch(value) {
    setQuery(value); setAppliedQuery(value.trim()); setSuggestOpen(false);
  }
  function handleSearch(event) {
    event.preventDefault();
    runSearch(activeSuggestion >= 0 && suggestOpen && suggestions[activeSuggestion] ? suggestions[activeSuggestion].label : query);
  }
  function handleKeys(event) {
    if (event.key === "Escape") { setSuggestOpen(false); return; }
    if (!suggestOpen || !suggestions.length) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActiveSuggestion(i => (i + 1) % suggestions.length); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActiveSuggestion(i => i <= 0 ? suggestions.length - 1 : i - 1); }
  }
  function updateFilter(key, value) { setFilters(previous => ({ ...previous, [key]: value })); }
  function toggleGenre(name) { setFilters(previous => ({ ...previous, genre: previous.genre.includes(name) ? previous.genre.filter(g => g !== name) : [...previous.genre, name] })); }
  function reset() { runSearch(""); setFilters(defaults); }

  return <>
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">A WORLD OF STORIES</p>
        <h1>Find your next<br /><em>great read.</em></h1>
        <p className="hero-copy">Explore the catalogue, discover new authors, and find a book worth getting lost in.</p>
        <div className="search-wrap" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setSuggestOpen(false); }}>
          <form className="search-form" onSubmit={handleSearch}>
            <label className="sr-only" htmlFor="book-search">Search by title, author, or genre</label>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input id="book-search" type="search" maxLength={300} value={query} autoComplete="off"
              role="combobox" aria-autocomplete="list" aria-expanded={suggestOpen && suggestions.length > 0}
              aria-controls="suggestions" aria-activedescendant={suggestOpen && activeSuggestion >= 0 ? `suggestion-${activeSuggestion}` : undefined}
              onFocus={() => setSuggestOpen(true)} onKeyDown={handleKeys}
              onChange={event => { setQuery(event.target.value); setSuggestOpen(true); setActiveSuggestion(-1); }}
              placeholder="Search by title, author, or genre..." />
            <button type="submit">Search</button>
          </form>
          {suggestOpen && suggestions.length > 0 && <ul className="suggestions" id="suggestions" role="listbox">
            {suggestions.map((item, i) => <li key={`${item.type}-${item.label}`} id={`suggestion-${i}`} role="option" aria-selected={activeSuggestion === i}>
              <button type="button" className={activeSuggestion === i ? "active" : ""} onMouseDown={event => event.preventDefault()} onClick={() => runSearch(item.label)}>{item.label}<small>{item.type}</small></button>
            </li>)}
          </ul>}
        </div>
        <p className="search-hint">Try a book title, an author's name, or a genre.</p>
      </div>
      <div className="hero-decoration" aria-hidden="true"><div className="decor-book decor-book-one"/><div className="decor-book decor-book-two"/><div className="decor-book decor-book-three"/></div>
    </section>
    <section className="catalogue section-wrap">
      <div className="section-heading"><div><p className="eyebrow dark-eyebrow">THE COLLECTION</p><h2>{appliedQuery ? `Results for “${appliedQuery}”` : "Explore the catalogue"}</h2></div></div>
      <div className="catalogue-layout">
        <aside className="filter-panel">
          <div className="filter-heading"><h3>Filters</h3><button type="button" className="reset-link" onClick={reset}>Reset all</button></div>
          <fieldset><legend>Genre</legend>{genreError && <p role="alert">{genreError}</p>}{genres.map(g => <label className="check-row" key={g.id}><input type="checkbox" checked={filters.genre.includes(g.name)} onChange={() => toggleGenre(g.name)} />{g.name}</label>)}</fieldset>
          <label className="filter-label">Minimum rating<select value={filters.minRating} onChange={e => updateFilter("minRating", e.target.value)}><option value="">Any rating</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} star{n === 1 ? "" : "s"} &amp; up</option>)}</select></label>
          <fieldset><legend>Publication year</legend><label className="filter-label">From<input type="number" min="1" max="9999" placeholder="e.g. 1900" value={filters.yearFrom} onChange={e => updateFilter("yearFrom", e.target.value)} /></label><label className="filter-label">To<input type="number" min="1" max="9999" placeholder="e.g. 2025" value={filters.yearTo} onChange={e => updateFilter("yearTo", e.target.value)} /></label></fieldset>
        </aside>
        <div className="catalogue-results">
          <div className="results-toolbar"><span className="book-count" aria-live="polite">{loading ? "Loading…" : `${books.length} ${books.length === 1 ? "book" : "books"}`}</span><label>Sort by <select value={`${filters.sort}:${filters.order}`} onChange={e => { const [sort, order] = e.target.value.split(":"); setFilters(p => ({ ...p, sort, order })); }}>
            <option value="title:asc">Title (A–Z)</option><option value="title:desc">Title (Z–A)</option><option value="rating:desc">Highest rated</option><option value="rating:asc">Lowest rated</option><option value="date:desc">Newest first</option><option value="date:asc">Oldest first</option><option value="genre:asc">Genre (A–Z)</option><option value="genre:desc">Genre (Z–A)</option>
          </select></label></div>
          {error ? <div className="error-message" role="alert">{error}</div> : loading ? <div className="status-message">Loading books...</div> : books.length ? <div className="book-grid">{books.map(book => <BookCard key={book.id} book={book} />)}</div> : <div className="empty-state"><span className="empty-icon">⌕</span><h3>No books found</h3><p>Try another search or adjust the filters.</p><button className="secondary-button" onClick={reset}>Show all books</button></div>}
        </div>
      </div>
    </section>
  </>;
}
