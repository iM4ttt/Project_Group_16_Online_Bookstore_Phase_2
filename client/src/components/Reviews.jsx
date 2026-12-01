import { useEffect, useState } from "react";
import { getReviews, submitReview } from "../api.js";
import Rating from "./Rating.jsx";

export default function Reviews({ book, onReviewAdded }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setLoadError("");
    getReviews(book.id, controller.signal)
      .then(data => { if (!controller.signal.aborted) setReviews(data); })
      .catch(() => { if (!controller.signal.aborted) setLoadError("Could not load reviews. Please try again."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [book.id, revision]);

  async function handleSubmit(event) {
    event.preventDefault(); setFormError(""); setNotice("");
    if (!name.trim() || !comment.trim() || rating < 1 || rating > 5) {
      setFormError("Please enter your name, select a star rating, and write a review."); return;
    }
    setSending(true);
    try {
      await submitReview(book.id, { reviewer_name: name.trim(), rating, comment: comment.trim() });
      setName(""); setRating(0); setComment(""); setNotice("Thank you! Your review was added.");
      setRevision(value => value + 1);
      onReviewAdded();
    } catch (error) { setFormError(error.response?.data?.error || "Could not submit your review. Please try again."); }
    finally { setSending(false); }
  }

  return <section className="reviews-section" aria-labelledby="review-heading">
    <div className="review-section-heading"><div><p className="eyebrow dark-eyebrow">THE READER COMMUNITY</p><h2 id="review-heading">Ratings &amp; reviews</h2></div><Rating average={book.average_rating} count={book.review_count} /></div>
    <div className="reviews-layout">
      <div className="review-list">
        <h3>Reader reviews</h3>
        {loading ? <p className="status-message">Loading reviews...</p> : loadError ? <div className="error-message" role="alert">{loadError}<button className="secondary-button" onClick={() => setRevision(v => v + 1)}>Try again</button></div> : reviews.length === 0 ? <div className="empty-state"><h3>No reviews yet</h3><p>Be the first to share your thoughts.</p></div> : reviews.map(review => <article className="review-card" key={review.id}>
          <div className="review-top"><strong>{review.reviewer_name}</strong><time dateTime={review.created_at}>{new Date(review.created_at).toLocaleDateString(undefined, {year:"numeric", month:"short", day:"numeric"})}</time></div>
          <div className="individual-stars" aria-label={`${review.rating} out of 5 stars`}><span aria-hidden="true">{"★".repeat(review.rating)}<span className="unfilled-stars">{"★".repeat(5-review.rating)}</span></span></div>
          <p>{review.comment}</p>
        </article>)}
      </div>
      <form className="review-form" onSubmit={handleSubmit}>
        <h3>Write a review</h3><p>What did you think of this book?</p>
        <label className="filter-label">Your name<input value={name} onChange={e => setName(e.target.value)} maxLength={100} required disabled={sending} placeholder="Your name" /></label>
        <fieldset className="star-fieldset"><legend>Your rating</legend><div className="star-picker">{[1,2,3,4,5].map(n => <label key={n} className={n <= rating ? "selected" : ""}><input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} disabled={sending} required aria-label={`${n} star${n === 1 ? "" : "s"}`} /><span aria-hidden="true">★</span></label>)}<small>{rating ? `${rating}/5` : "Select stars"}</small></div></fieldset>
        <label className="filter-label">Your review<textarea rows={5} maxLength={2000} value={comment} onChange={e => setComment(e.target.value)} required disabled={sending} placeholder="Share your thoughts..." /></label>
        <small className="character-count">{comment.length}/2000</small>
        {formError && <p className="error-message" role="alert">{formError}</p>}{notice && <p className="success-message" role="status">{notice}</p>}
        <button className="primary-button" type="submit" disabled={sending}>{sending ? "Submitting…" : "Submit review"}</button>
      </form>
    </div>
  </section>;
}
