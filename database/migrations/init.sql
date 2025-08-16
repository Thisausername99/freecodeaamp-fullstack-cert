CREATE TABLE shorten_urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orginal_url TEXT NOT NULL,
    shorten_url TEXT NOT NULL UNIQUE
);