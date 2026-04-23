const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json()); // For parsing JSON bodies

const DATA_FILE = path.join(__dirname, 'books.json');

// Helper: read books data from file
const readBooks = () => {
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper: write books data to file
const writeBooks = (books) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
};

// READ - Get all books
app.get('/books', (req, res) => {
    const books = readBooks();
    res.json(books);
});

// CREATE - Add a new book
app.post('/books', (req, res) => {
    const books = readBooks();
    const newBook = {
        id: Date.now(), // Simple unique ID
        ...req.body
    };
    books.push(newBook);
    writeBooks(books);
    res.status(201).json(newBook);
});

// UPDATE - Update a book by ID
app.put('/books/:id', (req, res) => {
    let books = readBooks();
    const index = books.findIndex(b => b.id == req.params.id);
    if (index !== -1) {
        books[index] = { ...books[index], ...req.body };
        writeBooks(books);
        res.json(books[index]);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});

// DELETE - Remove a book by ID
app.delete('/books/:id', (req, res) => {
    let books = readBooks();
    books = books.filter(b => b.id != req.params.id);
    writeBooks(books);
    res.status(204).send();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});