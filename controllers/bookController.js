import Book from "../models/Book.js";

// @desc    Get all books
// @route   GET /api/books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Add a new book
// @route   POST /api/books
export const addBook = async (req, res) => {
  const { title, author, publishedYear, genre } = req.body;
  try {
    const book = new Book({ title, author, publishedYear, genre });
    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
export const updateBook = async (req, res) => {
  const { title, author, publishedYear, genre } = req.body;
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      book.title = title || book.title;
      book.author = author || book.author;
      book.publishedYear = publishedYear || book.publishedYear;
      book.genre = genre || book.genre;

      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      await book.deleteOne();
      res.json({ message: "Book removed" });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
