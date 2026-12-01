import { Link } from "react-router-dom";
import Rating from "./Rating.jsx";

function formatYear(date) {
  if (!date) return "Publication date unavailable";
  return date.slice(0, 4);
}

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="cover-link" aria-label={`View ${book.title}`}>
        {book.cover_url ? (
          <img className="book-cover" src={book.cover_url} alt={`Cover of ${book.title}`}
            onError={(event) => { event.currentTarget.style.display = "none"; }} />
        ) : null}
        <div className="cover-fallback">
          <span className="fallback-small">ONLINE BOOKSTORE</span>
          <strong>{book.title}</strong>
          <span>{book.author_name}</span>
        </div>
      </Link>
      <div className="book-card-info">
        <span className="genre-tag">{book.genre_name}</span>
        <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
        <p className="book-author">by {book.author_name}</p>
        <p className="book-year">{formatYear(book.publish_date)}</p>
        <Rating average={book.average_rating} count={book.review_count} />
        <Link className="card-link" to={`/books/${book.id}`}>View details <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
