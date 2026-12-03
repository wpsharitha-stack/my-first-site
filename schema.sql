CREATE TABLE IF NOT EXISTS quotes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO quotes (author, text) VALUES 
('Albert Einstein', 'Life is like riding a bicycle. To keep your balance, you must keep moving.'),
('Steve Jobs', 'The only way to do great work is to love what you do.');