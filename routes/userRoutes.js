const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Book = require("../models/book");

// List all users
router.get("/", async (req, res) => {
  const users = await User.find().populate("borrowedBooks");
  res.render("users/list", { users });
});

// Add user form
router.get("/add", (req, res) => {
  res.render("users/add");
});

// Create user
router.post("/", async (req, res) => {
  await User.create(req.body);
  res.redirect("/users");
});

// Borrow book
router.post("/:userId/borrow/:bookId", async (req, res) => {
  const user = await User.findById(req.params.userId);
  const book = await Book.findById(req.params.bookId);

  if (book.available) {
    user.borrowedBooks.push(book._id);
    book.available = false;
    await user.save();
    await book.save();
  }

  res.redirect("/users");
});

// Return book
router.post("/:userId/return/:bookId", async (req, res) => {
  const user = await User.findById(req.params.userId);
  const book = await Book.findById(req.params.bookId);

  user.borrowedBooks = user.borrowedBooks.filter(
    b => b.toString() !== book._id.toString()
  );
  book.available = true;

  await user.save();
  await book.save();

  res.redirect("/users");
});

// Show borrow-select page
router.get("/:userId/borrow", async (req, res) => {
  const user = await User.findById(req.params.userId);
  const books = await Book.find({ available: true }); // only available books
  res.render("users/borrow-select", { user, books });
});


// User profile page
router.get("/:userId/profile", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("borrowedBooks");
    if (!user) return res.status(404).send("User not found");

    res.render("users/profile", { user });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});


module.exports = router;
