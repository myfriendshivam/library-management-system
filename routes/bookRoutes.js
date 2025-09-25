const express = require("express");
const router = express.Router();
const Book = require("../models/book");

// List all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.render("books/list", { books });
});

// Add new book form
router.get("/add", (req, res) => {
  res.render("books/add");
});

// Create book
router.post("/", async (req, res) => {
  await Book.create(req.body);
  res.redirect("/books");
});

// Edit book form
router.get("/:id/edit", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.render("books/edit", { book });
});

// Update book
router.put("/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/books");
});

// Delete book
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.redirect("/books");
});

module.exports = router;
