import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBook } from "../api.js";
import Rating from "../components/Rating.jsx";
import Reviews from "../components/Reviews.jsx";

function formatDate(date) {
  if (!date) return "Not listed";
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    year: "numeric", month: "long", day: "numeric"
  });
}

export default function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getBook(id)
      .then((data) => { if (active) setBook(data); })
      .catch((requestError) => {
        if (!active) return;
        if (requestError.response?.status === 404) setError("We couldn't find that book.");
        else setError("Could not load this book. Check your connection and try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function refreshRating() {
    try {
      const updated = await getBook(id);
      setBook(current => current?.id === updated.id ? updated : current);
    } catch { /* Review is saved; the rating will refresh on the next visit. */ }
  }

  if (loading) return <section className="message-page"><p className="status-message">Loading book...</p></section>;
  if (error) return (
    <section className="message-page">
      <h1>Book unavailable</h1>
      <p>{error}</p>
      <Link className="text-link" to="/">Back to catalogue</Link>
    </section>
  );

  return (
    <section className="details-wrap">
      <Link className="back-link" to="/">← Back to catalogue</Link>
      <div className="details-layout">
        <div className="details-cover-wrap">
          {book.cover_url ? (
            <img className="details-cover" src={book.cover_url} alt={`Cover of ${book.title}`}
              onError={(event) => { event.currentTarget.style.display = "none"; }} />
          ) : null}
          <div className="details-cover-fallback">
            <span>ONLINE BOOKSTORE</span>
            <strong>{book.title}</strong>
            <small>{book.author_name}</small>
          </div>
        </div>
        <article className="details-content">
          <span className="genre-tag">{book.genre_name}</span>
          <p className="eyebrow dark-eyebrow">BOOK DETAILS</p>
          <h1>{book.title}</h1>
          <p className="details-author">By {book.author_name}</p>
          <Rating average={book.average_rating} count={book.review_count} />

          <div className="detail-rule"></div>
          <h2>About this book</h2>
          <p className="description">{book.description}</p>

          <div className="detail-rule"></div>
          <h2>Publication</h2>
          <dl className="metadata">
            <div><dt>Published</dt><dd>{formatDate(book.publish_date)}</dd></div>
            <div><dt>Genre</dt><dd>{book.genre_name}</dd></div>
            <div><dt>Author</dt><dd>{book.author_name}</dd></div>
          </dl>

          {book.author_bio && (
            <>
              <div className="detail-rule"></div>
              <h2>About the author</h2>
              <p className="description">{book.author_bio}</p>
            </>
          )}
        </article>
      </div>
      <Reviews key={book.id} book={book} onReviewAdded={refreshRating} />
    </section>
  );
}
