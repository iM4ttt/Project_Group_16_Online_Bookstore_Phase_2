export default function Rating({ average = 0, count = 0 }) {
  const rating = Math.max(0, Math.min(5, Number(average) || 0));
  return <div className="rating-summary">
    <span className="rating-stars" aria-hidden="true">★★★★★<span style={{ width: `${rating * 20}%` }}>★★★★★</span></span>
    <span>{count ? `${rating.toFixed(1)} (${count} ${count === 1 ? "review" : "reviews"})` : "Not rated yet"}</span>
  </div>;
}
