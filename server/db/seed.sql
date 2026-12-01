-- Seed data: 35 real, published books. Safe to run more than once.

INSERT INTO genres (name) VALUES
('Adventure'),
('Classic'),
('Dystopian'),
('Fantasy'),
('Historical Fiction'),
('Horror'),
('Mystery'),
('Nonfiction'),
('Science Fiction')
ON CONFLICT (name) DO NOTHING;


INSERT INTO authors (name, bio) VALUES ('J.R.R. Tolkien', 'J.R.R. Tolkien (1892–1973) was an English writer, philologist, and university professor best known for creating Middle-earth.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('J.K. Rowling', 'J.K. Rowling is a British author best known for the Harry Potter fantasy series.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('George R.R. Martin', 'George R.R. Martin is an American novelist and short-story writer known for epic fantasy and science fiction.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Patrick Rothfuss', 'Patrick Rothfuss is an American fantasy author known for The Kingkiller Chronicle.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Frank Herbert', 'Frank Herbert (1920–1986) was an American science-fiction author best known for the Dune series.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Andy Weir', 'Andy Weir is an American novelist known for science-based science fiction.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Ursula K. Le Guin', 'Ursula K. Le Guin (1929–2018) was an American author known for influential science fiction and fantasy.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Ray Bradbury', 'Ray Bradbury (1920–2012) was an American author known for speculative fiction, including Fahrenheit 451.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('George Orwell', 'George Orwell (1903–1950) was an English novelist and essayist whose work often examined politics and authoritarianism.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Aldous Huxley', 'Aldous Huxley (1894–1963) was an English writer and philosopher best known for Brave New World.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Margaret Atwood', 'Margaret Atwood is a Canadian poet and novelist whose work includes speculative and historical fiction.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Harper Lee', 'Harper Lee (1926–2016) was an American novelist best known for To Kill a Mockingbird.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Jane Austen', 'Jane Austen (1775–1817) was an English novelist known for her observations of social class, manners, and relationships.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Charlotte Brontë', 'Charlotte Brontë (1816–1855) was an English novelist and poet, best known for Jane Eyre.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('F. Scott Fitzgerald', 'F. Scott Fitzgerald (1896–1940) was an American novelist and short-story writer associated with the Jazz Age.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Herman Melville', 'Herman Melville (1819–1891) was an American novelist and poet best known for Moby-Dick.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Alex Michaelides', 'Alex Michaelides is a British-Cypriot author and screenwriter known for psychological thrillers.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Arthur Conan Doyle', 'Arthur Conan Doyle (1859–1930) was a Scottish writer and physician who created Sherlock Holmes.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Agatha Christie', 'Agatha Christie (1890–1976) was an English writer famous for detective novels and mystery stories.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Stieg Larsson', 'Stieg Larsson (1954–2004) was a Swedish journalist and author of the Millennium crime-fiction series.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Stephen King', 'Stephen King is an American author known for horror, supernatural fiction, suspense, and fantasy.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Mary Shelley', 'Mary Shelley (1797–1851) was an English novelist whose novel Frankenstein is a foundational work of science fiction.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Bram Stoker', 'Bram Stoker (1847–1912) was an Irish author best known for the Gothic novel Dracula.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Shirley Jackson', 'Shirley Jackson (1916–1965) was an American writer known for psychological suspense and horror.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Markus Zusak', 'Markus Zusak is an Australian author known internationally for The Book Thief.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Anthony Doerr', 'Anthony Doerr is an American novelist and short-story writer, known for All the Light We Cannot See.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Kristin Hannah', 'Kristin Hannah is an American novelist whose work often explores family, relationships, and historical events.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Paulo Coelho', 'Paulo Coelho is a Brazilian novelist known for philosophical and spiritual themes.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Yann Martel', 'Yann Martel is a Canadian author best known for the novel Life of Pi.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Robert Louis Stevenson', 'Robert Louis Stevenson (1850–1894) was a Scottish novelist, poet, and travel writer.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;

INSERT INTO authors (name, bio) VALUES ('Jon Krakauer', 'Jon Krakauer is an American writer and mountaineer known for narrative nonfiction.') ON CONFLICT (name) DO UPDATE SET bio = EXCLUDED.bio;



INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Hobbit', a.id, g.id, 'A reluctant hobbit joins a dangerous journey with a company of dwarves to reclaim their homeland and treasure from a dragon.', '1937-09-21'::date, 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.R.R. Tolkien' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Hobbit' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Fellowship of the Ring', a.id, g.id, 'Frodo Baggins inherits a powerful ring and begins a perilous journey to keep it from the Dark Lord Sauron.', '1954-07-29'::date, 'https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.R.R. Tolkien' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Fellowship of the Ring' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Two Towers', a.id, g.id, 'The members of the Fellowship continue their separate struggles as the shadow of war spreads across Middle-earth.', '1954-11-11'::date, 'https://covers.openlibrary.org/b/isbn/9780547928203-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.R.R. Tolkien' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Two Towers' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Return of the King', a.id, g.id, 'The final battle for Middle-earth approaches as Frodo and Sam make their way toward Mount Doom.', '1955-10-20'::date, 'https://covers.openlibrary.org/b/isbn/9780547928197-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.R.R. Tolkien' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Return of the King' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Harry Potter and the Sorcerer''s Stone', a.id, g.id, 'An orphan discovers he is a wizard and begins his education at Hogwarts School of Witchcraft and Wizardry.', '1997-06-26'::date, 'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.K. Rowling' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Harry Potter and the Sorcerer''s Stone' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Harry Potter and the Chamber of Secrets', a.id, g.id, 'Harry returns to Hogwarts, where a mysterious force is petrifying students and a hidden chamber has been opened.', '1998-07-02'::date, 'https://covers.openlibrary.org/b/isbn/9780439064866-L.jpg'
FROM authors a, genres g WHERE a.name = 'J.K. Rowling' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Harry Potter and the Chamber of Secrets' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'A Game of Thrones', a.id, g.id, 'Noble families struggle for power in a kingdom where political danger and an ancient threat grow beyond the Wall.', '1996-08-06'::date, 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg'
FROM authors a, genres g WHERE a.name = 'George R.R. Martin' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'A Game of Thrones' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Name of the Wind', a.id, g.id, 'A gifted young musician and magician recounts the events that shaped his remarkable and troubled life.', '2007-03-27'::date, 'https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg'
FROM authors a, genres g WHERE a.name = 'Patrick Rothfuss' AND g.name = 'Fantasy'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Name of the Wind' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Dune', a.id, g.id, 'Paul Atreides arrives on the desert planet Arrakis, where control of a valuable resource shapes the fate of an empire.', '1965-08-01'::date, 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg'
FROM authors a, genres g WHERE a.name = 'Frank Herbert' AND g.name = 'Science Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Dune' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Martian', a.id, g.id, 'Stranded alone on Mars, astronaut Mark Watney must use science and ingenuity to survive until rescue is possible.', '2011-09-27'::date, 'https://covers.openlibrary.org/b/isbn/9780553418026-L.jpg'
FROM authors a, genres g WHERE a.name = 'Andy Weir' AND g.name = 'Science Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Martian' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Left Hand of Darkness', a.id, g.id, 'An envoy visits a world whose inhabitants can change gender, challenging his assumptions about identity and society.', '1969-03-01'::date, 'https://covers.openlibrary.org/b/isbn/9780441478125-L.jpg'
FROM authors a, genres g WHERE a.name = 'Ursula K. Le Guin' AND g.name = 'Science Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Left Hand of Darkness' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Fahrenheit 451', a.id, g.id, 'In a future society where books are outlawed, a fireman begins questioning the system he once enforced.', '1953-10-19'::date, 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg'
FROM authors a, genres g WHERE a.name = 'Ray Bradbury' AND g.name = 'Science Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Fahrenheit 451' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT '1984', a.id, g.id, 'Winston Smith struggles to preserve independent thought in a totalitarian state built on surveillance and manipulation.', '1949-06-08'::date, 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg'
FROM authors a, genres g WHERE a.name = 'George Orwell' AND g.name = 'Dystopian'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = '1984' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Brave New World', a.id, g.id, 'A technologically engineered society maintains stability at the cost of freedom, individuality, and deep human connection.', '1932-01-01'::date, 'https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg'
FROM authors a, genres g WHERE a.name = 'Aldous Huxley' AND g.name = 'Dystopian'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Brave New World' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Handmaid''s Tale', a.id, g.id, 'Offred recounts life under a theocratic regime that controls women''s bodies and reproductive choices.', '1985-08-17'::date, 'https://covers.openlibrary.org/b/isbn/9780385490818-L.jpg'
FROM authors a, genres g WHERE a.name = 'Margaret Atwood' AND g.name = 'Dystopian'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Handmaid''s Tale' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'To Kill a Mockingbird', a.id, g.id, 'Through the eyes of Scout Finch, a Southern town confronts racial injustice, empathy, and moral courage.', '1960-07-11'::date, 'https://covers.openlibrary.org/b/isbn/9780060935467-L.jpg'
FROM authors a, genres g WHERE a.name = 'Harper Lee' AND g.name = 'Classic'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'To Kill a Mockingbird' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Pride and Prejudice', a.id, g.id, 'Elizabeth Bennet navigates family expectations, first impressions, and the possibility of love in Regency England.', '1813-01-28'::date, 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg'
FROM authors a, genres g WHERE a.name = 'Jane Austen' AND g.name = 'Classic'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Pride and Prejudice' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Jane Eyre', a.id, g.id, 'An independent young woman seeks belonging and love while confronting secrets at Thornfield Hall.', '1847-10-16'::date, 'https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg'
FROM authors a, genres g WHERE a.name = 'Charlotte Brontë' AND g.name = 'Classic'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Jane Eyre' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Great Gatsby', a.id, g.id, 'Nick Carraway observes the wealth, longing, and disillusionment surrounding the mysterious Jay Gatsby.', '1925-04-10'::date, 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg'
FROM authors a, genres g WHERE a.name = 'F. Scott Fitzgerald' AND g.name = 'Classic'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Great Gatsby' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Moby-Dick', a.id, g.id, 'Ishmael joins Captain Ahab''s obsessive pursuit of the white whale across the oceans.', '1851-10-18'::date, 'https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg'
FROM authors a, genres g WHERE a.name = 'Herman Melville' AND g.name = 'Classic'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Moby-Dick' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Silent Patient', a.id, g.id, 'A psychotherapist becomes determined to uncover why a famous painter stopped speaking after a shocking act of violence.', '2019-02-05'::date, 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg'
FROM authors a, genres g WHERE a.name = 'Alex Michaelides' AND g.name = 'Mystery'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Silent Patient' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Hound of the Baskervilles', a.id, g.id, 'Sherlock Holmes investigates a family curse and a mysterious death on the bleak Devon moors.', '1902-04-01'::date, 'https://covers.openlibrary.org/b/isbn/9780451528018-L.jpg'
FROM authors a, genres g WHERE a.name = 'Arthur Conan Doyle' AND g.name = 'Mystery'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Hound of the Baskervilles' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'And Then There Were None', a.id, g.id, 'Ten strangers are invited to an isolated island, where a mysterious host accuses them of past crimes.', '1939-11-06'::date, 'https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg'
FROM authors a, genres g WHERE a.name = 'Agatha Christie' AND g.name = 'Mystery'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'And Then There Were None' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Girl with the Dragon Tattoo', a.id, g.id, 'A journalist and a brilliant hacker investigate the disappearance of a wealthy family''s young relative.', '2005-08-01'::date, 'https://covers.openlibrary.org/b/isbn/9780307454546-L.jpg'
FROM authors a, genres g WHERE a.name = 'Stieg Larsson' AND g.name = 'Mystery'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Girl with the Dragon Tattoo' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Shining', a.id, g.id, 'A family isolated in a mountain hotel faces supernatural forces and the unraveling of a father''s mind.', '1977-01-28'::date, 'https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg'
FROM authors a, genres g WHERE a.name = 'Stephen King' AND g.name = 'Horror'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Shining' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Frankenstein', a.id, g.id, 'Victor Frankenstein creates life and must face the consequences of abandoning the being he brought into the world.', '1818-01-01'::date, 'https://covers.openlibrary.org/b/isbn/9780486282114-L.jpg'
FROM authors a, genres g WHERE a.name = 'Mary Shelley' AND g.name = 'Horror'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Frankenstein' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Dracula', a.id, g.id, 'A group of people confronts the ancient vampire Count Dracula as he seeks to extend his influence into England.', '1897-05-26'::date, 'https://covers.openlibrary.org/b/isbn/9780486411095-L.jpg'
FROM authors a, genres g WHERE a.name = 'Bram Stoker' AND g.name = 'Horror'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Dracula' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Haunting of Hill House', a.id, g.id, 'A group gathers at an unsettling mansion to investigate its supernatural reputation, with disturbing results.', '1959-10-16'::date, 'https://covers.openlibrary.org/b/isbn/9780143039983-L.jpg'
FROM authors a, genres g WHERE a.name = 'Shirley Jackson' AND g.name = 'Horror'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Haunting of Hill House' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Book Thief', a.id, g.id, 'A young girl in Nazi Germany finds comfort and resistance through books, friendship, and the power of words.', '2005-03-14'::date, 'https://covers.openlibrary.org/b/isbn/9780375842207-L.jpg'
FROM authors a, genres g WHERE a.name = 'Markus Zusak' AND g.name = 'Historical Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Book Thief' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'All the Light We Cannot See', a.id, g.id, 'The lives of a blind French girl and a German boy intersect during World War II.', '2014-05-06'::date, 'https://covers.openlibrary.org/b/isbn/9781501173219-L.jpg'
FROM authors a, genres g WHERE a.name = 'Anthony Doerr' AND g.name = 'Historical Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'All the Light We Cannot See' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Nightingale', a.id, g.id, 'Two sisters in occupied France take different paths as they struggle to survive and resist during World War II.', '2015-02-03'::date, 'https://covers.openlibrary.org/b/isbn/9781250080400-L.jpg'
FROM authors a, genres g WHERE a.name = 'Kristin Hannah' AND g.name = 'Historical Fiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Nightingale' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'The Alchemist', a.id, g.id, 'A young shepherd travels from Spain toward Egypt in pursuit of a recurring dream and a personal treasure.', '1988-01-01'::date, 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg'
FROM authors a, genres g WHERE a.name = 'Paulo Coelho' AND g.name = 'Adventure'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Alchemist' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Life of Pi', a.id, g.id, 'A teenager survives a shipwreck and finds himself adrift in the Pacific Ocean with a Bengal tiger.', '2001-09-11'::date, 'https://covers.openlibrary.org/b/isbn/9780156027328-L.jpg'
FROM authors a, genres g WHERE a.name = 'Yann Martel' AND g.name = 'Adventure'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Life of Pi' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Treasure Island', a.id, g.id, 'Young Jim Hawkins joins a voyage in search of buried treasure, but the crew hides dangerous secrets.', '1883-11-14'::date, 'https://covers.openlibrary.org/b/isbn/9780141321004-L.jpg'
FROM authors a, genres g WHERE a.name = 'Robert Louis Stevenson' AND g.name = 'Adventure'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Treasure Island' AND author_id = a.id);

INSERT INTO books (title, author_id, genre_id, description, publish_date, cover_url)
SELECT 'Into the Wild', a.id, g.id, 'The author reconstructs the journey of Christopher McCandless, who abandoned conventional life to travel into the Alaskan wilderness.', '1996-01-01'::date, 'https://covers.openlibrary.org/b/isbn/9780385486804-L.jpg'
FROM authors a, genres g WHERE a.name = 'Jon Krakauer' AND g.name = 'Nonfiction'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Into the Wild' AND author_id = a.id);
