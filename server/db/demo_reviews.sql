-- OPTIONAL: clearly labelled fictional reviews for demonstrating Phase 2.
-- Run after schema.sql (or phase2.sql) and seed.sql. Never required for normal use.
INSERT INTO reviews (book_id, reviewer_name, rating, comment)
SELECT b.id, sample.reviewer_name, sample.rating, sample.comment
FROM books b JOIN (VALUES
  ('Dune', 'Demo Reader A', 5, 'Sample review: I enjoyed the world-building and political intrigue.'),
  ('Dune', 'Demo Reader B', 4, 'Sample review: A fascinating story, though the beginning takes some patience.'),
  ('A Game of Thrones', 'Demo Reader A', 5, 'Sample review: The characters and competing perspectives kept me reading.'),
  ('A Game of Thrones', 'Demo Reader C', 4, 'Sample review: A detailed fantasy world with plenty of surprises.'),
  ('The Hobbit', 'Demo Reader B', 5, 'Sample review: A memorable adventure with a charming central character.'),
  ('Pride and Prejudice', 'Demo Reader C', 3, 'Sample review: I liked the dialogue but found the pacing a little slow.')
) AS sample(title, reviewer_name, rating, comment) ON b.title = sample.title
WHERE NOT EXISTS (SELECT 1 FROM reviews r WHERE r.book_id=b.id AND r.reviewer_name=sample.reviewer_name AND r.comment=sample.comment);
