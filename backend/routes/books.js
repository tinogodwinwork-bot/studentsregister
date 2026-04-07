const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const Issue = require("../models/Issue");

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) { res.status(500).json(err); }
});

// POST add book
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (err) { res.status(500).json(err); }
});

// Legacy route
router.post("/add", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (err) { res.status(500).json(err); }
});

// PUT update book
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) { res.status(500).json(err); }
});

// DELETE book
router.delete("/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) { res.status(500).json(err); }
});

// GET stats
router.get("/stats", async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const issuedBooks = await Issue.countDocuments({ returned: false });
    const returnedBooks = await Issue.countDocuments({ returned: true });
    res.json({ totalBooks, issuedBooks, returnedBooks });
  } catch (err) { res.status(500).json(err); }
});

module.exports = router;
