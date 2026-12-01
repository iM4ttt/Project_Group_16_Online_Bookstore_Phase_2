import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import BookDetailsPage from "./pages/BookDetailsPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark">OB</span>
            <span>Online Bookstore</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link to="/">Catalogue</Link>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="*" element={
            <section className="message-page">
              <h1>Page not found</h1>
              <Link className="text-link" to="/">Return to the catalogue</Link>
            </section>
          } />
        </Routes>
      </main>

      <footer className="site-footer">
        <span>Online Bookstore</span>
        <span>CS 312 · Phase 2</span>
      </footer>
    </div>
  );
}
